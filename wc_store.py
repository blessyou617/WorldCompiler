"""Local world records. All mutations go through a single read/modify/replace lock."""

import hashlib
import json
import os
import re
import struct
import tempfile
import threading
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlsplit
from uuid import uuid4


SAMPLE = Path(__file__).with_name("samples") / "mist.json"
MAX_COVER = 10 * 1024 * 1024
COVERS = ("auto", "mist", "highlands")
FAMILIES = {"primary": "一手材料", "community": "社区考据", "visual": "图像与影像", "analog": "现实原型"}
COVERAGE = {"unchecked": "未调查", "partial": "部分覆盖", "covered": "已覆盖", "unavailable": "无法取得"}
REVIEWS = {"pending": "待核实", "verified": "已核实", "disputed": "有争议"}
TASK_STATES = {"open": "待处理", "doing": "进行中", "done": "已完成", "deferred": "稍后处理", "unavailable": "暂无法提供"}
LABELS = {"name": "名称", "description": "说明", "title": "标题", "text": "正文", "url": "链接", "edition": "版本",
          "summary": "分析摘要", "locator": "出处位置", "basis": "依据", "detail": "详情", "family": "来源类别",
          "source_id": "来源编号", "claim_id": "证据编号", "task_id": "任务编号", "cover": "世界封面",
          "idea_id": "创想编号", "prompt_id": "创想问题编号", "label": "选项名称",
          "from_id": "起点编号", "to_id": "终点编号", "predicate": "关系类型", "period": "时期",
          "scenario": "候选方案", "conditions": "适用条件",
          "credit": "署名", "published": "发表日期", "reference": "资料出处", "usage": "使用范围",
          "origin": "图片出处", "reason": "推荐理由",
          "priority": "优先级", "action": "操作", "status": "状态", "state": "活动状态", "kind": "类型", "actor": "操作者"}
STARTERS = (
    ("确认世界身份与时间范围", "检索原名、译名和同名作品，写明候选版本、年代及判断依据。", "high"),
    ("核查已有地图与项目", "查找社区底图、署名和修订记录，列出可继承的部分、使用限制与未决争议。", "high"),
    ("建立四类来源清单", "逐类记录检索范围、可用资料和缺口。给关键陈述标注出处，说明哪些判断仍需等待。", "normal"),
)


class Problem(Exception):
    def __init__(self, status, message):
        super().__init__(message)
        self.status = status


def now():
    return datetime.now(timezone.utc).isoformat(timespec="microseconds").replace("+00:00", "Z")


def record(**fields):
    return {"id": uuid4().hex, "created_at": now(), **fields}


def field(data, key, default=None, *, choices=None, limit=65536, strip=True):
    value = data.get(key, default)
    label = LABELS.get(key, key)
    if (not isinstance(value, str) or (default is None and not value.strip())
            or re.search(r"[\x00\ud800-\udfff]", value)):
        raise Problem(400, f"请填写有效的{label}。")
    if strip:
        value = value.strip()
    if len(value) > limit:
        raise Problem(400, f"{label}最多可填写 {limit} 个字符。")
    if choices and value not in choices:
        raise Problem(400, f"{label}的选项无效。")
    return value


def lookup(items, item_id):
    for item in items:
        if item["id"] == item_id:
            return item
    raise Problem(404, "当前世界中没有这条记录。")


def check_revision(world, data):
    if "expected_revision" in data:
        revision = data["expected_revision"]
        if type(revision) is not int:
            raise Problem(400, "版本号应为整数。")
        if revision != world["revision"]:
            raise Problem(409, "世界已更新，请刷新后再提交。")


def log(world, action, actor, text, **details):
    event = record(type=action, actor=actor, text=text, **details)
    world["events"].append(event)
    world["updated_at"] = event["created_at"]
    world["revision"] += 1


def actor_of(data):
    return field(data, "actor", "owner", choices=("owner", "ai"))


