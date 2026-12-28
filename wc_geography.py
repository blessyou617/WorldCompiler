"""Append places and scoped spatial constraints to a local research library."""

import sys

from wc_store import Problem, actor_of, check_revision, field, log, lookup, record


UNITS = {"distance": "m", "route_length": "m", "travel_time": "h"}
PREDICATES = {
    "north_of", "south_of", "east_of", "west_of", "above", "below", "inside",
    "adjacent", "upstream_of", "visible_from", "connected_to", *UNITS,
}
COMMON = {"action", "actor", "expected_revision", "claim_ids"}
FIELDS = {
    "place": COMMON | {"name", "kind", "aliases"},
    "relation": COMMON | {"from_id", "to_id", "predicate", "edition", "period",
                          "scenario", "conditions", "detail", "bounds"},
}


def cited_claims(world, data):
    ids = data.get("claim_ids")
    if (not isinstance(ids, list) or not 1 <= len(ids) <= 100
            or not all(isinstance(i, str) and i.strip() for i in ids)
            or len(set(ids)) != len(ids)):
        raise Problem(400, "请关联 1 到 100 条地理证据，编号不能重复。")
    claims = {c["id"]: c for c in world["claims"]}
    sources = {s["id"]: s for s in world["sources"]}
    for claim_id in ids:
        claim = claims.get(claim_id)
        if not claim or claim["source_id"] not in sources:
            raise Problem(404, "请引用本项目中有来源的地理证据。")
        if sources[claim["source_id"]]["status"] != "analyzed":
            raise Problem(400, "请先分析所选证据的来源资料。")
    # Read basis and review status from the linked claims even after later review.
    return ids.copy()


def place_fields(data):
    name = field(data, "name", limit=200)
    aliases = data.get("aliases", [])
    if not isinstance(aliases, list) or len(aliases) > 50:
        raise Problem(400, "请用列表填写别名，最多 50 个。")
    aliases = [field({"别名": a}, "别名", limit=200) for a in aliases]
    if len({a.casefold() for a in [name, *aliases]}) != len(aliases) + 1:
        raise Problem(400, "别名不能与地名或其他别名重复。")
    return dict(name=name, aliases=aliases, kind=field(data, "kind", "", limit=80))


def checked_bounds(bounds, unit):
    if not isinstance(bounds, dict) or set(bounds) != {"min", "max", "unit"} or bounds["unit"] != unit:
        raise Problem(400, f"请填写区间的 min、max 和单位 unit（{unit}）。")
    low, high = bounds["min"], bounds["max"]
    # Avoid coercing arbitrarily large JSON integers to floats during validation.
    if (type(low) not in (int, float) or type(high) not in (int, float)
            or not 0 <= low <= high <= sys.float_info.max):
        raise Problem(400, "区间上下限必须为非负有限数字，且下限不能大于上限。")
    return bounds.copy()


def relation_fields(world, data):
    start = lookup(world["places"], field(data, "from_id"))
    end = lookup(world["places"], field(data, "to_id"))
    if start["id"] == end["id"]:
        raise Problem(400, "请选择两个不同的地点。")
    predicate = field(data, "predicate", choices=PREDICATES)
    fields = dict(from_id=start["id"], to_id=end["id"], predicate=predicate,
                  edition=field(data, "edition", "", limit=500),
                  period=field(data, "period", "", limit=500),
                  scenario=field(data, "scenario", "", limit=500),
                  conditions=field(data, "conditions", "", limit=2000),
                  detail=field(data, "detail", ""))
    if predicate in UNITS:
        fields["bounds"] = checked_bounds(data.get("bounds"), UNITS[predicate])
    elif "bounds" in data:
        raise Problem(400, "只有直线距离、路线长度和旅行时间可填写数值区间。")
    return fields, f"新增「{start['name']}」与「{end['name']}」的空间关系"


def same_entry(entry, fields):
    # A reordered list of aliases or citations is still the same submission.
    for key, value in fields.items():
        previous = entry.get(key)
        if key in ("aliases", "claim_ids"):
            previous, value = set(previous), set(value)
        if previous != value:
            return False
    return True


def apply_geography(world, data):
    """Validate the whole addition before changing the world under its writer lock."""
    if "expected_revision" not in data:
        raise Problem(400, "请提供当前世界版本号。")
    check_revision(world, data)
    action = field(data, "action", choices=FIELDS)
    actor = actor_of(data)
    if data.keys() - FIELDS[action]:
        raise Problem(400, "提交包含不支持的字段。请按地点或空间关系的字段填写。")
    if action == "place":
        fields = place_fields(data)
        message = f"新增地点「{fields['name']}」"
    else:
        fields, message = relation_fields(world, data)
    fields["claim_ids"] = cited_claims(world, data)
    entries = world[action + "s"]
    if any(same_entry(entry, fields) for entry in entries):
        raise Problem(409, "已有相同记录，请查看原记录。")
    entry = record(actor=actor, **fields)
    entries.append(entry)
    log(world, action, actor, message, **{action + "_id": entry["id"]})
    return world
