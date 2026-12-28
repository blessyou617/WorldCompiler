"""Source-backed setting summaries and working maps for the local overview."""

from copy import deepcopy
import hashlib
import json

from wc_store import (MAX_COVER, Problem, actor_of, check_revision, cover_extension,
                      field, log, lookup, now, safe_path)


def library_digest(world):
    # Linking the same attachment to a task changes its task_id but adds no evidence.
    sources = [{k: v for k, v in source.items() if k != "task_id"} for source in world["sources"]]
    scope = [world["name"], world["description"], sources, world["claims"]]
    # Keep existing setting fingerprints valid until a project gains structured geography.
    if world.get("places") or world.get("relations"):
        scope.extend([world.get("places", []), world.get("relations", [])])
    encoded = json.dumps(scope, sort_keys=True, ensure_ascii=False, separators=(",", ":"))
    return hashlib.sha256(encoded.encode("utf-8")).hexdigest()


def mark_stale(world):
    """Derive a review flag without writing a new revision or changing a saved snapshot."""
    setting = world.get("setting")
    if setting:
        setting["stale"] = setting.get("library_sha256") != library_digest(world)
    return world


def rows(data, key, label, default=None):
    items = data.get(key, default)
    if not isinstance(items, list) or not all(isinstance(item, dict) for item in items):
        raise Problem(400, f"请提供有效的{label}列表。")
    return items


def cited_text(data, sources, *, heading=False):
    ids = data.get("source_ids")
    if (not isinstance(ids, list) or not ids or not all(isinstance(i, str) for i in ids)
            or len(set(ids)) != len(ids)):
        raise Problem(400, "请列出至少一份来源资料，编号不能重复。")
    for source_id in ids:
        if source_id not in sources:
            raise Problem(404, "世界设定只能引用本项目的研究资料。")
        if sources[source_id]["status"] != "analyzed":
            raise Problem(400, "请先分析引用的研究资料。")
    return dict(title=field(data, "title", "" if heading else None, limit=200),
                text=field(data, "text"), source_ids=ids.copy())


def work_point(data, tasks):
    x, y = data.get("x"), data.get("y")
    # Image coordinates grow right and down. Reject booleans, NaN and infinities.
    if not all(type(v) in (int, float) and 0 <= v <= 1 for v in (x, y)):
        raise Problem(400, "工作点的 x 和 y 必须是 0 到 1 之间的数字。")
    point = dict(x=x, y=y, title=field(data, "title", limit=200), detail=field(data, "detail", ""))
    if "task_id" in data:
        task_id = field(data, "task_id")
        if task_id not in tasks:
            raise Problem(404, "工作点只能关联本项目的任务。")
        point["task_id"] = task_id
    return point


def checked_image(source, folder):
    path = safe_path(folder / "files", source["id"])
    if source["kind"] != "file" or not path.is_file():
        raise Problem(404, "请选用本项目已上传的地图图片。")
    with path.open("rb") as stream:
        content = stream.read(MAX_COVER + 1)
    if len(content) > MAX_COVER:
        raise Problem(413, "概览图不能超过 10 MiB。")
    if hashlib.sha256(content).hexdigest() != source["sha256"]:
        raise Problem(409, "地图原件与资料指纹不符，请核对文件。")
    return path, cover_extension(content)


def map_path(world, folder):
    """Return a checked local path and a content-derived extension for inline display."""
    overview = world.get("map_overview")
    if not overview:
        raise Problem(404, "此世界还没有概览图。")
    source = lookup(world["sources"], overview["source_id"])
    if source.get("sha256") != overview["sha256"]:
        raise Problem(409, "地图版本已变更，请重新核对工作点。")
    return checked_image(source, folder)


def apply_atlas(world, data, folder):
    """Validate an entire replacement before publishing under the store's writer lock."""
    if "expected_revision" not in data:
        raise Problem(400, "请提供当前世界版本号。")
    check_revision(world, data)
    actor = actor_of(data)
    action = field(data, "action", choices=("setting", "map_overview"))
    if action == "setting":
        sources = {source["id"]: source for source in world["sources"]}
        entry = cited_text(data, sources, heading=True)
        entry["facts"] = [cited_text(fact, sources) for fact in rows(data, "facts", "设定条目", [])]
        entry["library_sha256"] = library_digest(world)
        message = "已根据研究资料整理世界设定"
    else:
        source = lookup(world["sources"], field(data, "source_id"))
        tasks = {task["id"] for task in world["tasks"]}
        points = [work_point(item, tasks) for item in rows(data, "points", "地图工作点")]
        checked_image(source, folder)
        entry = dict(title=field(data, "title", "", limit=200) or source["title"][:200],
                     source_id=source["id"], sha256=source["sha256"], points=points)
        message = f"已更新地图概览，标注 {len(points)} 个工作点"
    entry.update(actor=actor, updated_at=now(), based_on_revision=world["revision"])
    world[action] = entry
    # Keep the published content for audit. Derived flags belong only to the current view.
    log(world, action, actor, message, **{action: deepcopy(entry)})
    return world