def new_world(data):
    sample = data.get("sample", False)
    if type(sample) is not bool or type(data.get("empty_tasks", False)) is not bool:
        raise Problem(400, "sample 和 empty_tasks 需要布尔值。")
    brief = json.loads(SAMPLE.read_text(encoding="utf-8")) if sample else data
    world = record(schema_version=1, visibility="local",
                   name=field(brief, "name", limit=200), description=field(brief, "description", ""),
                   revision=0, sample=sample, cover="auto", cover_version="", cover_suggestion=None,
                   sources=[], claims=[], tasks=[], ideas=[], events=[], agent=None, setting=None, map_overview=None,
                   places=[], relations=[], scenes=[],
                   coverage={key: {"status": "unchecked", "detail": ""} for key in FAMILIES})
    if not sample and not data.get("empty_tasks"):
        world["tasks"] = [record(title=title, detail=detail, kind="task", status="open", priority=priority)
                          for title, detail, priority in STARTERS]
    log(world, "create", actor_of(data), f"创建世界「{world['name']}」")
    if sample:
        # Only the bundled example can replay a script. Resolve its local references
        # as we go so each import gets fresh IDs, even with several copies open.
        for action in brief["actions"]:
            for key, collection in (("source_id", "sources"), ("task_id", "tasks"), ("claim_id", "claims")):
                if key in action:
                    if not re.fullmatch(rf"\${collection[0]}[0-9]+", action[key]):
                        raise ValueError("Invalid sample reference")
                    action[key] = world[collection][int(action[key][2:])]["id"]
            apply_action(world, action)
            world["events"][-1]["sample"] = True
    return world


def received(world, data, source, *, duplicate=False):
    if "idea_id" in data or "prompt_id" in data:
        raise Problem(400, "请在个人创想中记录想法和回应。")
    refs = {"source_id": source["id"]}
    task_id = field(data, "task_id", "")
    if task_id:
        task = lookup(world["tasks"], task_id)
        if task["status"] == "done":
            raise Problem(409, "该任务已完成。可在资料库单独添加，或先重新打开任务。")
        if data.get("expected_task_status", task["status"]) != task["status"]:
            raise Problem(409, "任务状态已更新。请核对任务详情后再补充资料。")
        task.update(status="doing", source_id=source["id"])
        refs["task_id"] = task_id
        source.setdefault("task_id", task_id)
    if not duplicate:
        world["sources"].append(source)
    else:
        refs["filename"] = data["name"]
    message = f"「{data['name']}」内容重复，沿用已有资料" if duplicate else "收到资料"
    log(world, "duplicate" if duplicate else "source", actor_of(data), f"{message}「{source['title']}」", **refs)


def new_source(data, kind, **content):
    title = field(data, "title", content.get("filename"), limit=500)
    return record(kind=kind, status="pending", family=field(data, "family", "primary", choices=FAMILIES),
                  title=title or content["filename"],
                  edition=field(data, "edition", "", limit=500), **content)


def check_question(world, title, exclude=None):
    """Keep an optional prompt from resurfacing as a duplicate request."""
    key = title.casefold()
    for task in world["tasks"]:
        if task is not exclude and task["kind"] == "request" and task["title"].casefold() == key:
            raise Problem(409, "已有同名资料请求，请查看或更新原请求。")
    for idea in world["ideas"]:
        if idea is exclude or idea["kind"] != "prompt":
            continue
        original = idea.get("original_request", {})
        if key in (idea["title"].casefold(), original.get("title", "").casefold()):
            raise Problem(409, "这个问题已在个人创想中。")


def request_options(world, options):
    """Keep comparison sources distinct from the material later supplied in reply."""
    if not isinstance(options, list) or not 2 <= len(options) <= 5:
        raise Problem(400, "资料请求需提供 2 到 5 个选项，或省略选项列表。")
    labels = set()
    result = []
    for item in options:
        if not isinstance(item, dict):
            raise Problem(400, "请为每个选项提供名称，可附上说明和来源编号。")
        label = field(item, "label", limit=120)
        key = label.casefold()
        if key in labels:
            raise Problem(400, "选项名称不能重复。")
        labels.add(key)
        option = {"label": label}
        if "detail" in item:
            option["detail"] = field(item, "detail", "", limit=1000)
        if "source_id" in item:
            source = lookup(world["sources"], field(item, "source_id"))
            option["source_id"] = source["id"]
        result.append(option)
    return result


