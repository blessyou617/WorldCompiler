"""Run the offline WorldCompiler workbench on the loopback interface."""

import argparse
import json
import os
import re
import shutil
import webbrowser
from http.client import HTTPConnection, HTTPException
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qsl, quote

from wc_store import MAX_COVER, Problem, Store, check_source_stream


ROOT = Path(__file__).resolve().parent
WEB = ROOT / "web"
DEFAULT_DATA = ROOT / "worlds"
WORLDS = "/api/worlds"
MAX_FILE = 64 * 1024 * 1024
MAX_JSON = 1024 * 1024
ASSETS = {".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
          ".js": "text/javascript; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png",
          ".jpg": "image/jpeg", ".webp": "image/webp", ".ico": "image/x-icon", ".woff2": "font/woff2"}


def query_fields(query):
    try:
        pairs = parse_qsl(query, keep_blank_values=True, strict_parsing=True, max_num_fields=12, errors="strict")
        data = dict(pairs)
        if len(pairs) != len(data):
            raise ValueError
        for key in ("expected_revision", "since"):
            if key in data:
                if not re.fullmatch("[0-9]{1,16}", data[key]):
                    raise ValueError
                data[key] = int(data[key])
        return data
    except ValueError:
        raise Problem(400, "请求参数无效。") from None


class Handler(BaseHTTPRequestHandler):
    timeout = 30

    def log_request(self, code="-", size="-"):
        # Request lines can contain private filenames and titles.
        pass

    def headers_for(self, status, mime, size, filename=None):
        self.send_response(status)
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(size))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-WorldCompiler", "1")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("Cross-Origin-Resource-Policy", "same-origin")
        self.send_header("Content-Security-Policy", "default-src 'self'; style-src 'self' 'unsafe-inline'; "
                         "object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'")
        if filename is not None:
            self.send_header("Content-Disposition", "attachment; filename*=UTF-8''" + quote(filename, safe=""))
        self.end_headers()

    def json_response(self, data, status=200):
        if data.get("scenes"):
            from wc_scenes import mark_scene_reviews
            mark_scene_reviews(data)
        if data.get("setting"):
            from wc_atlas import mark_stale
            mark_stale(data)
        if data.get("relations"):
            from wc_checks import relation_checks
            data["relation_checks"] = relation_checks(data)
        payload = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.headers_for(status, "application/json; charset=utf-8", len(payload))
        if self.command != "HEAD":
            self.wfile.write(payload)

    def send_error(self, code, message=None, explain=None):
        self.json_response({"error": "请求无效或不支持此方法。"}, code)

    def send_file(self, path, source=None, *, image_extension=None):
        mime = ASSETS[image_extension or path.suffix] if source is None else "application/octet-stream"
        with path.open("rb") as stream:
            filename = None
            if source is not None:
                check_source_stream(stream, source)
                filename = source["filename"]
            self.headers_for(200, mime, os.fstat(stream.fileno()).st_size, filename)
            if self.command != "HEAD":
                shutil.copyfileobj(stream, self.wfile)

    def check_local(self):
        hosts = self.headers.get_all("Host", [])
        port = self.server.server_port
        allowed = {f"127.0.0.1:{port}", f"localhost:{port}"}
        if port == 80:
            allowed.update(("localhost", "127.0.0.1"))
        if len(hosts) != 1 or hosts[0].lower() not in allowed:
            raise Problem(403, "仅允许本机访问。")
        origins = self.headers.get_all("Origin", [])
        if origins and origins != ["http://" + hosts[0].lower()]:
            raise Problem(403, "不允许跨站访问。")
        if self.command == "POST":
            if self.headers.get("Sec-Fetch-Site", "same-origin") not in ("same-origin", "none"):
                raise Problem(403, "不允许跨站写入。")
            if self.headers.get_all("X-WorldCompiler", []) != ["1"]:
                raise Problem(403, "写入请求需要 X-WorldCompiler: 1 请求头。")

    def body_size(self, limit):
        lengths = self.headers.get_all("Content-Length", [])
        if ("Transfer-Encoding" in self.headers or len(lengths) != 1
                or not re.fullmatch("[0-9]{1,16}", lengths[0])):
            raise Problem(400, "请提供明确的请求长度。")
        size = int(lengths[0])
        if size > limit:
            raise Problem(413, f"本次提交超过 {limit // 1048576} MiB 限制。")
        return size

    def read_json(self):
        size = self.body_size(MAX_JSON)
        try:
            raw = self.rfile.read(size)
            if len(raw) != size:
                raise ValueError
            data = json.loads(raw.decode("utf-8"))
            if not isinstance(data, dict):
                raise ValueError
            return data
        except (ValueError, RecursionError):
            raise Problem(400, "请提交有效的 UTF-8 JSON 对象。") from None

    def route(self):
        self.check_local()
        store = self.server.store
        path, _, query = self.path.partition("?")
        post = self.command == "POST"
        if path == WORLDS:
            if post:
                return self.json_response(store.create(self.read_json()), 201)
            return self.json_response(store.list_worlds())

        match = re.fullmatch(WORLDS + r"/([^/]+)(/map|/cover|/files(?:/([^/]+))?)?", path)
        if match:
            world_id, resource, source_id = match.groups()
            if not resource:
                if post:
                    return self.json_response(store.update(world_id, self.read_json()))
                world = store.read(world_id)
                if query_fields(query).get("since") == world["revision"]:
                    return self.json_response({"unchanged": True})
                return self.json_response(world)
            if resource == "/map" and not post:
                from wc_atlas import map_path
                world = store.read(world_id)
                version = query_fields(query).get("v")
                if version and version != (world["map_overview"] or {}).get("source_id"):
                    raise Problem(409, "地图已更换，请重新打开。")
                image, extension = map_path(world, store.root / world_id)
                return self.send_file(image, image_extension=extension)
            if resource == "/cover":
                if post:
                    size = self.body_size(MAX_COVER)
                    return self.json_response(store.upload_cover(world_id, query_fields(query), self.rfile, size))
                suggestion = query_fields(query).get("suggestion", "0")
                if suggestion not in ("0", "1"):
                    raise Problem(400, "封面请求参数无效。")
                return self.send_file(store.cover(world_id, suggestion=suggestion == "1"))
            if post and resource == "/files":
                size = self.body_size(MAX_FILE)
                return self.json_response(store.upload(world_id, query_fields(query), self.rfile, size))
            if not post and source_id:
                return self.send_file(*store.attachment(world_id, source_id))

        if not post and re.fullmatch(r"/[A-Za-z0-9_.-]*", path):
            asset = WEB / (path[1:] or "index.html")
            if asset.suffix in ASSETS and asset.resolve() == asset and asset.is_file():
                return self.send_file(asset)
        raise Problem(404, "找不到此页面或接口。")

    def do_GET(self):
        try:
            self.route()
        except Problem as exc:
            self.json_response({"error": str(exc)}, exc.status)
        except ConnectionError:
            pass
        except TimeoutError:
            self.json_response({"error": "传输超时，请重试。"}, 408)
        except UnicodeError:
            self.json_response({"error": "文字编码无效，请使用 UTF-8。"}, 400)
        except (OSError, KeyError, ValueError, TypeError, IndexError):
            self.json_response({"error": "无法读写本地记录，请检查文件、磁盘空间和访问权限。"}, 500)

    do_HEAD = do_POST = do_GET


