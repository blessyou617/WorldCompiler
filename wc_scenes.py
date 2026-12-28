"""Local scene notes and conditional sight-line checks. No renderer or automatic verdict."""

import hashlib
import json

from wc_geography import cited_claims, same_entry
from wc_store import Problem, actor_of, check_revision, field, log, lookup, record


TEXT_FIELDS = ("viewpoint", "landmark", "atmosphere", "lighting", "weather",
               "reveal", "invitation", "scope")
CHECKS = {"terrain", "occlusion", "weather", "lighting"}
FIELDS = {"action", "actor", "expected_revision", "kind", "title", "text", "claim_ids",
          "place_id", "target_id", "idea_id", "checks", "replaces", *TEXT_FIELDS}


def _index(world):
    return {key: {row["id"]: row for row in world.get(key, [])}
            for key in ("sources", "claims", "places", "ideas")}


def _dependencies(world, entry, index):
    """Track relevant inputs. A repeated attachment receipt or a moved work pin is incidental."""
    claims = [index["claims"].get(cid) for cid in sorted(entry["claim_ids"])]
    places = [index["places"].get(entry.get(key)) for key in ("place_id", "target_id")]
    place_claims = [index["claims"].get(cid) for p in places if p for cid in p["claim_ids"]]
    sources = []
    for sid in sorted({c["source_id"] for c in claims + place_claims if c}):
        source = index["sources"].get(sid)
        sources.append({k: v for k, v in source.items() if k != "task_id"} if source else None)
    working_map = world.get("map_overview") or {}
    image = [working_map.get("source_id"), working_map.get("sha256")] if entry["checks"] else None
    scope = [world["name"], world["description"], places, claims, place_claims, sources,
             index["ideas"].get(entry.get("idea_id")), image]
    return hashlib.sha256(json.dumps(scope, sort_keys=True, ensure_ascii=False).encode("utf-8")).hexdigest()


def mark_scene_reviews(world):
    """Derive review flags only on the outgoing snapshot."""
    index = _index(world)
    for scene in world["scenes"]:
        scene["stale"] = scene.get("inputs_sha256") != _dependencies(world, scene, index)


def scene_summary(world):
    scenes = world.get("scenes", [])
    replaced = {s["replaces"] for s in scenes if "replaces" in s}
    current = [s for s in scenes if s["id"] not in replaced]
    index = _index(world)
    return dict(current_ids=[s["id"] for s in current],
                review_ids=[s["id"] for s in current
                            if s.get("inputs_sha256") != _dependencies(world, s, index)])


def _checks(raw, entry):
    if not isinstance(raw, dict) or raw.keys() - CHECKS:
        raise Problem(400, "请按地形、遮挡、天气或光照分别记录核查。")
    checks = {}
    for aspect, item in raw.items():
        if not isinstance(item, dict) or set(item) - {"result", "detail", "claim_ids"}:
            raise Problem(400, "每项核查需要结论和说明。")
        result = field(item, "result", choices=("clear", "partial", "blocked", "unknown"))
        evidence = item.get("claim_ids")
        if "claim_ids" in item and (not isinstance(evidence, list) or not evidence
                or not all(isinstance(cid, str) and cid in entry["claim_ids"] for cid in evidence)
                or len(set(evidence)) != len(evidence)):
            raise Problem(400, "请从本场景引用的证据中选择核查依据，不能重复。")
        if result != "unknown":
            if evidence is None and len(entry["claim_ids"]) != 1:
                raise Problem(400, "请逐项指定核查依据，证据不足时可标为未知。")
            if not (entry.get("place_id") or entry["viewpoint"]) or not (entry.get("target_id") or entry["landmark"]):
                raise Problem(400, "请说明观察位置和所见目标。")
        checks[aspect] = dict(result=result, detail=field(item, "detail"))
        if evidence is not None and (result == "unknown" or len(entry["claim_ids"]) > 1):
            checks[aspect]["claim_ids"] = sorted(evidence)
    return checks


def apply_scene(world, data):
    if "expected_revision" not in data:
        raise Problem(400, "请提供当前世界版本号。")
    check_revision(world, data)
    if data.keys() - FIELDS:
        raise Problem(400, "场景记录含有不支持的字段。")
    actor = actor_of(data)
    scenes = world["scenes"]
    replaced = {s["replaces"] for s in scenes if "replaces" in s}
    previous = lookup(scenes, field(data, "replaces")) if "replaces" in data else None
    if previous and previous["id"] in replaced:
        raise Problem(409, "此场景已有更新版本，请查看最新记录。")
    kind = field(data, "kind", previous["kind"] if previous else "memory", choices=("memory", "source", "design"))
    values = dict(kind=kind, title=field(data, "title", limit=200), text=field(data, "text", strip=False))
    values.update({key: field(data, key, "") for key in TEXT_FIELDS})
    for key in ("place_id", "target_id"):
        if key in data:
            values[key] = lookup(world["places"], field(data, key))["id"]
    if "idea_id" in data:
        idea = lookup(world["ideas"], field(data, "idea_id"))
        if idea["kind"] != "note":
            raise Problem(400, "请关联已写下的个人创想。")
        values["idea_id"] = idea["id"]
    values["claim_ids"] = (cited_claims(world, data)
                           if kind == "source" or data.get("claim_ids", []) != [] else [])
    if kind == "source" and not any(c["basis"] in ("statement", "observation")
                                    and c["id"] in values["claim_ids"] for c in world["claims"]):
        raise Problem(400, "资料记载至少需要一条原文陈述或观察记录。推测或设计请保存为设计构想。")
    values["checks"] = _checks(data.get("checks", {}), values)
    values["inputs_sha256"] = _dependencies(world, values, _index(world))
    comparison = {**dict.fromkeys(("place_id", "target_id", "idea_id")), **values}
    if any(s["id"] not in replaced and same_entry(s, comparison) for s in scenes):
        raise Problem(409, "已有相同场景记录，请核对后再保存。")
    if previous:
        values["replaces"] = previous["id"]
    entry = record(actor=actor, **values)
    scenes.append(entry)
    verb = "修订" if "replaces" in data else "记录"
    log(world, "scene", actor, f"{verb}场景「{entry['title']}」", scene_id=entry["id"])