def apply_idea(world, data, action, actor):
    if action != "idea" and "expected_revision" not in data:
        raise Problem(400, "请提供当前世界版本号。")
    ideas, tasks = world["ideas"], world["tasks"]
    if action == "move_request_to_ideas":
        task = lookup(tasks, field(data, "task_id"))
        if (task["kind"] != "request" or task["status"] != "open" or task.get("source_id")
                or any(s.get("task_id") == task["id"] for s in world["sources"])):
            raise Problem(409, "只能转入尚未收到资料的待处理请求。")
        points = (world.get("map_overview") or {}).get("points", [])
        if any(point.get("task_id") == task["id"] for point in points):
            raise Problem(409, "请先解除原请求与地图标记的关联。")
        check_question(world, task["title"], exclude=task)
        author = next((e["actor"] for e in world["events"]
                       if e["type"] == "task" and e.get("task_id") == task["id"]), actor)
        idea = record(kind="prompt", title=task["title"], text="", actor=author, original_request=task)
        ideas.append(idea)
        tasks.remove(task)
        log(world, action, actor, "资料请求已转入个人创想", task_id=task["id"], idea_id=idea["id"])
        return
    if action == "restore_request":
        idea = lookup(ideas, field(data, "idea_id"))
        task = idea.get("original_request")
        if not task or idea.get("history") or any(i.get("prompt_id") == idea["id"] for i in ideas):
            raise Problem(409, "只能恢复转入后未编辑、没有回应的原请求。")
        check_question(world, task["title"], exclude=idea)
        if any(t["id"] == task["id"] for t in tasks):
            raise Problem(409, "原请求已存在。")
        # Tasks are appended in creation order. Other requests may still be in the library.
        index = next((i for i, t in enumerate(tasks) if t["created_at"] > task["created_at"]), len(tasks))
        tasks.insert(index, task)
        ideas.remove(idea)
        log(world, action, actor, "已恢复资料请求", task_id=task["id"], idea_id=idea["id"])
        return

    if "task_id" in data or "source_id" in data:
        raise Problem(400, "回应个人创想请使用创想问题编号。")
    editing = action == "edit_idea"
    if editing:
        idea = lookup(ideas, field(data, "idea_id"))
        if "title" not in data or "text" not in data:
            raise Problem(400, "请同时提交标题和正文。")
        if any(key in data and data[key] != idea.get(key) for key in ("kind", "prompt_id")):
            raise Problem(400, "不能更改创想类型或关联的问题。")
    else:
        idea = record(actor=actor, kind=field(data, "kind", "note", choices=("prompt", "note")))
        if "prompt_id" in data:
            prompt = lookup(ideas, field(data, "prompt_id"))
            if idea["kind"] != "note" or prompt["kind"] != "prompt":
                raise Problem(400, "只有创想笔记可以回应创想问题。")
            idea["prompt_id"] = prompt["id"]
    if idea["kind"] == "prompt":
        title = field(data, "title", limit=500)
        check_question(world, title, exclude=idea)
        text = field(data, "text", "", strip=False)
    else:
        text = field(data, "text", strip=False)
        title = field(data, "title", "", limit=500) or text.strip().splitlines()[0][:40]
    if editing:
        if (title, text) == (idea["title"], idea["text"]):
            # Saving an unchanged prompt must preserve the option to restore the request.
            return
        previous = dict(title=idea["title"], text=idea["text"], actor=idea.get("updated_by", idea["actor"]),
                        created_at=idea.get("updated_at", idea["created_at"]))
        idea.setdefault("history", []).append(previous)
        idea.update(updated_at=now(), updated_by=actor)
    else:
        ideas.append(idea)
    idea.update(title=title, text=text)
    log(world, action, actor, "已更新个人创想" if editing else "已添加个人创想", idea_id=idea["id"])


