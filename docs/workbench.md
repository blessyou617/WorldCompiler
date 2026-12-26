# Local workbench guide

The browser and your AI use one local project. Start from a name or inspect an example. The [mapping guide](mapping-guide.md) explains how to investigate a world. The [API guide](agent-api.md) lets another AI resume from the same records.

## Open and return

Double-click [start-workbench.cmd](../start-workbench.cmd) on Windows, or run `python workbench.py --open` from the repository root. Use a modern browser and Python 3.8 or later. No packages need installing. With the service running, visit [the local address](http://127.0.0.1:8765/). Keep the server window open. Press Ctrl+C in that window to stop the service. Closing a browser tab leaves saved data intact.

Run only one server per data directory. The launcher can reopen an existing workbench at its default address. If a different application already uses that port, start this workbench with `python workbench.py --port 8770 --open`. For a separate data folder, pass `--data-dir` and a path outside the served `web/` directory. Protect custom directories from version control and cloud synchronization yourself.

Choose **新建世界**. Only a name is required. Add a description if you know the intended edition or time period. A fresh project has three preliminary research tasks and no invented sources. The pencil beside its title edits the brief. Switch projects using the name at the top of the sidebar. On small screens open the menu first. The browser remembers the most recent project. Bookmark the project URL to disambiguate identical names.

## Try the Mist Isles

Choose **打开示例世界** on first use or in the project switcher. This imports the [original fixture](../samples/mist.json) into a separate writable project called 雾潮群岛. Its [illustration](artwork.md) is decorative. Events marked 示例 came from the import. Later edits persist in your copy.

1. In **世界总览**, open **争议记录**. Two claims put the reef west and northwest of the lighthouse. Open either one, then follow its source title. Check what the surviving chart notes actually say.
2. In **待办事项**, open the request for 灰岬灯塔旧测绘图. Read the missing information and its consequences. A missing document can remain an open question. **稍后处理** defers it. **我也没有** records that you cannot supply it. Both responses remove it from the overview and remain visible in the task list.
3. To test a receipt, choose **补充资料** on a request and provide a clearly labeled test note. Check **资料库** and the task. Receipt moves the task to 进行中. Analysis and completion remain separate.
4. In **调查覆盖**, read what was examined by family and what is still uncertain. In **建设记录**, trace the changes. Reload the browser and confirm the same records are present.

## Use your own sources

| Control | Effect |
| --- | --- |
| 添加资料 | Add one nonempty file up to 64 MiB, an HTTP(S) link or a note. Include the edition or attribution. The service only records links. It never fetches them. |
| 已接收 | The file was stored and fingerprinted. Identical bytes in one world reuse the existing copy. Two different files can still retell the same account. |
| 保存分析 | Save a description of the inspected scope, limitations, upstream sources and discoveries. Analyzed sources may still contain disputed claims. |
| 记录证据 | Record one claim with a specific locator and basis. Keep competing accounts separate. Review can mark it verified or disputed. It cannot adopt a map change. |
| 新建任务 | Record a task or a request. Include what was tried, why it matters, what can proceed independently and how to decide it is resolved. Reopen an existing request instead of repeating it. |

The overview counts active tasks and outstanding requests. Progress bars count analyzed sources, verified claims and completed tasks against their respective known totals. The total number of undiscovered facts is unknown. New evidence can increase a denominator.

## Work with your own AI

Open **AI 接入** and copy the project-specific instruction to an AI that can access this repository and the same machine. The workbench supplies a local API. It includes no built-in model, web crawler or automatic file interpreter. The AI must report its work. A visible tab checks for updates every 2.5 seconds. A working report becomes stale after two minutes without a fresh report. Connection loss and the last reported AI state are separate.

When an AI posts an unrelated update while you are editing, the workbench checks whether the record you edited has changed. If the same record changed, compare your draft with the newer value before saving again. A completed request cannot be reopened by a stale upload.

## Private files and recovery

The default path is `worlds/<id>/`. Its readable `world.json` contains the project identity, revision, source inventory, claims, coverage, tasks and activity. Attachments are stored under `files/` by ID. Download a file from its source detail. **下载项目清单** exports the manifest, including notes and activity, without the attachment bytes.

For a complete backup, stop the service and copy the entire project folder. To restore, put that copy under a clean data directory with its original ID and start the server against that directory. Never replace a newer copy without comparing revisions. A project revision tracks local writes. It does not imply approval of a shared base map.

The service binds to this computer only. It has no login, encryption layer or protection from other local programs with access to the machine. Keep files local, avoid exposing the port or forwarding it, and review what your own AI can access. A browser URL on its own gives a remote collaborator no access. The [public discovery plan](product.md) is future work.