def make_server(port=8765, data_dir=DEFAULT_DATA):
    root = Path(data_dir).resolve()
    if root == WEB or WEB in root.parents:
        raise ValueError("请将项目数据放在 web 文件夹之外。")
    store = Store(root)
    server = ThreadingHTTPServer(("127.0.0.1", port), Handler)
    server.store = store
    return server


def running_workbench(port):
    """Recognize a running workbench when the Windows launcher is opened twice."""
    connection = HTTPConnection("127.0.0.1", port, timeout=2)
    try:
        connection.request("HEAD", "/")
        reply = connection.getresponse()
        return reply.status == 200 and reply.getheader("X-WorldCompiler") == "1"
    except (OSError, HTTPException):
        return False
    finally:
        connection.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", default=8765, type=int, help="local port (default 8765)")
    parser.add_argument("--data-dir", type=Path, default=DEFAULT_DATA, help="project directory (default worlds/)")
    parser.add_argument("--open", action="store_true", help="open the workbench in your browser")
    args = parser.parse_args()
    try:
        server = make_server(args.port, args.data_dir)
    except (ValueError, OverflowError, OSError) as exc:
        if (args.open and args.data_dir == DEFAULT_DATA and 0 < args.port <= 65535
                and isinstance(exc, OSError) and running_workbench(args.port)):
            webbrowser.open(f"http://127.0.0.1:{args.port}/")
            return
        parser.error(f"无法启动工作台，请检查端口与数据目录。{exc}")
    with server:
        url = f"http://127.0.0.1:{server.server_port}/"
        print(f"WorldCompiler  {url}\n{server.store.root}\nCtrl+C to stop", flush=True)
        if args.open:
            webbrowser.open(url)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