def apply_action(world, data):
    check_revision(world, data)
    action = field(data, "action")
    actor = actor_of(data)
    if "options" in data and (action != "task" or field(data, "kind", "task") != "request"):
        raise Problem(400, "只能在新建资料请求时附上选项。")
    if action in ("idea", "edit_idea", "move_request_to_ideas", "restore_request"):
        apply_idea(world, data, action, actor)
    elif action == "source":
        kind = field(data, "kind", choices=("link", "note"))
        if kind == "link":
            url = field(data, "url", limit=8192)
            try:
                parsed = urlsplit(url)
                valid = (parsed.scheme in ("http", "https") and parsed.hostname and parsed.username is None
                         and parsed.port != 0 and not re.search(r"[\s\\\x00-\x1f]", url))
            except ValueError:
                valid = False
            if not valid:
                raise Problem(400, "请填写完整的 HTTP 或 HTTPS 链接。")
            source = new_source(data, kind, url=url)
        else:
            source = new_source(data, kind, text=field(data, "text", limit=500000, strip=False))
        received(world, data, source)
    elif action == "provenance":
        if "expected_revision" not in data:
            raise Problem(400, "请提供当前世界版本号。")
        source = lookup(world["sources"], field(data, "source_id"))
        previous = source.get("provenance", {})
        limits = {"credit": 500, "published": 100, "reference": 2048, "usage": 2000}
        entry = {key: field(data, key, previous.get(key, ""), limit=limit) for key, limit in limits.items()}
        if not any(entry.values()):
            raise Problem(400, "请至少填写一项出处或使用范围。")
        if entry != previous:
            source["provenance"] = entry
            log(world, action, actor, f"补充出处与使用范围「{source['title']}」",
                source_id=source["id"], provenance=entry.copy())
    elif action == "analyze":
        source = lookup(world["sources"], field(data, "source_id"))
        source.update(status="analyzed", summary=field(data, "summary"))
        log(world, action, actor, f"记录分析「{source['title']}」", source_id=source["id"], summary=source["summary"])
    elif action == "claim":
        source = lookup(world["sources"], field(data, "source_id"))
        basis = field(data, "basis", choices=("statement", "observation", "inference", "simulation", "design"))
        claim = record(source_id=source["id"], text=field(data, "text"), locator=field(data, "locator"),
                       basis=basis, status="pending", adopted=False)
        world["claims"].append(claim)
        log(world, action, actor, f"新增待核实记录「{claim['text'][:60]}」", claim_id=claim["id"], source_id=source["id"])
    elif action == "review":
        claim = lookup(world["claims"], field(data, "claim_id"))
        status = field(data, "status", choices=REVIEWS)
        claim["status"] = status
        log(world, action, actor, f"「{claim['text'][:60]}」标为{REVIEWS[status]}", claim_id=claim["id"], status=status)
    elif action == "task":
        title = field(data, "title", limit=500)
        kind = field(data, "kind", "task", choices=("request", "task"))
        if "idea_id" in data or "prompt_id" in data:
            raise Problem(400, "个人创想不能作为待办任务。")
        if kind == "request":
            check_question(world, title)
        task = record(title=title, detail=field(data, "detail", ""), kind=kind, status="open",
                      priority=field(data, "priority", "normal", choices=("high", "normal")))
        if "options" in data:
            task["options"] = request_options(world, data["options"])
        world["tasks"].append(task)
        log(world, action, actor, f"新增{'资料请求' if kind == 'request' else '任务'}「{title}」", task_id=task["id"])
    elif action == "task_status":
        task = lookup(world["tasks"], field(data, "task_id"))
        status = field(data, "status", choices=TASK_STATES)
        task["status"] = status
        log(world, action, actor, f"「{task['title']}」标为{TASK_STATES[status]}", task_id=task["id"], status=status)
    elif action == "coverage":
        family = field(data, "family", choices=FAMILIES)
        status = field(data, "status", choices=COVERAGE)
        detail = field(data, "detail", "")
        world["coverage"][family] = dict(status=status, detail=detail, updated_at=now())
        log(world, action, actor, f"更新{FAMILIES[family]}覆盖情况 · {COVERAGE[status]}",
            family=family, status=status, detail=detail)
    elif action == "activity":
        state = field(data, "state", choices=("working", "waiting", "idle", "error"))
        text = field(data, "text")
        world["agent"] = dict(state=state, text=text, updated_at=now())
        log(world, action, actor, text, state=state)
    elif action == "rename":
        name = field(data, "name", limit=200)
        description = field(data, "description", world["description"])
        if (name, description) != (world["name"], world["description"]):
            # A new scope needs a fresh recommendation. Retain the owner's choice.
            world.update(name=name, description=description, cover_suggestion=None)
        log(world, action, actor, f"更新世界信息「{world['name']}」")
    elif action == "cover":
        if actor != "owner":
            raise Problem(403, "AI 只能推荐封面，不能更改手动选择。")
        cover = field(data, "cover", choices=COVERS)
        world.update(cover=cover, cover_version="")
        log(world, action, actor, "恢复自动匹配封面" if cover == "auto" else "更换世界封面", cover=cover)
    else:
        raise Problem(400, "不支持此操作。")


