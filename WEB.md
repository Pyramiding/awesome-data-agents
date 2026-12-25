# 网页版维护

[打开网页版](https://pyramiding.github.io/awesome-data-agents/) · [返回资料总览](README.md)

网页是无后端、无外部脚本依赖的静态站点，由 GitHub Pages 从 `main` 分支根目录发布。资料、导读和更新批次均来自 `resources.json`。

## 文件与数据

- `index.html`：页面结构、阅读路线和系统参考图入口。
- `assets/styles.css`：深浅阅读主题、桌面与手机布局、键盘焦点和减少动画设置。
- `assets/theme.js`：在样式显示前读取当前浏览器的主题偏好。
- `assets/agent-network.svg`：原创的知识、执行、证据关系示意；完整系统参考图继续使用仓库原图。
- `assets/app.js`：全站搜索、交叉筛选、手机筛选抽屉、资料视图、连续阅读、目录、浏览历史与当前浏览器收藏。
- `assets/catalog.js`：资料类型、工程主题、检索排序、浏览历史清理、关联资料、日期、URL 状态与搜索高亮。
- `scripts/validate-catalog.mjs`：索引结构、真实日期、嵌套证据链接、更新历史与文档计数的一致性检查。
- `tests/browser/`：Playwright 桌面与手机尺寸的 Chromium 回归测试；只作为开发依赖，不向站点用户加载外部脚本。
- `.nojekyll`：直接发布静态文件。

资料总数、分类数量、截止日期、“本轮补录”与历史批次来自索引。提交后由 Pages 发布。论文专题由索引生成，网页中的 Markdown 文档链接打开 GitHub 渲染页面。 [论文专题](PAPERS.md) · [更新记录](UPDATES.md)

## 本地检查与预览

需要 Node.js 22+ 与 Python 3，不需要安装前端依赖：

```sh
npm test
npm run check
npm run preview
```

打开 `http://127.0.0.1:4173/`，浏览器通过 HTTP 读取资料索引。

浏览器关键路径检查需要安装锁定的开发依赖与 Chromium：

```sh
npm ci
npx playwright install chromium
npm run test:browser
# 全量入口：结构、单元与浏览器测试
npm run validate
```

Playwright 自动启动预览服务，覆盖分页、交叉筛选、历史批次链接、分享与刷新、中文输入、连续阅读、浏览器前进后退、焦点返回、本地偏好、索引错误重试和窄屏布局。移动端通过 Chromium 设备模拟。`PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` 可指定已有 Chromium。`TEST_BASE_URL` 可切换到线上站点。

GitHub Actions 的 `Validate catalog and browser` 对推送、PR 和手动触发运行同样的检查。浏览器和系统依赖由 Playwright 官方镜像提供。升级 `@playwright/test` 时，同步更新工作流里的镜像版本和摘要。浏览器测试失败时保留截图和 trace 7 天。测试在 CI 预览页运行，外部资料的版本、许可和内容仍须回到原始来源核验。

## 交互与状态

资料类型保持原来的六类。工程主题由 `TOPICS` 中的标签映射推导。一条资料可以属于多个主题，主题数量不能相加当作总数。

[协作与规划专题](https://pyramiding.github.io/awesome-data-agents/?topic=coordination#library) 可按多智能体、任务规划、工具调用筛选，再叠加[公开实现](https://pyramiding.github.io/awesome-data-agents/?topic=coordination&type=open-source#library)或[研究资料](https://pyramiding.github.io/awesome-data-agents/?topic=coordination&type=research#library)。Analyst Agent 和 Databricks 的详情均可进入[离线实测](reproductions/agent-coordination.md)。[本批链接](https://pyramiding.github.io/awesome-data-agents/?batch=2026-12-25-agent-coordination#library)只展示该批新增及补标条目。

[训练与奖励专题](https://pyramiding.github.io/awesome-data-agents/?topic=training#library) 支持强化学习、轨迹优化、奖励模型、可验证奖励四种筛选。选择[已实跑部分步骤的论文](https://pyramiding.github.io/awesome-data-agents/?topic=training&type=research&verification=partial-run#library)可以从详情进入评分实验。

[进化与纠错专题](https://pyramiding.github.io/awesome-data-agents/?topic=learning#library) 汇集带有 `self-evolution`、`memory` 或 `error-repair` 标签的条目。专题按钮复用技术标签筛选，切换时保留资料类型、搜索词和批次。选「全部机制」只清空标签。

类型与主题可以交叉筛选。侧栏类型数量保留其他筛选条件、忽略当前类型；主题数量保留其他条件、忽略当前主题。因此它们表示可切换到的结果数，不是固定的全站统计。

搜索、类型、工程主题、语言、公开状态、技术标签、排序、最近浏览视图与条目详情保存在 URL 参数中，可以直接分享，旧版链接继续有效。收藏、最近浏览、深浅主题、字号与卡片/列表偏好只存放在当前浏览器的本地存储中，不建立账号，也不上传记录。最近浏览最多保留 30 个有效资料 ID，表示打开过导读，不表示读完原文；分享该视图时，另一台设备按自己的本地记录显示。

「历史批次」用 `?batch=<id>#library` 固定该轮涉及的资料，包含新增、更新、勘误和议程复核。批次归属来自历史记录，打开条目时显示索引里的最新导读。「复制批次链接」分享整批资料。叠加搜索或筛选后，可从地址栏复制带附加条件的链接。 [查看 11 月 2 日批次](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-02-incremental#library)

顶部 `Ctrl/Cmd + K` 打开全站搜索，不受当前类型、语言和收藏等筛选条件影响。支持方向键与 Enter 选择，打开后关闭阅读窗口仍回到原先范围；“查看全部匹配结果”则将关键词带入完整资料库。未输入关键词时显示最近浏览，没有浏览记录时显示按原始日期排列的资料。中文组合输入不重置内容，高亮只生成文本节点。

资料库内的搜索继续叠加当前范围。默认智能排序在搜索时优先项目标题、机构与技术标签匹配，没有关键词时使用原始日期；最近浏览视图默认按打开顺序排列。也可以明确选择原始日期、收录时间或名称排序。手机把类型、主题、语言、状态、标签和排序集中到原生对话框中，选项实时生效，“查看资料”返回当前结果。

已补齐论文元数据的条目可用作者或 DOI 搜索。桌面端打开「论文筛选」，手机端在「筛选资料」里可以叠加会议、届次、数据开放范围、运行条件和复现核验。条件随网址分享，例如 [VLDB 2026 的本地试跑入口](https://pyramiding.github.io/awesome-data-agents/?type=research&venue=VLDB&edition=2026&runtime=local#library)。没有结构化元数据的旧论文仍在全部论文中，启用论文专用条件后只匹配已标注条目。

点击标题或“阅读导读”进入阅读窗口，按打开时的筛选顺序切换上下条；直接分享的资料即使不匹配筛选也能打开，并回到全部资料序列。左侧目录可跳到摘要、机制、阅读路线、证据边界与出处；手机端目录横向浏览。`←` / `→` 切换资料，`Esc` 关闭，`/` 聚焦范围内搜索。字号可切换标准/大字。相关资料依共同技术标签和同一发布机构排序并显示关联依据，不使用热度或未经验证的质量评分。关闭窗口或浏览器返回会保留筛选。

原始日期与收录时间分开排序；`agenda`、早期项目与归档项目保留明确标记。详情页展示日期依据、许可范围、阅读路线、使用边界与本次核验范围；预览版单独标注。页面不宣称重新执行过项目或验证过所有产品能力。仅更新证据的记录不会清空“本轮补录”，该按钮继续指向最近一次确有新增的批次。

站点资源使用 `?v=` 版本参数，避免刚发布时旧脚本与新页面混用。修改脚本、样式或模块导入时同步递增入口与 `app.js` 导入中的版本。

## 设计参考与取舍（2026-11-07）

| 一手参考 | 采用的思路 | 本仓实现 |
| --- | --- | --- |
| [Linear：A calmer interface for a product in motion](https://linear.app/now/behind-the-latest-design-refresh) | 稳定的头部层级、降低侧栏与边框的视觉权重，让内容更突出 | 紧凑首页、安静的类型侧栏、统一的视图与结果工具栏 |
| [Raycast Store](https://www.raycast.com/store) / [官方搜索说明](https://manual.raycast.com/extensions) | 可随时打开的搜索、分类浏览和分组视图 | 原生全站搜索对话框、键盘选择、收藏与最近浏览视图 |
| [Mintlify：Navigation](https://www.mintlify.com/docs/organize/navigation) | 分组导航、明确的浏览入口与阅读上下文 | 类型与工程主题分开筛选，保留详情目录并增加关联资料入口 |

界面与交互在本仓实现，继续使用 GitHub Pages 静态发布。将全站检索和范围筛选分开，保持资料 URL、证据展示和浏览器本地偏好可独立维护。

## 发布配置

GitHub 仓库的 **Settings → Pages** 使用 **Deploy from a branch → main → /(root)**。仓库的 Website 地址和 README 顶部指向同一个 Pages URL。若后续增加自定义构建，应同步更新此说明与部署设置。
