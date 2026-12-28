# Local workbench guide

The browser and your AI use one local project. Start from a name or inspect an example. The [mapping guide](mapping-guide.md) explains how to investigate a world. The [API guide](agent-api.md) lets another AI resume from the same records.

## Open and return

Start with [the complete download](../README.md). Extract it to a writable folder and use a modern browser and Python 3.8 or later. No extra packages are required. On Windows, double-click `start-workbench.cmd` in that folder. On macOS or Linux, run `python3 workbench.py --open` from the repository root. The examples below use `python` for your Python 3 command.

Once the service starts, visit [the local address](http://127.0.0.1:8765/) on the same computer. Keep the server window open. Press Ctrl+C in that window to stop the service. Closing a browser tab leaves saved data intact. To switch between downloaded copies, stop the previous server first. A second launch at the same address can reopen the previous copy.

Run only one server per data directory. The launcher can reopen an existing workbench at its default address. If a different application already uses that port, start this workbench with `python workbench.py --port 8770 --open`. For a separate data folder, pass `--data-dir` and a path outside the served `web/` directory. Protect custom directories from version control and cloud synchronization yourself.

Choose **新建世界**. Only a name is required. Add a description if you know the intended edition or time period. A fresh project has three preliminary research tasks and an empty library. Use the pencil beside the title on the cover to edit the brief.

Click the world name at the top to switch projects. The browser remembers the most recent project. Bookmark the project URL to distinguish projects with the same name. If the linked or remembered world cannot be opened, check the port and data directory and try **重试**. Selecting a different entry explicitly switches the active world.

## Find your way around

Use the four tabs below the cover.

| Tab | What you can do |
| --- | --- |
| 总览 | Read the sourced setting, inspect the working map when available and check research progress. |
| 资料库 | Inspect sources in **研究资料**, trace claims in **地理证据**, compare **地点与关系**, record experiences in **场景与氛围**, check gaps in **调查覆盖** and keep creative notes in **个人创想**. |
| 任务 | Find all requests and research tasks. The badge counts open and in-progress items. |
| 动态 | Review the history of changes, including work reported by your AI. |

## Read the setting and map

Start with **添加资料** or use **AI 接入** to copy the handoff instruction. When an analysis is available, **资料摘录** shows a single source's summary until your AI supplies a synthesis. Once your AI writes **世界设定**, expand individual entries and open the cited sources. If you see **资料已更新，设定待复核**, ask your AI to check the changes to the brief or research. Unknowns can remain open.

1. In **总览**, choose **设置地图**. Select a working map from the library or choose **上传地图资料** to add a JPEG, PNG or WebP file up to 10 MiB.
2. Optionally enter a title and choose **保存地图**. **地图概览** becomes the main view and the setting stays available. Selecting a map leaves its review and adoption status unchanged.
3. Choose **标注工作点**. Click a location on the map or enter percentages from the left and top edges. Enter a name, add an optional description or task link and choose **保存工作点**.
4. Open a numbered point on the map or in **关键工作点** to inspect its details or linked task, edit the point or remove it. Use **放大查看** to inspect the map more closely.

Work points keep their positions relative to the image as you resize the window. Selecting a different image in the browser clears the visible markers. Previous selections and point lists remain in the project history. Recheck locations on the new image before marking them again. Changing the cover leaves the map alone.

## Capture a memorable scene

Open **资料库 → 场景与氛围 → 记录场景**. A title and a few words are enough to save a memory. Later add the observer's position, the landmark or the sounds, the light and weather, how the view changes on approach and what makes someone want to stay or explore. A place can be linked as the viewpoint or the target. From a place, choose **记录场景**. From a saved personal note, choose **据此记录场景** to start a linked design.

Search by place or detail and filter by type or **需复核**. Open a scene to inspect the sources and each reported check. **修订场景** keeps the earlier version. Record a different time or competing interpretation as a separate scene if both should remain current. The overview previews the latest current sourced account without a review flag or disputed citation. The checks are supplied by contributors. The workbench does not calculate visibility.

## Follow a place back to the evidence

1. In **研究资料**, open a source. Expand **出处与使用范围** to record a credit, publication date, upstream reference or limits on use. Keep unknown fields blank. This leaves the original and the analysis status intact.
2. Save an analysis and record a claim with its basis and locator. In **资料库 → 地点与关系**, choose **添加地点**. Cite the supporting claim. Use aliases for other names and keep same-name places separate.
3. Use **添加关系** to connect two places. Record the target edition and period, then add the scenario and conditions if applicable. A time is in hours. Straight distance and route length are separate quantities in metres. Leave unresolved values open.
4. Search for a name or alias. Filter by version, period or scenario, then open a place and a relationship. Follow the cited claim back to its source. Expand **组关系可能冲突** to compare records under matching conditions. A warning asks for a review. No finding changes the evidence.

These additions are permanent entries in the research history. Check the citations before saving. Keep alternatives separate and record corrections with their grounds. The overview links to the list when places exist. No map image or coordinate is necessary.

## Respond to research requests

When there are open requests, **查看资料请求** under **建设进度** opens a filtered task list. Open a request and use **直接回答** to write a reply or **补充资料** to provide material. Either opens a form where you can choose a note, file or link. The workbench saves a direct reply as a note linked to the request. Receiving material moves the request to **进行中**. Check whether the material answers the question before marking the task complete.

Your AI can link directly to a comparison. Expand the source under an option to check its basis. Choosing A, B or another card fills an editable note. Only submitting saves the answer. Use **自己回答** to write your own or **稍后处理** to defer. Your AI must read the updated project to see the result. Opening the link again shows the current state.

Open a request in **任务** to read the details and check any related material. To respond later, choose **稍后处理**. If you cannot answer, choose **我不清楚** for a question or **我也没有** for missing material. These responses remove the request from the open count and preserve it in **任务**.

The open count excludes requests already in progress. After the last open request leaves the filtered list, choose **查看全部请求** to find its new status. You can also set the status filter to **全部状态** at any time.

## Personal ideas

In **资料库 → 个人创想**, choose **写创想** to describe an experience you would like or a place you imagine. You can write freely or respond to a prompt. Every prompt is optional. Ideas stay out of the research task list, evidence and progress counts.

If a **待处理** request asks for a personal preference and has no linked material or map point, open it in **任务** and choose **移到个人创想**. The original request is preserved. To undo the move before anyone edits or replies, choose **编辑问题** under **灵感问题**, then **恢复为资料请求**. For missing source material or a necessary clarification about an edition, use the regular request form.

## Change the cover

Each world has its own cover. In **更换封面**, choose **自动匹配** to let your AI recommend a picture after confirming the setting and edition. Look under **为什么选这张图？** for the rationale and origin. Changing the world name or description clears the recommendation. New material can inform the next choice.

The workbench runs offline. Until a recommendation arrives, it uses [local scenery](artwork.md) based on landscape words in the name or description. If there is no clear match, the same project ID always gets the same fallback. The bundled sample starts with **海岸群岛**.

Choose **海岸群岛**, **远山城堡**, or upload a JPEG, PNG or WebP image up to 10 MiB to set a manual cover. It takes priority over AI suggestions until you switch back to automatic mode. Cover changes leave the source and evidence counts unchanged. If an illustration supplies research evidence, record its origin and edition in the source library.

## Try the Mist Isles

Choose **打开示例世界** on first use or in the project switcher. This imports the [original fixture](../samples/mist.json) into a separate writable project called 雾潮群岛. Events marked 示例 came from the import. Later edits persist in your copy.

1. In **资料库**, open **地理证据** and filter for **有争议**. One claim puts the reef west of the lighthouse, the other northwest. Open either claim and follow its source title to read the surviving chart notes.
2. In **任务**, open the request for 灰岬灯塔旧测绘图. Read why the survey year and scale matter. Choose **稍后处理** and check that the request stays in the task list.
3. Open the remaining request for 盐渡石路春汛观测表 in **任务**. Choose **补充资料**, then **直接回答**. Submit a clearly labeled test reply. Find the new note in **资料库** and check that the task is **进行中** while the note is **待分析**.
4. In **资料库**, open **调查覆盖** to see which source families still have gaps. Open **动态** to trace your changes. Reload the browser and confirm the same records are present.

## Use your own sources

| Control | Effect |
| --- | --- |
| 添加资料 | Add one nonempty file up to 64 MiB, an HTTP(S) link or a note. Include the edition or attribution. The service only records links. It never fetches them. |
| 已接收 | The file was stored and fingerprinted. Identical bytes in one world reuse the existing copy. Two different files can still retell the same account. |
| 保存分析 | Save a description of the inspected scope, limitations, upstream sources and discoveries. Analyzed sources may still contain disputed claims. |
| 记录证据 | Record one claim with a specific locator and basis. Keep competing accounts separate. Review can mark it verified or disputed. It cannot adopt a map change. |
| 新建任务 | Record a task or a request. Include what was tried, why it matters, what can proceed independently and how to decide it is resolved. Reopen an existing request instead of repeating it. |

In **总览**, progress bars count analyzed sources, verified claims and completed tasks against their respective known totals. New evidence can increase the totals. The number of undiscovered facts is unknown.

## Work with your own AI

When changing accounts on the same machine, open the intended project and use **AI 接入 → 复制接手指令**. Give that instruction to the next assistant. It includes a [read-only inventory](agent-api.md) with the project ID and port. Have the outgoing assistant finish its report and stop writing before the next one takes over. The new assistant can inspect actual replies, pending work and conflicts without the previous conversation.

Open **AI 接入** on the cover and copy the project-specific instruction to an AI that can access this repository and the same machine. The workbench supplies a local API. It includes no built-in model, web crawler or automatic file interpreter. The AI must report its work. A visible tab checks for updates every 2.5 seconds. A working report becomes stale after two minutes without a fresh report. Connection loss and the last reported AI state are separate.

When an AI posts an unrelated update while you are editing, the workbench checks whether the record you edited has changed. If the same record changed, compare your draft with the newer value before saving again. A completed request cannot be reopened by a stale upload.

## Private files and recovery

The default path is `worlds/<id>/`. Its readable `world.json` contains the project records, including the setting, map selection, work points and personal ideas. Attachments, including the working map image, are stored under `files/` by ID. Download a file from its source detail. Uploaded covers stay in `covers/`, including earlier versions after a change. **下载项目清单** in **AI 接入** exports the manifest, including personal ideas, notes and activity, without attachment or cover image bytes.

For a complete backup, stop the service and copy the entire project folder. To restore, put that copy under a clean data directory with its original ID and start the server against that directory. Never replace a newer copy without comparing revisions. A project revision tracks local writes. It does not imply approval of a shared base map. If the port changed, reopen the project on the new port, update your bookmark and copy a fresh **AI 接入** instruction.

Before relying on a backup, run `python -X utf8 wc_agent.py --verify-files "path/to/<id>"` on the stopped copy. Replace the whole path with the project directory named by its original ID. This command works offline, checks each source file against its recorded size and fingerprint, and inspects the headers of current and historical covers. It prints counts and issues by ID. Exit code 0 indicates no detected file issue. Exit code 1 indicates a discrepancy or an unreadable project. The check cannot attest to cover contents, detect unrecorded files or validate the truth or completeness of the manifest.

If an original is missing, recover the same bytes from a trusted copy. Uploading them again can restore the original ID. A conflicting download or replacement returns HTTP 409. Preserve the conflicting file and investigate before restoring.

The service binds to this computer only. It has no login, encryption layer or protection from other local programs with access to the machine. Keep files local, avoid exposing the port or forwarding it, and review what your own AI can access. A browser URL on its own gives a remote collaborator no access. Follow the [mapping guide](mapping-guide.md) to build on another project's work locally.