def safe_path(folder, identifier, *, pattern="[0-9a-f]{32}"):
    if not re.fullmatch(pattern, identifier):
        raise Problem(404, "找不到此世界或文件。")
    path = folder / identifier
    if path.resolve() != path:
        raise Problem(403, "不允许通过链接访问其他位置。")
    return path


def check_source_stream(stream, source):
    """Check an open original against its receipt and rewind it for the caller."""
    conflict = Problem(409, "原件与资料指纹不符，已保留原文件。请先核对并备份。")
    if os.fstat(stream.fileno()).st_size != source["size"]:
        raise conflict
    digest = hashlib.sha256()
    for chunk in iter(lambda: stream.read(256 * 1024), b""):
        digest.update(chunk)
    if digest.hexdigest() != source["sha256"]:
        raise conflict
    stream.seek(0)


def cover_path(folder, version):
    return safe_path(folder / "covers", version, pattern=r"[0-9a-f]{32}\.(jpg|png|webp)")


def jpeg_size(data):
    # Skip metadata by segment length to avoid reading the size of an embedded thumbnail.
    offset = 2
    while offset + 4 <= len(data) and data[offset] == 0xff:
        if data[offset + 1] == 0xff:
            offset += 1
            continue
        marker, length = struct.unpack_from(">BH", data, offset + 1)
        offset += 2
        if marker in (0xda, 0xd9) or length < 2 or offset + length > len(data) - 2:
            break
        if marker in (0xc0, 0xc1, 0xc2) and length >= 11:
            height, width = struct.unpack_from(">HH", data, offset + 3)
            if data.find(b"\xff\xda", offset + length) >= 0:
                return width, height
            break
        offset += length
    return 0, 0


def webp_size(data):
    chunk = data[12:16]
    length = int.from_bytes(data[16:20], "little")
    if length + 20 > len(data):
        return 0, 0
    if chunk == b"VP8 " and length >= 10 and data[23:26] == b"\x9d\x01\x2a":
        width, height = struct.unpack_from("<HH", data, 26)
        return width & 0x3fff, height & 0x3fff
    if chunk == b"VP8L" and length >= 5 and data[20] == 0x2f:
        bits = int.from_bytes(data[21:25], "little")
        return (bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1
    if chunk == b"VP8X" and length == 10 and len(data) > 38:
        return int.from_bytes(data[24:27], "little") + 1, int.from_bytes(data[27:30], "little") + 1
    return 0, 0


def cover_extension(data):
    """Check container headers and dimensions without decoding or modifying the image."""
    if (data.startswith(b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR")
            and data.find(b"IDAT", 33) >= 0 and data.endswith(b"\x00\x00\x00\x00IEND\xaeB\x60\x82")):
        extension = ".png"
        width, height = struct.unpack_from(">II", data, 16)
    elif data.startswith(b"\xff\xd8\xff") and data.endswith(b"\xff\xd9"):
        extension = ".jpg"
        width, height = jpeg_size(data)
    elif (data.startswith(b"RIFF") and data[8:12] == b"WEBP"
          and int.from_bytes(data[4:8], "little") == len(data) - 8):
        extension = ".webp"
        width, height = webp_size(data)
    else:
        width = height = 0
    if not width or not height:
        raise Problem(400, "请选择有效的 JPEG、PNG 或 WebP 图片。")
    if max(width, height) > 16384 or width * height > 64_000_000:
        raise Problem(400, "图片每边不能超过 16384 像素，总像素不能超过 6400 万。")
    return extension


def save_cover(folder, world, data, content, source=None):
    """Store one immutable illustration under the writer lock, preserving each actor's choice."""
    actor = actor_of(data)
    version = uuid4().hex + cover_extension(content)
    if actor == "ai":
        if "expected_revision" not in data:
            raise Problem(400, "推荐封面时请提供当前世界版本号。")
        suggestion = dict(title=field(data, "title", limit=200), reason=field(data, "reason", limit=500),
                          origin=source["filename"] if source else field(data, "origin", limit=2048),
                          version=version)
        if source:
            suggestion["source_id"] = source["id"]
        world["cover_suggestion"] = suggestion
        log(world, "suggest_cover", actor, f"推荐世界封面「{suggestion['title']}」", cover_suggestion=suggestion)
    else:
        world.update(cover="custom", cover_version=version)
        log(world, "cover", actor, "上传自定义世界封面", cover="custom", cover_version=version)
    dest = cover_path(folder, version)
    dest.parent.mkdir(exist_ok=True)
    output = dest.open("xb")
    try:
        with output:
            output.write(content)
            output.flush()
            os.fsync(output.fileno())
        save(folder, world)
    except Exception:
        dest.unlink(missing_ok=True)
        raise
    return world


def save(folder, world):
    stream = tempfile.NamedTemporaryFile(mode="w", encoding="utf-8", newline="\n", dir=folder, delete=False)
    temp_path = Path(stream.name)
    try:
        with stream:
            json.dump(world, stream, ensure_ascii=False, indent=2)
            stream.write("\n")
            stream.flush()
            os.fsync(stream.fileno())
        temp_path.replace(folder / "world.json")
    finally:
        temp_path.unlink(missing_ok=True)


class Store:
    def __init__(self, data_dir, *, create=True):
        self.root = Path(data_dir).resolve()
        if create:
            self.root.mkdir(parents=True, exist_ok=True)
        self.lock = threading.RLock()

    def read(self, world_id):
        with self.lock:
            # Also serialize reads on Windows, where an open file can prevent a rename.
            manifest = safe_path(self.root, world_id) / "world.json"
            if not manifest.is_file() or manifest.resolve() != manifest:
                raise Problem(404, "找不到此世界。")
            raw = manifest.read_bytes()
        try:
            world = json.loads(raw.decode("utf-8"))
            if not isinstance(world, dict) or world.get("id") != world_id:
                raise ValueError
            if world.get("schema_version") != 1:
                raise Problem(500, "无法读取此版本的世界记录，请检查 schema_version。")
            world.setdefault("cover", "auto")
            world.setdefault("cover_version", "")
            world.setdefault("cover_suggestion", None)
            world.setdefault("ideas", [])
            world.setdefault("setting", None)
            world.setdefault("map_overview", None)
            world.setdefault("places", [])
            world.setdefault("relations", [])
            world.setdefault("scenes", [])
        except (ValueError, RecursionError):
            raise Problem(500, "世界记录损坏，请检查 world.json。") from None
        return world

    def list_worlds(self):
        with self.lock:
            worlds = []
            unreadable = []
            for folder in self.root.iterdir():
                if not re.fullmatch("[0-9a-f]{32}", folder.name):
                    continue
                try:
                    world = self.read(folder.name)
                    row = {key: world[key] for key in ("id", "name", "description", "sample", "revision",
                                                       "cover", "cover_version", "cover_suggestion",
                                                       "created_at", "updated_at")}
                    for key in ("source", "claim", "task", "place", "relation"):
                        row[key + "_count"] = len(world[key + "s"])
                    worlds.append(row)
                except (Problem, OSError, KeyError, TypeError):
                    unreadable.append(folder.name)
            worlds.sort(key=lambda row: row["updated_at"], reverse=True)
            return {"worlds": worlds, "unreadable": unreadable}

    def create(self, data):
        world = new_world(data)
        with self.lock:
            folder = self.root / world["id"]
            folder.mkdir()
            (folder / "files").mkdir()
            save(folder, world)
        return world

    def update(self, world_id, data):
        with self.lock:
            world = self.read(world_id)
            if data.get("action") == "suggest_cover":
                if actor_of(data) != "ai":
                    raise Problem(403, "只有 AI 可以提交封面推荐。")
                check_revision(world, data)
                path, source = self._attachment(world, field(data, "source_id"))
                with path.open("rb") as stream:
                    content = stream.read(MAX_COVER + 1)
                if len(content) > MAX_COVER:
                    raise Problem(413, "封面不能超过 10 MiB。")
                if hashlib.sha256(content).hexdigest() != source["sha256"]:
                    raise Problem(409, "原文件与已保存的指纹不符，请先核对资料。")
                return save_cover(self.root / world_id, world, data, content, source)
            if data.get("action") == "scene":
                from wc_scenes import apply_scene
                apply_scene(world, data)
            elif data.get("action") in ("setting", "map_overview"):
                from wc_atlas import apply_atlas
                apply_atlas(world, data, self.root / world_id)
            elif data.get("action") in ("place", "relation"):
                from wc_geography import apply_geography
                apply_geography(world, data)
            else:
                apply_action(world, data)
            save(self.root / world_id, world)
        return world

    def upload_cover(self, world_id, data, stream, size):
        content = stream.read(size)
        if len(content) != size:
            raise Problem(400, "图片传输中断。")
        with self.lock:
            world = self.read(world_id)
            check_revision(world, data)
            return save_cover(self.root / world_id, world, data, content)

    def cover(self, world_id, *, suggestion=False):
        world = self.read(world_id)
        if suggestion:
            version = (world["cover_suggestion"] or {}).get("version")
        else:
            version = world["cover_version"] if world["cover"] == "custom" else None
        if version:
            path = cover_path(self.root / world_id, version)
            if path.is_file():
                return path
        raise Problem(404, "找不到此世界的封面图片。")

    def upload(self, world_id, data, stream, size):
        name = field(data, "name", limit=255)
        if (name != data["name"] or re.search(r'[<>:"/\\|?*\x00-\x1f\x7f]', name) or name.endswith(".")
                or re.fullmatch(r"(?i)con|prn|aux|nul|com[0-9¹²³]|lpt[0-9¹²³]", name.split(".")[0].rstrip())):
            raise Problem(400, "请使用有效文件名，不要包含文件夹路径或特殊字符。")
        if not size:
            raise Problem(400, "不能上传空文件。")
        source = new_source(data, "file", filename=name, size=size)
        digest = hashlib.sha256()
        # Stage outside the lock. A slow upload must not block other readers or writers.
        output = tempfile.NamedTemporaryFile(dir=self.root, delete=False)
        staged = Path(output.name)
        try:
            with output:
                remaining = size
                while remaining:
                    chunk = stream.read(min(remaining, 256 * 1024))
                    if not chunk:
                        raise Problem(400, "文件传输中断。")
                    digest.update(chunk)
                    output.write(chunk)
                    remaining -= len(chunk)
                output.flush()
                os.fsync(output.fileno())
            source.update(sha256=digest.hexdigest(), path="files/" + source["id"])
            with self.lock:
                world = self.read(world_id)
                check_revision(world, data)
                existing = next((s for s in world["sources"] if s.get("sha256") == source["sha256"]), None)
                folder = self.root / world_id
                dest = safe_path(folder / "files", (existing or source)["id"])
                restore = existing is not None and not dest.exists()
                if existing and existing["size"] != size:
                    raise Problem(409, "原件大小与记录不符，请先核对并备份。")
                if existing and not restore:
                    # A matching manifest entry alone does not establish that the bytes survived.
                    if not dest.is_file():
                        raise Problem(409, "原件位置或大小异常，请先核对并备份。")
                    with dest.open("rb") as original:
                        check_source_stream(original, existing)
                received(world, data, existing or source, duplicate=existing is not None)
                created = False
                try:
                    if restore:
                        # A backup may lack the entire files directory. Never replace a returning file.
                        dest.parent.mkdir(exist_ok=True)
                        with dest.open("xb") as restored:
                            created = True
                            with staged.open("rb") as incoming:
                                for chunk in iter(lambda: incoming.read(256 * 1024), b""):
                                    restored.write(chunk)
                            restored.flush()
                            os.fsync(restored.fileno())
                        world["events"][-1].update(restored=True, text=f"已恢复缺失的原件「{existing['title']}」")
                    elif not existing:
                        # A copy of a note-only project may omit empty directories.
                        dest.parent.mkdir(exist_ok=True)
                        staged.replace(dest)
                        created = True
                    save(folder, world)
                except Exception as exc:
                    if created:
                        dest.unlink(missing_ok=True)
                    elif restore and isinstance(exc, FileExistsError):
                        raise Problem(409, "原件位置已被占用，请重新核对资料。") from exc
                    raise
            world["_duplicate"] = existing is not None
            return world
        finally:
            staged.unlink(missing_ok=True)

    def _attachment(self, world, source_id):
        source = lookup(world["sources"], source_id)
        path = safe_path(self.root / world["id"] / "files", source_id)
        if source["kind"] != "file" or not path.is_file():
            raise Problem(404, "找不到此文件。")
        return path, source

    def attachment(self, world_id, source_id):
        return self._attachment(self.read(world_id), source_id)
