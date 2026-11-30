# Awesome Data Agents · 2026

**[打开网页版 →](https://pyramiding.github.io/awesome-data-agents/)** · 全站搜索、交叉筛选、最近浏览、连续阅读与收藏 · [网页维护说明](WEB.md)

> 一份把公开资料变成工程决策地图的 Data Agent 索引：从“能写 SQL”走向“可验证地完成数据工作”。

A source-checked guide to AI data agents: architectures, implementations, semantic layers, benchmarks and production practices. Chinese notes, original-language sources.

**354 条资料** · `88` 架构与实践 · `40` 公开实现 · `41` 分享与议程 · `125` 研究 · `35` 持续文档 · `25` 评测

**资料截止：2026-11-30（Asia/Shanghai）** · [学术会议论文](#学术会议论文) · [论文与复现材料](#附代码与数据的论文) · [海外工程案例与项目文档](#海外工程案例与项目文档) · [国内专题](#国内工程案例与项目文档) · [增量更新记录](UPDATES.md)

## 从这里开始 · Start here

| 你想做什么 / Your goal | 先看这里 / Start here |
|---|---|
| 建立全景认识 / Get oriented | [先看结论](#先看结论) → [2026 十个起点](#2026-十个起点) |
| 选项目、组件或接入方案 / Choose an implementation | [项目资料路线](PROJECT_GUIDE.md) → [实现选型快表](#选型快表) |
| 设计自己的 Data Agent / Design a system | [参考架构](#一眼看懂-data-agent) → [工程模式与反模式](#工程模式与反模式) |
| 评估质量与上线条件 / Evaluate readiness | [Benchmark 选择指南](#benchmark-选择指南) · [本仓实跑记录](#论文筛选与本仓实跑) · [设计评审模板](DESIGN_REVIEW.md) |
| 看公开分享或讲义 / Explore talks and slides | [公开分享导航](TALKS.md) → 按问题选择实录、幻灯片与官方培训入口 |
| 查新增资料或参与维护 / Follow changes or contribute | [更新记录](UPDATES.md) → [推荐资料 / 提交勘误](https://github.com/Pyramiding/awesome-data-agents/issues/new/choose) |

[收录规则](METHODOLOGY.md) · [贡献指南](CONTRIBUTING.md) · [机器可读索引](resources.json)

<details>
<summary><strong>完整导航 / Full contents</strong></summary>

[先看结论](#先看结论) · [参考架构](#一眼看懂-data-agent) · [交付成熟度](#交付成熟度从会回答到可托付) · [反模式](#工程模式与反模式) · [10 个起点](#2026-十个起点) · [国际导航](#国际资料导航) · [工程实践](#工程实践与公开分享) · [中文分享](#中文与国内实践) · [公开分享导航](TALKS.md) · [公开实现](#开源实现与公开源码) · [项目路线](PROJECT_GUIDE.md) · [论文评测](#论文与评测) · [设计评审模板](DESIGN_REVIEW.md) · [机器索引](resources.json)

</details>

这里不追求链接数量。每条资料都尽量回到作者、项目或大会原始页面，并回答三个问题：**它解决什么、采用什么机制、证据边界在哪里。** 仓库进一步把分散材料提炼成参考架构、交付成熟度与设计检查表，帮助读者做方案判断，而不只是收藏链接。

<details>
<summary><strong>English summary</strong></summary>

A source-checked, 2026-focused field guide to Data Agent architectures, production write-ups, public implementations, benchmarks, papers, and talks. Beyond indexing links, it synthesizes an engineering model for context, execution, verification, and governance. Chinese annotations stay concise while original titles and first-party links are preserved.

</details>

![Data Agent 原创系统参考图：跨层控制面约束身份、策略、预算审批与审计；Know 组织元数据、指标语义、血缘和已审核记忆；Act 通过任务 DAG、检查点及 SQL/Python/API 沙箱执行并观察；Prove 分别检查执行、数据与业务语义，附带来源、查询和限制，证据不足则澄清或升级；轨迹经评测、人工审核后形成获准的改进。](data-agent-system-map-v2.png)

*原创工程参考图：上层治理贯穿全程；中部展开上下文、任务 DAG、工具沙箱与分层验证；下层单独呈现经人工审核的评测改进。点击图片可查看细节。*

<details>
<summary>如何读这张图：三条容易被忽略的工程边界</summary>

- **上下文不等于原始数据。** 目录、指标定义、粒度、关联关系和新鲜度帮助规划；实际查询与计算进入受控工具运行时，不要求把全部数据塞进模型。
- **执行成功不等于答案正确。** 执行、数据质量和业务语义分别校验，并保留来源、查询与限制。图中 Verified 表示通过所配置的检查并附有证据，不是正确性的绝对保证；证据不足应澄清、局部修复或升级处理。
- **评测改进不等于自动自我训练。** Traces → Eval suite → Human review → Approved updates 是经审核的改进链；失败修复只重跑受影响步骤，不默认重启整个流程，也不直接把未验证结论写入长期记忆。

</details>

## 11 月工程落地与开源实现补录

回查 11 月 1–30 日，补录 **11 条**（中文 6 条、英文 5 条）。表中沿用各材料的原始日期。 [原批次快照](https://github.com/Pyramiding/awesome-data-agents/tree/414d75f3cc0ee804fc88e930349dd5bb555f8edc#11-月工程落地与开源实现补录) · [公开分享导航](TALKS.md#11-月工程分享补录) · [固定版本启动路线](PROJECT_GUIDE.md#11-月专题补录的启动路线)

### 可读案例与公开回放

| 原始日期 | 材料 | 可核对的实现 |
|---|---|---|
| 11-25 · 发布 | [网易云音乐 · Doris Summit 查询治理](https://www.selectdb.com/blog/netease-cloud-music-apache-doris-ai-query-governance) | 检查 Agent SQL 的执行前授权、执行中限流与审计。 |
| 11-21 · 发布 | [镜舟 MirrorPilot · 七步执行链](https://mirrorship.ai/zh/blog/mirrorpilot-data-agent-7-step-workflow) | 沿视图路由、工具参数、自然周对比和渠道下钻逐步核对。 |
| 11-18 · 发布 | [阿里云 MaxAgent · 作业诊断与定时巡检](https://xie.infoq.cn/article/ae9949cbcdc7dce37ebe012ba) | 从 Instance ID、LogView 到定时巡检和钉钉证据报告。 |
| 11-13 · 发布 | [Adswerve · BigQuery 两个报表落地案例](https://adswerve.com/blog/how-bigquery-agents-replaced-hours-of-reporting-for-two-enterprises) | 对照预处理表、用户凭据、定时刷新和查询窗口。 |
| 11-10 · 发布 | [本体建模与 GMV 异常 · 中文录屏](https://developer.cloud.tencent.com/video/88586) | 从 24 分钟看本体映射和收入下钻，从 30:14 看异常工作流。 |
| 11-09 · 发布 | [巴黎 Meetup · 五个分析 Agent 回放](https://getnao.io/blog/agentic-analytics-meetup-paris-shark-tank/) | 沿分段比较 MCP 范围、指标审核、拒答与上线评测。 |
| 11-03 · 发布 | [Dataracity · Fabric 语义模型前后对照](https://www.youtube.com/watch?v=1oPGjC1dP-4) | 用 AdventureWorks 的同一组问句复查模式精简、已验证答案和时间口径。 |

### 可按文档上手的开源实现

| 原始日期 | 材料 | 可核对的实现 |
|---|---|---|
| 11-27 · 版本 | [DataSwarm v0.0.2.beta](https://github.com/openJiuwen-ai/DataSwarm) | 用固定版启动说明和销售样例检查取数、分析与报告产物。 |
| 11-24 · 版本 | [NVIDIA Auto Ontology v1.3.0](https://github.com/NVIDIA/auto-ontology) | 用 Compose 和样例库跑通本体生成、语义召回与 ReAct 问数。 |
| 11-21 · 版本 | [DQAgent v0.3.0](https://wanghesong2019.github.io/dataquality-agent/) | 从内置 DuckDB 样例跑数据质量检测，对照根因证据和人工复核。 |
| 11-16 · 版本 | [CSVQL v3.1.0](https://melihbirim.github.io/csvql/) | 无需模型账号先跑本地 CSV 查询，再核对 JOIN 限额与拒绝审计。 |

## 2026-11-30：可跟做的工程分享与开源实现

**同日复核** 从 14:07:43 的提交接着查，可确认新增为 0 条。MotherDuck 主链接指向官方视频，SLayer 补齐固定版本的安装环境与许可证原文。 [本次复核记录](UPDATES.md#2026-11-30同日增量与入口复核)

新增 **11 条**，其中 7 条来自 11 月 26–30 日，4 条是较早的优质补录。另更新 **2 个已有项目**。 [原批次快照](https://github.com/Pyramiding/awesome-data-agents/tree/3d675e4b76553241d3eff0b4184e46a401fbe3eb#2026-11-30可跟做的工程分享与开源实现) · [实录与讲义](TALKS.md#11-月-30-日补录的实录回放与讲义) · [项目启动路线](PROJECT_GUIDE.md#本轮可跟做的实现)

### 近期发布与版本

| 日期 | 材料 | 可跟做的实现 |
|---|---|---|
| 11-30 · 发布 | [DataWorks × EMR Serverless Spark](https://developer.aliyun.com/article/1791753) · 工程教程 | 逐节点对照 OSS 增量识别、向量索引和样例验收。 |
| 11-30 · 版本 | [AgentSQL v4.22.0](https://agentsql.cn/) · 开源实现 | 按项目步骤配置工作空间、本地问数、撤权和审计。 |
| 11-28 · 版本 | [OpenDataAgent v0.3.0](https://github.com/opendata-lab/opendataagent) · 开源实现 | 从 Compose 启动追到 Pi 工具沙箱、SSE 和报表持久化。 |
| 11-27 · 发布 | [淘天直播 · Semantic + DSL2SQL](https://www.woshipm.com/ai/6501539.html) · 工程分享 | 看长尾问题怎样匹配口径、编译成 SQL，以及错答怎样回流治理。 |
| 11-27 · 发布 | [Sandscale · 隔离副本上的 SQL Agent](https://sandscale.dev/blog/use-case-text-to-sql-agent-on-a-sandboxed-copy) · 工程教程 | 对照脱敏导出、只读 SQL、超时与临时磁盘清理。 |
| 11-27 · 版本 | [Motley SLayer 2.1.0](https://docs.motley.ai/slayer/) · 开源语义层 | 从 MCP 启动，对照语义定义、编译 SQL 与时区边界测试。 |
| 11-26 · 文档 | [Microsoft · Fabric 语义模型问数](https://learn.microsoft.com/en-us/power-platform/architecture/key-concepts/copilot-studio-fabric/copilot-studio-fabric-analytics-agent) · 参考实现 | 对照 DAX Skill、连接器执行、查询纠错与结果核查。 |

已有项目方面，Datus Agent v0.4.6 可用配置和插件定义子 Agent；nao v0.4.8 增加个人 Skill 与实际 SQL 回传，v0.4.9 补充修复。 [Datus 子 Agent](https://docs.datus.ai/dev/subagent/configurable_subagent/) · [nao 能力说明](https://docs.getnao.io/nao-agent/chat/capabilities/tools-mcps-skills)

### 早期材料补录

| 日期 | 材料 | 可跟做的实现 |
|---|---|---|
| 11-24 · 版本 | [Datasette Agent 0.7a1](https://agent.datasette.io/) · 开源实现 | 用 SQLite 样例验证 SQL 工具，再核对 Datasette 权限及插件扩展。 |
| 11-24 · 发布 | [高德 Data Agent 工程实践](https://xie.infoq.cn/article/dfe92bf4f44cceed343cbf593) · 工程分享 | 沿业务澄清、可信取数和结论验证读完上下篇。 |
| 10-01 · 场次 | [MotherDuck · 60 分钟搭建数据 Agent](https://www.youtube.com/watch?v=Z7zt59iJz9g) · 实录与回放 | 跟着实录看只读连接、MCP 白名单和一套后端接入网页与 Slack。 |
| 09-11 · 场次 | [Manychat · 可证的分析 Agent](https://pretalx.com/pydata-amsterdam2026/talk/BANDQK/) · 回放与架构文章 | 看 SQL、业务语境与元数据如何一同进入证据及 CI。 |

## 2026-11-25：增量更新

新增 **8 条**，覆盖 11 月 22 日至 25 日（上海时间），并回查上次截止日。 [当日快照](https://github.com/Pyramiding/awesome-data-agents/tree/f3f7e1e09a3805d9f7458513e964f2cc1931b312#2026-11-25增量更新)

这组材料适合对照三类验收。**工作流**看审批、依赖和增量刷新。**分析结果**看指标粒度、时间窗口和样例对账。**Agent 执行**看失败后能否在调用上限内完成修正，以及每个问题实际触发多少查询。

| 类型 | 原始日期 | 资料 | 工程阅读重点 |
|---|---|---|---|
| 工程教程 | 11-25 · 发布 | [DataWorks × Hologres 图片检索](https://developer.aliyun.com/article/1789059) | 看四个 SQL 节点如何从方案确认走到生产发布，再用新增图片检验增量刷新。 |
| 版本说明 | 11-25 · 版本发布 | [Data Agent 2.4.0 · 看板助手](https://dataagent-doc.askdataservice.com/guide/releases/v2-4/release-2-4-0.html) | 复测多区块选中状态、会话恢复和展示文案变化对数据判定的影响。 |
| 工程博客 | 11-24 · 发布 | [ClickHouse · Agent 查询负载与批处理](https://clickhouse.com/blog/your-agents-dont-care-that-youre-a-batch-shop) | 把每个问题触发的选表、采样和复核查询计入并发预算，再检查它们是否挤占批处理窗口。 |
| 项目文档 | 11-24 · 功能发布 | [Databricks · Genie Migrate](https://docs.databricks.com/aws/en/migration/genie-migrate/convert) | 把 T-SQL 转为 Lakeflow 管道后，分别检查分组依赖、dry run 和真实数据对账。 |
| 功能文档 | 11-24 · 功能发布 | [BigQuery · 对话分析的统计函数](https://docs.cloud.google.com/bigquery/docs/release-notes#November_24_2026) | 核对趋势、季节性、变点和相关性所用的数据粒度与时间窗口。 |
| 评测教程 | 11-24 · 发布 | [LangChain · 只读 SQL Agent 的轨迹测试](https://www.ozercemkelahmet.com/articles/tutorial-sql-data-agent-langchain-tests) | 在不用模型 API 的测试里覆盖查询失败后的修正、只读连接和循环上限。 |
| 场景指南 | 11-23 · 发布 | [Aloudata · 电商促销毛利复盘](https://aloudata.com/resources/compare/ai-data-intelligence/ecommerce-promotion-margin-report-vs-data-agent) | 让报表和 Agent 共用毛利口径，对账后再沿渠道与商品维度追问。 |
| 评测预印本 | 11-21 · arXiv 提交（UTC） | [BIRD-FanOut · JOIN 重复计数排查](https://arxiv.org/abs/2611.29009) | 用一对多样本查 JOIN 放大导致的重复计数，同时复核基准标准答案。 |

## 海外工程案例与项目文档

11 月 21 日专题补录 **13 条** 2026 年公开材料，沿用原始发布、更新或场次日期。 [网页版英文资料](https://pyramiding.github.io/awesome-data-agents/?lang=en#library)

- **给业务口径指定维护人。** 先让领域专家审核问句和 SQL，再把表结构变更、无答案的问题和线上反馈带回评测。 [Spotify 知识簇](https://engineering.atspotify.com/2026/6/encoding-your-domain-expert-the-context-layer-behind-spotifys-data-assistant) · [DoorDash Vera](https://careersatdoordash.com/blog/inside-vera-doordashs-data-agent/)
- **从问题追到实际查询。** 核对查询是否以提问者身份执行，并保留业务主题、选表、查询日志和拒绝原因。 [Notion Data Scout](https://www.notion.com/blog/how-we-built-a-personal-data-scientist-for-every-notion-employee) · [incident.io 查询工具](https://incident.io/blog/agentic-data-analyst-pt-i)
- **把流程回归与上线验收接起来。** 用正反样本判断该用的工具是否用了、无关步骤是否被引入，再用同一套题对比候选版本与现网基线。 [Pinterest 评测](https://medium.com/pinterest-engineering/how-pinterest-improved-analytics-agent-compliance-with-loop-engineering-d3c52d0abaa2) · [Snowflake 版本评测](https://docs.snowflake.com/en/developer-guide/cortex-ai-cookbook/agent-evaluations)

| 材料 | 原始日期 | 值得展开看的细节 |
|---|---|---|
| [Thales · 机上娱乐 Data Agent 实录](https://answers.databricks.com/ai-agents-at-scale-thales-transformed-ife-databricks-genie-CKWj85NUA1Y) | 08-26 · 实录发布 | 文档检索、结构化问数和自定义 MCP 的路由，航司租户与用户身份的隔离。 |
| [Singapore CPF Board · AskPorto 实录](https://answers.databricks.com/askporto-building-intelligent-data-analytics-databricks-genie-N4E0DPd66JQ) | 08-26 · 实录发布 | 业务域路由、多网络分区、代用户授权及上线前测试。 |
| [Recruit · dbt Summit 回放](https://www.getdbt.com/dbt-summit/on-demand/beyond-semantic-models-domain-context-as-code-for-high-accuracy-text-to-sql) | 09-17 · 场次 | 在埋点 YAML、前端代码与 QA 之间维护同一套业务语境。 |
| [DoorDash · Vera](https://careersatdoordash.com/blog/inside-vera-doordashs-data-agent/) | 09-16 · 工程文章 | 建模数据与业务知识并行召回，领域负责人审核评测，复杂分析先确认计划。 |
| [Spotify · Vedder](https://engineering.atspotify.com/2026/6/encoding-your-domain-expert-the-context-layer-behind-spotifys-data-assistant) | 06-10 · 工程文章 | 知识簇包含数据集、审核示例和业务文档，监测示例失效与问题覆盖。 |
| [Notion · Data Scout](https://www.notion.com/blog/how-we-built-a-personal-data-scientist-for-every-notion-employee) | 10-08 · 工程文章 | 以用户身份查数，按需加载指标和技能，核对关联基数、分母与时间段。 |
| [incident.io · Agentic Data Analyst](https://incident.io/blog/agentic-data-analyst-pt-i) | 08-03 · 工程文章 | 业务主题版本化，BigQuery dry run、扫描预算和结果日志集中在查询工具。 |
| [Grab · 分析数仓支持 Agent](https://engineering.grab.com/from-firefighting-to-building) | 03-19 · 工程文章 | 将排障与修改分流，汇集数据和血缘证据后再进入测试与人工审核。 |
| [Pinterest · 分析流程评测](https://medium.com/pinterest-engineering/how-pinterest-improved-analytics-agent-compliance-with-loop-engineering-d3c52d0abaa2) | 11-12 · 工程评测 | 对每条规则同时测应用和跳过，再保留独立的回归集。 |
| [Microsoft Fabric · Data Agent ALM](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-source-control) | 08-27 · 文档更新 | 分别管理草稿与发布配置，经开发、测试、生产工作区晋升。 |
| [Databricks Genie · 文件分析](https://docs.databricks.com/aws/en/genie-agents/volumes) | 11-17 · 文档更新 | 整卷索引、页级引用以及提问者的卷读取权限。 |
| [Snowflake · Cortex Agent 版本评测](https://docs.snowflake.com/en/developer-guide/cortex-ai-cookbook/agent-evaluations) | 03-13 · 功能发布 | 在相同题集与裁判配置下比较基线和候选，再推进生产别名。 |
| [Starburst AIDA · 查询与工具配置](https://docs.starburst.io/latest/starburst-ai/aida-ai.html) | 11-19 · 版本发布 | 数据产品范围、查询预算、MCP 工具审批与审计记录。 |

[海外分享导航](TALKS.md#海外工程分享) · [项目文档阅读路线](PROJECT_GUIDE.md#海外项目文档阅读路线)

## 国内工程案例与项目文档

11 月 21 日专题补录 **10 条** 2026 年公开材料，保留各自的原始日期。 [在网页版筛选中文资料](https://pyramiding.github.io/awesome-data-agents/?lang=zh#library)

- **从业务场景反推工具边界。** 网易的冷表治理给出可审核的下线建议，孩子王则按岗位配置业务智能体。分别检查谁有权提出、复核和执行变更。 [网易智企实录](https://www.cnblogs.com/163yun/articles/23555859) · [孩子王案例](https://xie.infoq.cn/article/b55fdb7eca9006e2538557af0)
- **把业务口径追到查询。** 用同一个采购或销售指标核对语义定义、权限身份、SQL 展开和结果。 [镜舟架构与演示](https://mirrorship.ai/zh/events/mip-launch) · [金山云问数链路](https://docs.ksyun.com/documents/46113?type=3)
- **把试用题变成可重跑的评测。** 对照火山引擎三路首查与单路的开销，再用 DecideX 的做法分清配置、外部数据和评分条件。 [火山引擎查询链路](https://docs.volcengine.com/docs/data-agent-private/best-practice-intelligent-analysis-data-query-link-logic-explanation?lang=zh) · [观远评测文档](https://docs.guandata.com/product/decidex/agent-evaluation)

| 材料 | 原始日期 | 值得展开看的细节 |
|---|---|---|
| [网易智企·数帆 · DACon 实录](https://www.cnblogs.com/163yun/articles/23555859) | 11-05 · 实录发布 | 冷表下线建议、值班取证、业务本体、查询 DSL 权限与错例回流。 |
| [镜舟 MIP · 分场回放页](https://mirrorship.ai/zh/events/mip-launch) | 10-20 · 活动 | 优先看陈鹏的架构分享和董颖婷的产品演示。回放页可查看场次，讲义下载需提交表单。 |
| [AskTable · CAIO 峰会分享整理](https://www.asktable.com/zh-CN/blog/2026-09-22/see-first-decide-ai-data-insights-foundation) | 09-22 · 正文发布 | 配合正文中的幻灯片，读中国铝业如何把采购问数嵌入已有平台。 |
| [孩子王 × 阿里云 · 岗位智能体](https://xie.infoq.cn/article/b55fdb7eca9006e2538557af0) | 11-16 · 案例发布 | 复用元数据、指标和血缘，按岗位组织领域技能与定时任务。 |
| [JBoltAI · 问数到图表工程拆解](https://developer.aliyun.com/article/1737012) | 05-26 · 文章发布 | 并行预查、有限轮次工具执行、SQL 校验与 ECharts 后处理。 |
| [AskTable · 企业级产品架构](https://www.asktable.com/zh-CN/blog/2026-06-23/enterprise-product-architecture-private-deployment-integration) | 06-23 · 文档发布 | 网络分区、服务组件、Python 沙箱、数据源与模型出口。 |
| [火山引擎 · 私有版查询链路](https://docs.volcengine.com/docs/data-agent-private/best-practice-intelligent-analysis-data-query-link-logic-explanation?lang=zh) | 02-02 · 文档更新 | 三路在首次 SQL 查询处择优，胜出链路继续执行后续查询。 |
| [观远 DecideX · 智能体评测](https://docs.guandata.com/product/decidex/agent-evaluation) | 09-22 · 文档更新 | 对照正式配置快照、实时外部数据和待审核改进草稿。 |
| [金山云 KMR · 智能问答](https://docs.ksyun.com/documents/46113?type=3) | 11-12 · 文档更新 | 澄清口径、继承追问条件，展示 SQL、耗时与扫描行数。 |
| [百度胜算 · 核心概念](https://cloud.baidu.com/doc/DataBuilder/s/Gm99rhc4v) | 08-28 · 文档更新 | 对象、关联和动作进入语义建模，权限落到具体资源。 |

[公开分享导航](TALKS.md#国内工程分享) · [项目文档阅读路线](PROJECT_GUIDE.md#国内项目文档阅读路线)

## 2026-11-21：增量更新

本轮新增 **8 条**。接续 11 月 20 日上午的版本，回查当天发布的材料，核验至 11 月 21 日。

- **把权限测到每次调用。** 用两个权限不同的账号问同一个区域销量问题，核对可访问的数据域、可见行列和实际执行的 SQL。接入外部工具后，再检查该工具是否已启用，以及调用用的是个人授权还是共享凭据。 [JimuChatBI 权限配置](https://help.jimureport.com/chat2bi/role/) · [Genie MCP 接入](https://docs.databricks.com/gcp/en/genie-agents/external-tools)
- **把回归测到数据和交付物。** 问数场景用同一份合成数据复测重复记录、指标冲突和证据不足时的拒答。管道迁移还要对账，并记录扫描量与重跑范围。 [Google 合成评测](https://cloud.google.com/blog/products/data-analytics/a-data-simulator-to-test-agents) · [Vodafone 迁移实践](https://cloud.google.com/blog/products/data-analytics/vodafone-cuts-data-pipeline-costs-30-via-data-engineeringagent)

| 类型 | 原始日期 | 资料 | 工程阅读重点 |
|---|---|---|---|
| 公开分享 | 11-20 · 视频发布 | [OpenAI · Meet the Data Agent in ChatGPT](https://www.youtube.com/watch?v=KrlfehIapEA) | 三集演示覆盖插件、团队数据接入与追问核查。配套视频见[分享导航](TALKS.md#11-月-20-日新增的视频与议程)。 |
| 国内议程 | 11-20 · 议程公布 | [AskTable 等 · 企业级数据智能体的前沿与实践](https://www.asktable.com/zh-CN/blog/2026-11-20/chengdu-enterprise-data-agent-event-2026) | 成都场次安排在 11 月 27 日，涵盖企业问数、本体及数据工程。当前可读材料为议程。 |
| 技术博客 | 11-20 · 发布 | [JEECG · JimuChatBI 智能问数](https://www.cnblogs.com/jeecg158/p/23733725) | 注册数据域和术语规则，再从问数结果回看口径与 SQL。[建模配置](https://help.jimureport.com/chat2bi/) |
| 技术博客 | 11-20 · 发布 | [Google Cloud · Managed Airflow agents](https://cloud.google.com/blog/products/data-analytics/scaling-airflow-pipelines-with-ai-agents-on-managed-airflow) | 把失败任务诊断、升级评估、代码迁移与人工复核串起来。Cymbal Shops 是演示案例。 |
| 技术博客 | 11-20 · 发布 | [Vodafone · BigQuery 管道迁移](https://cloud.google.com/blog/products/data-analytics/vodafone-cuts-data-pipeline-costs-30-via-data-engineeringagent) | 对照存储过程和 Dataform DAG，并行化后量化重复扫描，再评估中间结果缓存。 |
| 评测实践 | 11-20 · 发布 | [Google Cloud · Data Agent 合成评测](https://cloud.google.com/blog/products/data-analytics/a-data-simulator-to-test-agents) | 固定蓝图和随机种子，用带冲突与重复的数据检验问数、对账及拒答。 |
| 项目文档 | 11-20 · 功能发布 | [Databricks · Genie Agents 连接外部 MCP](https://docs.databricks.com/gcp/en/genie-agents/external-tools) | 分别核对 Unity Gateway 注册、工具级开关和 Agent mode 调用。[发布说明](https://docs.databricks.com/gcp/en/ai-bi/release-notes/2026#mcp-tools-in-genie-agents-are-generally-available) |
| 项目文档 | 11-20 · 版本发布 | [Tonic Fabricate 5.2.0](https://www.tonic.ai/tonic-fabricate-release-notes/5-2-0) | 执行前审查脱敏方案，按次保留文件和运行日志。 |

## 2026-11-20：增量更新

这轮收录 11 月 7 日至 20 日的 **16 条资料**，包括 12 篇技术文章、两篇大会复盘、一条按需回放入口和一条中文会议议程。按实际要解决的问题，可以从下面三处读起。

- **语义层怎么选。** 先把验收题拆成关系追踪、指标聚合和两者结合，再拿同一份数据比较上下文方案。Atlan 的内部评测提供了固定数据快照与比较答对成本的做法，Data Crafters 则展示了如何按题型对照本体和星型语义模型。 [Atlan](https://atlan.com/frontier/essays/a-context-bench-for-analytics-agents/) · [Data Crafters](https://datacrafters.io/ontology-powered-data-agents-in-microsoft-fabric-a-step-up-from-semantic-models/)
- **指标怎么变成可执行约束。** 用一个含重试的成功率问题同时检查指标粒度、分母和时间窗，再追踪回答里的数字能否回到认证口径及查询。 [Onehouse 指标建模](https://www.onehouse.ai/blog/announcing-onehouse-semantic-layer) · [阿里云 AIDBS](https://developer.aliyun.com/article/1784599)
- **Agent 在哪里取数、留下什么记录。** 正泰集团的复盘展示了应用服务按用户授权取数，再把结果交给临时 DuckDB。结合 Google Cloud 的日志说明，可以把「允许查哪些数据」和「允许留下哪些会话内容」分别验收。 [Doris Summit 复盘](https://www.selectdb.com/blog/chint-selectdb-ai-agent-vector-search-practice) · [BigQuery / Looker 观测与治理](https://cloud.google.com/blog/products/data-analytics/enterprise-ai-agent-observability-with-bigquery-and-looker)

### 公开分享

| 日期依据 | 可读材料 | 建议关注 | 原始入口 |
|---|---|---|---|
| 11-18 · 复盘发布 | 正泰集团，讲者署名复盘 | 按角色取数后在受限结果集内生成报告 | [SelectDB](https://www.selectdb.com/blog/chint-selectdb-ai-agent-vector-search-practice) |
| 11-15 · 复盘发布 | Robert Sahlin，正文和视频入口 | 把新鲜度告警沿血缘传给分析 Agent | [讲者博客](https://robertsahlin.substack.com/p/building-data-platforms-by-for-and) |
| 11-14 · 场次 | COSCon'26，官方议程 | 围绕 GMV 下滑核对指标、数据源和查询前校验 | [大会日程](https://www.bagevent.com/event/coscon26) |
| 11-11 · 美洲首场 | Databricks DATA + AI LIVE，官方回放入口 | 观察业务语境如何进入销售与 AI 支出等演示任务 | [主办方回放页](https://www.databricks.com/resources/webinar/context-is-just-the-beginning) |

视频入口与场次核验范围见 [公开分享导航](TALKS.md#11-月新增的复盘回放入口与议程)。

### 技术文章与博客

| 发布日 | 主题 | 阅读重点 | 原文 |
|---|---|---|---|
| 11-19 | Redshift 执行治理 | 逐层核对访问权限、行数上限、查询资源与模型预算 | [AWS](https://aws.amazon.com/blogs/big-data/guardrails-and-cost-control-for-your-agentic-workloads-with-amazon-redshift/) |
| 11-19 | 分析知识如何复用 | 每日合并重复知识、标记冲突、保留来源，核对首批预览权限范围 | [Hex Knowledge Engine](https://hex.tech/blog/knowledge-engine/) |
| 11-18 | 上下文对照实验 | 107 道内部业务题，对照历史 SQL、指标层等，并计算答对成本 | [Atlan Frontier Labs](https://atlan.com/frontier/essays/a-context-bench-for-analytics-agents/) |
| 11-18 | 可执行指标包 | 用构建重试检验逻辑实体粒度，走查 YAML 校验与发布 | [Onehouse](https://www.onehouse.ai/blog/announcing-onehouse-semantic-layer) |
| 11-17 | 业务知识与报告证据 | 网关权限、带出处的业务知识和报告数字到 SQL 的链路 | [阿里云 AIDBS](https://developer.aliyun.com/article/1784599) |
| 11-15 | SQL 语义校验 | 结果契约、Join 扇出、独立对账、歧义澄清 | [HELLO程序员](https://cloud.tencent.com/developer/article/2784662) |
| 11-13 | 分析结果复核 | 对齐电力与气象数据，用上一年同期检查供暖阈值 | [Simon Späti / MotherDuck](https://motherduck.com/blog/business-knowledge-agentic-data-analysis-without-data-team/) |
| 11-13 | 线上观测与评测 | 分开验收指标、Trace、会话日志与评测，并覆盖受保护知识源 | [Google Cloud](https://cloud.google.com/blog/products/data-analytics/enterprise-ai-agent-observability-with-bigquery-and-looker) |
| 11-11 | 企业语境检索 | 从资产提取有出处的语境，和认证定义一起排序 | [Databricks Genie Ontology](https://www.databricks.com/blog/announcing-ga-genie-ontology) |
| 11-10 | Data Agent 验收 | 用同一批数据和实际角色测试多轮、可编辑产物与 API 调用 | [衡石科技](https://www.hengshi.com/blog/data-agent-platform-selection-metrics-visual-delivery-2026.html) |
| 11-09 | 分析会话成本 | 拆解模型、缓存未命中、工具调用与失败重试的开销 | [Hex 工程博客](https://hex.tech/blog/crashing-the-cost-of-data-intelligence/) |
| 11-09 | Fabric 语义建模对照 | 预先计算标准答案，对照本体、星型模型与混合路由 | [Data Crafters](https://datacrafters.io/ontology-powered-data-agents-in-microsoft-fabric-a-step-up-from-semantic-models/) |

## 2026-11-06：重点项目证据复核

定向复核 **6 个已有项目**，总数保持 **168**。版本日期、文档提交与核验日期分别记录，不代表全库重新验证或项目实际运行测试。

- **MCP Toolbox v1.16.0：** [发布证据](https://github.com/googleapis/mcp-toolbox/releases/tag/v1.16.0)与固定提交的 SQL 工具说明分开呈现；protected 仍允许经验证的会话临时写入，不等于严格只读。
- **Vanna / Data Formulator：** 前者修正“身份传递等于行级过滤”的过宽措辞；后者保留稳定 0.7.0，并单列官方称为 beta 的 0.8b1，不能仅凭 GitHub prerelease=false 判作稳定版。
- **WrenAI / DB-GPT / Jupyter AI：** 固定许可证和已读技术文档的提交，补充评测、结果截断和 Notebook 同步边界。全部核验范围见条目详情及 [更新记录](UPDATES.md)。

新增自动结构校验与桌面/手机 Chromium 关键路径测试；检查方法见 [网页维护说明](WEB.md)。

## 2026-11-05：技术文档、项目路线与公开分享

本轮补录 **12 条** 2026 年资料，并为 **5 个**已有项目补齐官方阅读路线。它是按主题补强，不将这些历史材料写成上次上传后的新发布；原始日期、版本与核验时间分别记录。

从 [四条动手阅读路线](PROJECT_GUIDE.md#四条动手阅读路线)进入，或按 [公开分享导航](TALKS.md)选择实录、PDF 和培训页。完整明细见 [更新记录](UPDATES.md) 与 [机器索引](resources.json)。

这轮更值得带着问题读的三个工程判断（本仓编辑归纳）：

- **看到配置入口，还要找到实际执行约束的位置。** [Spring AI Alibaba 高级文档](https://github.com/spring-ai-alibaba/DataAgent/blob/main/docs/ADVANCED_FEATURES.md)明确 API Key 后端校验尚未完成；[Google MCP 文档](https://docs.cloud.google.com/data-agent-kit/use-mcp-servers)则把工具调用与数据服务授权分开说明。
- **有流程说明，还要检查它是否真的阻止错误交付。** [三个分析 Harness 讲义](https://www.insightextractor.com/p/session-slide-and-recording-build)给出可审阅的文件布局，但示例 hook 只是提醒；指标变化后的证据失效也需要实际实现。
- **同样叫语义层，数据放置与执行路径可能不同。** [AWS / AtScale 教程](https://aws.amazon.com/blogs/machine-learning/build-a-semantic-layer-for-agentic-ai-on-aws-with-atscale-and-amazon-bedrock-agentcore/)将分析数据先汇入 Redshift；对照系列中的图谱和虚拟化方案，选型时应把上下文、计算位置和身份路径一起比较。

<details>
<summary><strong>展开本轮补录的 12 条资料</strong></summary>

| 原始日期 | 一手资料 | 类型 / 阅读价值 |
|---|---|---|
| 04-07 | [DataHub Agent Context Kit：从目录上下文到分析 Agent](https://datahub.com/blog/building-autonomous-data-agents/) | 架构教程；SDK 与 MCP 两条接入路径，历史代码需核对当前版本 |
| 07-01 更新 | [火山引擎 DataAgent 私有化：3.21 系列文档](https://docs.volcengine.com/docs/data-agent-private/v3-21-0?lang=zh) | 持续文档；检索范围、版本形态、工具开关与接口凭证 |
| 07-10 | [Catch 7 AI Analysis Mistakes](https://www.insightextractor.com/p/maven-session-slide-deck-download) | 公开讲义；18 页检查指标、粒度、时期、来源与证据 |
| 07-16 | [Build 3 AI Harnesses for Trustworthy Analytics](https://www.insightextractor.com/p/session-slide-and-recording-build) | 公开讲义；15 页上下文、校验与证据复用设计 |
| 08-04 | [AWS 多模态数据分析：MCP / A2A 与 Supervisor](https://aws.amazon.com/blogs/industries/multi-agent-multimodal-data-analysis-on-aws-part-2-multi-agent-orchestration-and-predictive-analytics/) | 架构教程；配套前篇的数据治理，使用合成数据演示 |
| 08-20 | [火山引擎：分析洞察搭建流程概览](https://developer.volcengine.com/videos/7566240392669528073) | 官方视频页；已核验简介和日期，完整播放未独立测试 |
| 09-10 | [DataHub + SecuPi：上下文与运行时控制](https://datahub.com/blog/agent-governance-with-datahub-and-secupi/) | 架构；用户身份、字段屏蔽和审计链分工 |
| 10-20 | [AWS + AtScale：语义模型与 AgentCore](https://aws.amazon.com/blogs/machine-learning/build-a-semantic-layer-for-agentic-ai-on-aws-with-atscale-and-amazon-bedrock-agentcore/) | 架构教程；SML、MCP、身份传播与部署 |
| 10-26 更新 | [Google Data Agent Kit：Use MCP servers](https://docs.cloud.google.com/data-agent-kit/use-mcp-servers) | 持续文档；工具角色、服务权限、账号模拟与策略执行 |
| 10-29 release | [SQLBot](https://github.com/dataease/SQLBot) | ChatBI 应用 / MCP 提供方；附加条件的 modified GPLv3 |
| 10-30 更新 | [Databricks：Use the Genie Agents API](https://docs.databricks.com/aws/en/genie-agents/conversation-api) | 持续文档；会话、Agent mode 与管理 API 分开授权 |
| 11-02 | [衡石：多轮问数的上下文、偏好与学习开关](https://www.hengshi.com/blog/hengshi-data-agent-context-preferences-learning.html) | 架构实践；会话条件、业务定义和长期复用分别验收 |

</details>

## 先看结论

> 以下是本仓对 2026 年公开材料的编辑归纳，不是行业标准或厂商排名。判断依据均可沿链接回到原始资料。

1. **瓶颈正从“模型会不会写 SQL”转向“系统有没有正确上下文”。** Schema 只是起点，业务指标、术语、血缘、历史查询、组织知识与新鲜度共同决定答案上限。可对照 [OpenAI](https://openai.com/index/inside-our-in-house-data-agent/)、[Anthropic](https://claude.com/resources/articles/how-anthropic-enables-self-service-data-analytics-with-claude) 与 [Snowflake](https://www.snowflake.com/en/blog/agent-context-layer-trustworthy-data-agents/) 的实践。
2. **可靠性来自受限执行器与独立验证，而不是更长的推理文本。** SQL、Python 或 Spark 需要在可控环境执行；“能运行”“结果合理”“业务语义正确”必须分开检查。
3. **语义层正在从静态词典变成 Agent 循环中的 runtime 与 validator。** 它不仅解释指标，也约束 grain、join、fan-out、权限和工具选择。
4. **评测单位正在从最终答案扩展到轨迹、证据、拒答、成本与时延。** [Hex](https://hex.tech/blog/evaluate-data-agents/)、[DAB](https://arxiv.org/abs/2603.20576) 和 [ClickHouse](https://clickhouse.com/blog/agentic-analytics-benchmark-data-agent-mnist) 展示了不同层次的测法。
5. **Multi-Agent 不是默认答案。** 只有并行探索、专业分工或权限隔离带来明确收益时，额外的状态、成本和故障链路才值得承担；其余场景先把单 Agent、确定性工具与验证闭环做好。

## 一眼看懂 Data Agent

Data Agent 的难点，不只是把自然语言翻译成查询，而是让系统在正确的数据、业务语义和权限边界内，完成可执行、可验证、可追溯的分析。本仓用四个问题组织资料：**它知道什么、如何行动、怎样证明、由谁控制。**

| 工程轴 | 核心问题 | 关键构件 | 交付时应看到什么 |
|---|---|---|---|
| **Know · 上下文** | Agent 是否拿到了正确的业务语境？ | Schema、指标口径、Glossary、Lineage、历史查询、Ontology、Skills | 上下文有来源、版本、权限和新鲜度，而不是一次性把整库 Schema 塞进 Prompt |
| **Act · 执行** | Agent 如何把问题变成受控步骤？ | 澄清、计划、工具选择、SQL/Python/Spark、Sandbox、停止条件 | 每一步可中断、可复现；高风险工具受限，凭据不进入模型上下文 |
| **Prove · 验证** | 为什么相信结果，而不只是一段流畅回答？ | 语法、结果与语义检查，引用、轨迹、不确定性 | 展示数据来源、执行过程与验证结果；证据不足时拒答或升级 |
| **Control · 运营** | 上线后如何持续安全、稳定地工作？ | 权限、审批、审计、Trace、Evals、回归集、成本/时延预算、反馈与记忆 | 质量退化可发现，错误可追踪，写操作可审批，版本可回滚 |

```text
业务问题
   ↓
意图识别与澄清 ───────────── 身份、权限与风险策略
   ↓
上下文路由 ───── Schema｜指标｜术语｜血缘｜历史｜Skills
   ↓
计划与工具选择 ───────────── 任务分解、预算、停止条件
   ↓
受控执行 ─────── SQL｜Python｜Spark｜搜索｜BI
   ↓
多层验证 ─────── 可运行｜结果｜语义｜证据｜不确定性
   ↓
回答或经审批的行动
   ↺
Trace → Evals → 回归 → 反馈/记忆
```

只覆盖中间的“生成并运行 SQL”，仍是能力组件；上下文、执行、验证和运营形成闭环后，系统才接近可长期使用的 Data Agent。

## 交付成熟度：从会回答到可托付

这里衡量的不是模型聪明程度，而是一个 Data Agent 是否具备进入真实工作流的条件；它与论文中的自治等级不是同一套分类。

| 阶段 | 系统能做什么 | 升级前必须补齐 |
|---|---|---|
| **M0 · 可检索** | 找到相关表、指标和文档，回答定义类问题 | 权威来源、权限过滤、上下文新鲜度 |
| **M1 · 可执行** | 运行 SQL/代码，产出表格或图表 | 只读默认、Sandbox、超时/行数限制、可复现产物 |
| **M2 · 可验证** | 检查计划、查询、结果和业务语义，并附带证据 | 失败分类、确定性校验、引用、拒答与人工升级路径 |
| **M3 · 可运营** | 在生产环境持续服务，并发现质量回退 | Trace、版本化回归集、Baseline、成本/时延预算、发布门禁 |
| **M4 · 可行动** | 在明确授权后触发下游流程或写操作 | 人工审批、最小权限、幂等、回滚与完整审计 |

成熟度不是功能计数：若权限、验证或回滚缺位，即使系统能完成复杂任务，也不应向更高阶段标注。可直接使用 [Data Agent 设计评审模板](DESIGN_REVIEW.md) 做上线前检查。

## 按目标阅读

| 你的目标 | 建议先读 | 再看实现/评测 |
|---|---|---|
| 企业问数 / ChatBI | OpenAI、Anthropic、Snowflake Context Layer | DAB、Shopee、DataHub |
| 多源深度分析 | Google Data Agent Kit、Databricks Genie | DataSpace、DeepEye |
| 数据工程 Agent | Altimate Code、Snowflake Cortex Code | DataClawEval、DataWorks、RHOAI |
| 质量与评测体系 | OpenAI、Hex、ClickHouse | AgenticDataBench、Microsoft workshop |
| 语义与上下文层 | DataHub、EvoOntology、Datus | WrenAI、Snowflake Cortex Sense |

## 工程模式与反模式

| 反模式 | 典型症状 | 更稳妥的工程模式 |
|---|---|---|
| **Schema 全量灌入 Prompt** | 上下文过长、过时，命中原因难解释 | 分层检索，只装配与当前问题有关的 Schema、指标和历史证据 |
| **SQL 能跑就算正确** | Grain、Join、单位或业务口径仍可能错误 | 把执行校验、结果校验、语义校验与证据检查拆开 |
| **默认上 Multi-Agent** | 状态、成本和故障链路变复杂，却没有明确收益 | 先完成单 Agent 闭环；仅在并行、分工或隔离确有需要时拆分 |
| **模型直连全部数据与工具** | 权限过宽、凭据暴露、工具选择不可控 | 通过受治理工具层连接，采用最小权限、只读默认和 Sandbox |
| **只测演示样例** | Happy path 顺畅，遇到脏 Schema、歧义或缺失数据就失效 | 建立真实任务回归集、失败分类与 Candidate-vs-Baseline 评测 |
| **永久记忆但没有治理** | 旧口径与错误经验被持续复用 | 为记忆标注来源、版本、Owner 与失效策略 |
| **直接开放写操作** | 分析错误被放大为下游动作 | 写操作单独授权，并增加审批、幂等、审计与回滚 |

## 收录边界

这里的 **Data Agent** 指能在受治理的数据环境中，自主完成部分或全部数据发现、语义理解、查询/代码生成、执行、验证、分析、可视化、报告或后续行动的智能体系统。它不等同于只有一次 Text-to-SQL 调用的聊天框。

- 优先可核验的一手架构、实现和评测资料。目录以 2026 年材料为主，指定会议的专题回查可补录较早届次，并保留发表日期。
- 厂商内部数字只按“发布方自述”记录，不做跨系统排名；无项目级许可证的仓库只称“公开源码”。
- `🧪` 为研究或早期项目；`♻️` 为旧项目的 2026 重要更新；`📅` 为截止日仅有议程，不能视作已有回放；`🗄️` 为已归档实现。

完整规则见 [METHODOLOGY.md](METHODOLOGY.md)，结构化元数据见 [resources.json](resources.json)。

## 2026 十个起点

1. **2026-01-29 · [Inside OpenAI’s in-house data agent](https://openai.com/index/inside-our-in-house-data-agent/)** — 表使用、人工标注、Codex 代码富化、组织知识、记忆和运行时上下文六层 grounding；同时公开了 SQL/结果联合评测思路。
2. **2026-06-03 · [How Anthropic enables self-service data analytics with Claude](https://claude.com/resources/articles/how-anthropic-enables-self-service-data-analytics-with-claude)** — 把可信数据基础、source of truth、Skills、验证与同代码评审流程连接起来。
3. **2026-05-19 · [Data Agent Kit brings data skills and tools to your IDE or CLI](https://cloud.google.com/blog/products/data-analytics/data-agent-kit-brings-data-skills-and-tools-to-your-ide-or-cli/)** — “通用 Coding Agent + Data Skills + MCP tools”路线的代表。
4. **2026-05-08 · [Pushing the Frontier for Data Agents with Genie](https://www.databricks.com/blog/pushing-frontier-data-agents-genie)** — 专项知识搜索、并行思考、多模型和自纠错/验证的组合设计。
5. **2026-03-19 · [The Agent Context Layer for Trustworthy Data Agents](https://www.snowflake.com/en/blog/agent-context-layer-trustworthy-data-agents/)** — 从语义、规则、权限和验证解释可信 Data Agent 的上下文层。
6. **2026-04-16–18 · [Shopee：从 AI 取数到智能分析](https://qcon.infoq.cn/2026/beijing/presentation/7006)** — 从单链 RAG 到渐进披露 Multi-Agent、File-as-Context、Sandbox、Skills 与评测运营闭环。
7. **2026-02-04 · [Data Agents: Levels, State of the Art, and Open Problems](https://arxiv.org/abs/2602.04261)** — 从 L0 到 L5 的自治分级，是建立共同语言的最佳入口之一。
8. **2026-03-21 · [Can AI Agents Answer Your Data Questions?](https://arxiv.org/abs/2603.20576)** — 面向真实企业异构数据库任务的 DAB benchmark；建议同时查看最新版论文与榜单。
9. **2026-08-04 · [DataSpace](https://arxiv.org/abs/2608.03451)** — 410 个跨语言任务、六种模态与确定性表格评测，也是 KDD Cup 2026 Data Agent Track 的官方 benchmark。
10. **2026-09-15 · [EvoOntology](https://github.com/ruc-datalab/EvoOntology)** — 通过 MCP 暴露可版本化、可自演进的 Ontology Layer，直接回应语义层维护成本问题。

## 国际资料导航

从一个具体工程问题进入，再顺着实现、教程和评测阅读。下表是资料入口，不是厂商排名；完整项目路线见 [PROJECT_GUIDE.md](PROJECT_GUIDE.md)。

| 你想研究什么 | 建议入口 | 可复用的内容 |
|---|---|---|
| 数据工程 Agent 如何自行校验 | [dbt Wizard harness](https://docs.getdbt.com/blog/wizard-agent-harness) · [dbt Skills](https://docs.getdbt.com/blog/dbt-agent-skills) | DAG 上下文、编译反馈、限定验证范围、数据差异评审 |
| 分析 Agent 的工具如何设计 | [Cube Harness](https://cube.dev/blog/building-an-agentic-analytics-harness) · [Preset 生产化](https://preset.io/blog/preset-chatbot-technical-deep-dive/) | 结构化错误、结果分页、持久状态、异步与流式接入 |
| 上下文如何持续修正 | [Hex Context Suggestions](https://hex.tech/blog/introducing-context-suggestions/) · [MotherDuck Guides](https://motherduck.com/blog/context-belongs-in-the-warehouse/) | 会话复盘、人工审核、仓内上下文和版本管理 |
| BI 与多租户工具如何接入 | [Superset MCP](https://preset.io/blog/superset-mcp-service-deep-dive/) · [Preset 企业化](https://preset.io/blog/preset-mcp-open-source-to-enterprise/) | 预览与持久化分开、RBAC/RLS、工作区隔离 |
| 如何评测上下文和 Skills 的实际收益 | [Xorq 配对实验](https://xorq.dev/blog/orientation-over-reasoning/) · [Preset Skills 评测](https://preset.io/blog/building-preset-agent-skills/) | 固定条件对照、轨迹规则检查、质量与额外 token 成本 |
| 如何构建真实的数据工作验收集 | [ADE-bench](https://www.getdbt.com/blog/ade-bench-dbt-data-benchmarking) · [Hex DataBench](https://hex.tech/blog/databench-agentic-analytics-benchmark/) | 工程修复与开放分析采用不同验收；后者任务集仍私有 |
| 云平台上的 Agent 怎样继承真实用户权限 | [AWS 身份传播](https://aws.amazon.com/blogs/security/identity-aware-ai-data-agents-with-aws-lake-formation-and-trusted-identity-propagation/) · [Genie MCP](https://docs.databricks.com/aws/en/agents/mcp-tools/genie-mcp) | 身份沿工具链传递、按数据目录授权、记录访问证据 |

日期中的“更新”表示该页或项目在 2026 年的重要变更，不表示首次发布。资料数量按独立条目统计，同一项目的文章、实现与教程可能分别计数。

## 工程实践与公开分享

### 上下文、语义与可信分析

- **2026-01-22 · AWS · [Accelerate context-aware data analysis and ML workflows with Amazon SageMaker Data Agent](https://aws.amazon.com/blogs/big-data/accelerate-context-aware-data-analysis-and-ml-workflows-with-amazon-sagemaker-data-agent/)** — Glue/DataZone 目录、Notebook 状态、分析计划、Serverless 执行和 IAM 治理的端到端示例。
- **2026-01-28 · Hex · [Introducing Context Studio](https://hex.tech/blog/introducing-context-studio/)** — 统一管理数据资产认证、确定性指标模型和业务指南；从真实对话诊断错误，预览上下文修改，再版本化发布。
- **2026-01-29 · OpenAI · [Inside OpenAI’s in-house data agent](https://openai.com/index/inside-our-in-house-data-agent/)** — 六层上下文、按需 RAG、工具循环、可复用 workflow 与持续评测。
- **2026-03-06 · Pinterest Engineering · [Unified Context-Intent Embeddings for Scalable Text-to-SQL](https://medium.com/pinterest-engineering/unified-context-intent-embeddings-for-scalable-text-to-sql-793635e60aac)** — 用历史分析 SQL 的 context-intent embedding、结构/统计模式和治理信号先定位可信资产，再生成 SQL。
- **2026-03-19 · Snowflake · [The Agent Context Layer for Trustworthy Data Agents](https://www.snowflake.com/en/blog/agent-context-layer-trustworthy-data-agents/)** — 以业务定义、规则、时效与权限构建 Agent Context Layer。
- **2026-03-30 · Analytics at Meta · [Inside Meta’s Home Grown AI Analytics Agent](https://medium.com/@AnalyticsAtMeta/inside-metas-home-grown-ai-analytics-agent-4ea6779acfb3)** — 个人历史、域摘要、共享离线记忆与 Cookbook → Recipe → Ingredient 分层知识。
- **2026-04-23 · Hex · [Introducing Context Suggestions](https://hex.tech/blog/introducing-context-suggestions/)** — Review Agent 复盘代码、工具调用和分析输出，将澄清、歧义与缺失定义聚类成问题，并提出上下文变更供团队审核。
- **2026-04-30 · DataHub · [Introducing the DataHub Analytics Agent](https://datahub.com/blog/datahub-analytics-agent/)** — Context Graph 读写，联合 schema、glossary、lineage、owner、quality 与 freshness，并通过 MCP/Agent Context Kit 暴露。
- **2026-06-03 · Anthropic · [How Anthropic enables self-service data analytics with Claude](https://claude.com/resources/articles/how-anthropic-enables-self-service-data-analytics-with-claude)** — Skills 与 dbt/model 同 PR 更新，并用内部 eval 验证变更。
- **2026-06-30 · Snowflake · [Introducing Cortex Sense](https://www.snowflake.com/en/blog/enterprise-ai-agents-grounded-context/)** — 从查询历史、转换和 BI 指标提取上下文，并按权威性、流行度与新鲜度排序。
- **2026-07-10 · Cube · [The Context Layer Needs a Semantic Layer](https://cube.dev/blog/the-context-layer-needs-a-semantic-layer)** — 区分可执行语义、描述性业务知识与历史记忆，说明指标和权限如何在查询编译时落实；属于厂商架构观点。
- **2026-07-27 · LangChain · [How we built LangChain’s agent-first data stack](https://www.langchain.com/blog/agent-data-stack)** — dbt 模型、语义层和 Git 同步指南组成多层 context，并说明组织落地方式。
- **2026-07-29 · MotherDuck · [Context belongs in the warehouse](https://motherduck.com/blog/context-belongs-in-the-warehouse/)** — 将指标定义、关联规则和业务陷阱存为仓内 Markdown Guides，以 SQL 管理与版本化；Agent 经 MCP 按需读取，组织和个人上下文分层分发。
- **2026-08-17 · Snowflake · [Building an Internal Context Layer for AI Agents](https://www.snowflake.com/en/blog/snowflake-internal-context-layer-for-ai-agents/)** — 产品数据科学团队如何用内部语义层回答跨团队产品问题。
- **2026-09-16 · dbt Labs · [dbt_context_engineering: modeling the context your AI agents read](https://docs.getdbt.com/blog/dbt-context-engineering)** — 将工单、通话和合同等非结构化材料建模为 Agent 可检索、可引用的上下文，沿用版本、测试与血缘管理。
- **2026-09-29 · Datus · [The Semantic Layer in the Agent Loop](https://datus.ai/blog/semantic-layer-in-the-agent-loop/)** — 把语义层放进推理循环，作为 grain、fan-out、歧义与指标定义的确定性检查器。
- **2026-10-28 · Datus · [Introducing DOSI: Executable Business Context for AI Agents](https://datus.ai/blog/datus-dosi-executable-business-context/)** — 将经审核的 Ossie 模型编译为 SQL，暴露指标、血缘与稳定错误契约，并检查关联歧义和 fan-out；业务口径与源数据仍需验证。
- **2026-10-29 · Cube · [Building the Data Model Factory](https://cube.dev/blog/data-modeling-is-becoming-system-design)** — 从模式、查询日志与对话发现上下文缺口，生成语义模型变更 PR，由人定义验收并独立审查；是实践方案，不是公开对照评测。
- **2026-11-03 · Snowflake Engineering · [Meaning Before Metrics: How We Built a Governed Business Ontology for AI Agents](https://www.snowflake.com/en/blog/engineering/business-ontology-context/)** — 业务域区分同名概念，定义修改经 steward 批准后才替换生效版本；Ontology 解释含义，Semantic Views 执行计算。**当前 private preview、public preview soon；示例不可直接执行，子域权限不自动继承。**
- **2026-11-04 · OceanBase · [Ontology-Driven Enterprise Data Agents: From Retrieving Numbers to Explaining Why](https://en.oceanbase.com/blog/ontology-driven-enterprise-data-agents)** — DataPilot 以对象、关系、属性与指标定义逐步装配上下文；从场景草稿出发，用真实业务问题和明细验证。**物理关联不等于业务关系，变化贡献不等于因果。**

### 编排、执行与数据工程

- **2026-02-03 · Snowflake · [Take Ideas to Production Faster with an Agentic AI Developer Platform](https://www.snowflake.com/en/blog/agentic-ai-developer-platform/)** — 用 catalog、lineage、RBAC、Skills 与受治理执行覆盖工程、分析和 ML。
- **2026-02-05 · dbt Labs · [Make your AI better at data work with dbt's agent skills](https://docs.getdbt.com/blog/dbt-agent-skills)** — 把建模、测试、语义层和迁移流程封装为按任务加载的 Skills；附接入与端到端工作流示例。
- **2026-03-12 更新 · Snowflake Developers · [Build a Cortex Agent from Scratch with Snowflake](https://www.snowflake.com/en/developers/guides/build-a-cortex-agent-from-scratch-with-snowflake/)** — 从样例数据、语义视图和 Cortex Search 建到双工具 Agent，再用 SQL/Python 测试，复现指标与产品文档的统一问答。
- **2026-03-27 · ClickHouse · [How we’re building a data platform for a new user: agents](https://clickhouse.com/blog/building-a-data-platform-for-agents)** — 以 LibreChat、ClickHouse＋MCP 和 Langfuse 构成交互、数据及观测三层架构，讨论探索型查询、上下文发现和任务级权限。 **文中含路线图，需区分已发布与计划能力。**
- **2026-04-11 · Google Cloud · [Building Event-Driven Data Agents with BigQuery, Pub/Sub, and ADK](https://cloud.google.com/blog/topics/developers-practitioners/building-event-driven-data-agents-with-bigquery-pubsub-and-adk)** — Detection → Routing → Resolution → Observability 的事件驱动闭环，并保留人工升级。
- **2026-04-17 · Databricks · [Introducing Genie Agent Mode](https://www.databricks.com/blog/introducing-genie-agent-mode)** — 从问答模式扩展到多步探索、假设验证和结构化解释。
- **2026-04-21 · Snowflake · [Cortex Code Expands: One Governed Agent for Your Entire Data Stack](https://www.snowflake.com/en/blog/cortex-code-governed-agent-data-stack/)** — Skills、SDK、MCP、ACP、Sandbox 与 Plan Mode 的平台化组合。
- **2026-04-30 · AWS · [Agentic analytics with SageMaker, Athena, and Amazon Quick](https://aws.amazon.com/blogs/machine-learning/unleashing-agentic-ai-analytics-on-amazon-sagemaker-with-amazon-athena-and-amazon-quick/)** — 把结构化查询、非结构化知识库与受治理的自助分析组合起来。
- **2026-05-05 · Preset · [Shipping Preset Chatbot: From AI Prototype to Production](https://preset.io/blog/preset-chatbot-technical-deep-dive/)** — MCP 统一多端能力，LangGraph 持久化对话；详述异步 Agent 接入同步 Web 框架、独立连接池、SSE 桥接和工具错误处理。
- **2026-05-08 · Databricks · [Pushing the Frontier for Data Agents with Genie](https://www.databricks.com/blog/pushing-frontier-data-agents-genie)** — 结构化与非结构化数据的并行发现、自纠错和验证。
- **2026-05-19 · Google Cloud · [Data Agent Kit brings data skills and tools to your IDE or CLI](https://cloud.google.com/blog/products/data-analytics/data-agent-kit-brings-data-skills-and-tools-to-your-ide-or-cli/)** — 预置 Skills + MCP tools，把 BigQuery、AlloyDB、GCS 等带进常用 Agent。
- **2026-06-02 · Cube · [Introducing Cube Agent Skills](https://cube.dev/blog/introducing-cube-agent-skills)** — 把周报、流失分析和模型变更流程存为模型项目中的 Markdown Skills，经分支、评审与部署复用。
- **2026-06-09 · ClickHouse · [ClickHouse Agents: Claude-powered agentic analytics, now in public beta](https://clickhouse.com/blog/clickhouse-agents-beta)** — 将原生查询、MCP、沙箱代码执行、Skills、记忆、子 Agent 与分析产物整合到 Cloud RBAC 下的 LibreChat 托管运行时。 **公开 Beta。**
- **2026-06-15 · Google Cloud · [What’s new in data agents](https://cloud.google.com/blog/products/data-analytics/new-data-agents-across-the-agentic-data-cloud/)** — 分析、数据科学、数据工程和数据库可观测 Agent 的产品矩阵。
- **2026-07-23 · Databricks · [Why a Frontier Data Agent Outperforms General Coding Agents](https://www.databricks.com/blog/why-frontier-data-agent-outperforms-general-coding-agents-quality-and-cost)** — 用真实内部任务讨论专项检索、持久记忆和企业上下文的价值；对比结果属于厂商内部评测。
- **2026-09-03 · Cube · [Building an Agentic Analytics Harness](https://cube.dev/blog/building-an-agentic-analytics-harness)** — 从 Semantic SQL、可恢复工具错误、结果截断提示、持久产物和权限过滤检索拆解分析 Agent 的运行机制。
- **2026-09-08 · Google Cloud · [Agentic analytics with the Data Agent Kit](https://cloud.google.com/blog/products/data-analytics/agentic-analytics-with-the-data-agent-kit)** — BigQuery、Cloud SQL 与 GCS 多源根因分析教程，包含权限确认和执行轨迹。
- **2026-09-10 · OpenAI · [Now everyone can put data to work](https://openai.com/index/put-data-to-work/)** — Data agent 从分析延伸到交互式仪表盘与经批准的后续行动；适合观察产品化边界。
- **2026-09-24 · DevConf.US · [Building In-House Data Agents on RHOAI](https://pretalx.devconf.info/devconf-us-2026/talk/P9W73V/)** — OpenShift AI、Spark、Kubeflow Operator、Context Layer 与 MCP tools 的管道诊断/修复案例。
- **2026-09-30 · Google Cloud · [Data Agent Kit is now GA](https://cloud.google.com/blog/topics/developers-practitioners/data-agent-kit-is-now-ga-bring-google-data-cloud-to-any-coding-agent)** — 免费 MCP tools + Agent Skills 的 GA 发布和兼容 Agent 说明。
- **2026-10-09 更新 · Snowflake Developers · [Getting Started with the Cortex Agent SDK](https://www.snowflake.com/en/developers/guides/getting-started-with-cortex-agent-sdk/)** — 五个递进示例覆盖流式结果、多轮会话、后台运行与代码沙箱，最终组成检查流水线、数据质量并按需诊断事故的运维 Agent。
- **2026-10-14 · dbt Labs · [Inside the dbt Wizard harness: building an agent that thinks in DAGs](https://docs.getdbt.com/blog/wizard-agent-harness)** — 拆解 DAG 上下文、编译反馈、专用验证 Agent、批准范围内构建与 deferral；将数据差异交给人工评审。
- **2026-10-16 · Google Cloud · [Cross-cloud agentic analytics reference architecture](https://docs.cloud.google.com/architecture/agentic-ai-cross-cloud-analytics)** — 面向多云数据湖、仓库和非结构化数据的高层参考架构。
- **2026-10-23 · Keyhole Software · [White Paper – Agentic Harness Architecture in 2026: Components, Vendors, and a Reference Design for Data Engineering](https://keyholesoftware.com/agentic-harness/)** — 将只读发现、计划审批、确定性测试、PR/CI 晋级与目录登记组成数据工程交付门禁。**端到端示例是复合参考场景，不是单个客户实测。**
- **2026-10-23 · KX · [Natural Language to qSQL with the MCP qSQL Suggester](https://kx.com/blog/natural-language-to-qsql-mcp-suggester/)** — 专用模型 + MCP/Skills，结合候选一致性、解析/qlint/执行检查与按需参考结果对比；**一致性不证明语义正确，自托管仍需 q/kdb+ 许可。**
- **2026-10-27 · Hex · [Introducing Hex 4.0](https://hex.tech/blog/introducing-hex-4-0/)** — 显式依赖 DAG、数字血缘、独立步骤并行和受影响依赖局部重跑。**发布时为 private beta；性能示例来自内部应用。**
- **2026-10-29 · MotherDuck · [Introducing Dive Apps: Superpowers for AI Builders](https://motherduck.com/blog/dive-apps-superpowers-for-ai-builders/)** — MCP 构建数据应用，交互触发 serverless Python Flights、Agent harness 与写回；写操作仍需设计授权、审批和回滚。
- **2026-11-03 · Snowflake · [Snowflake CoCo: Agentic Development on Data Without Limits](https://www.snowflake.com/en/blog/snowflake-coco-cloud-agents-automations/)** — 沙箱长任务、Git/PR 交付、Profiles 与自动化；定时、事件或 webhook 任务以创建者身份运行，每次留下审计。**MCP Gateway Tools、Memory 和动态模型路由为 public preview，不能整组统称 GA。**

### 身份、权限与接入治理

- **2026-03-31 · Preset · [Preset MCP: From Open Source to Enterprise](https://preset.io/blog/preset-mcp-open-source-to-enterprise/)** — 通过外围中间件为 MCP 服务加入工作区隔离、逐请求数据库绑定、OAuth、弹性部署及可观测性，同时复用原有权限检查。
- **2026-03-31 · Preset / Apache Superset · [Apache Superset MCP Service: A Technical Deep Dive](https://preset.io/blog/superset-mcp-service-deep-dive/)** — MCP 直接复用 Superset Python 库与 DAO；图表修改默认预览，持久化显式执行；沿用 RBAC/RLS 并限制响应 token。
- **2026-10-06 · AWS Security Blog · [Identity-aware AI data agents with AWS Lake Formation and Trusted Identity Propagation](https://aws.amazon.com/blogs/security/identity-aware-ai-data-agents-with-aws-lake-formation-and-trusted-identity-propagation/)** — 贯穿 AgentCore、MCP Gateway、Lambda 和 Athena 传递真实用户身份，由 Lake Formation 授权并用 CloudTrail 核验。
- **2026-11-03 · Snowflake · [Build Trust in AI Agents with Governed Business Context and AI Security](https://www.snowflake.com/en/blog/ai-agents-governance-ai-security-cost-control/)** — Gateway 集中策略，MCP 工具按最终用户身份在执行前检查权限，配合运行观测与费用治理。**Gateway/Tools 为 public preview，Cortex Sandboxes 为 private preview；预算目标和告警不等于所有任务的强制停止。**

### 评测、质量与可观测性

- **2026-02-17 · Amplitude · [Can agents take on enterprise analytics? A task-based evaluation](https://amplitude.com/blog/ai-analytics-agents-task-based-evaluation)** — 用描述、诊断、预测、处方四类任务与透明度/证据 rubric 取代单一 Text-to-SQL 分数。
- **2026-04-22 · Xorq · [Orientation Over Reasoning](https://xorq.dev/blog/orientation-over-reasoning/)** — 固定模型、执行预算与评分器，在 450 个 DABStep 问题上比较原始文件与 33 个命名语义表达式目录，公开环境、日志及评分流程。 **作者明确提示公开题污染，配对成绩不作排行榜依据。**
- **2026-04-30 · Dot · [From 10% to 90% on Adyen’s DABstep: configuring a data warehouse agent](https://www.getdot.ai/blog/from-10-to-90-percent-on-adyens-dabstep)** — 将业务约定与重复分析路径沉淀为配置，再让 Agent 读取失败、提出修改并重新测量；用版本化实验记录保留成功和回退路径。 **仅覆盖 30 个任务、14 个配置版本；标题中的 90% 不是全量基准得分。**
- **2026-05-22 · Hex · [How we built a lab to evaluate data agents](https://hex.tech/blog/evaluate-data-agents/)** — candidate-vs-baseline、确定性/LLM/混合评分和带脏 schema 的合成公司数据。
- **2026-06-11 · Preset · [Preset Agent Skills: Giving Your AI Agent Real Preset Expertise](https://preset.io/blog/building-preset-agent-skills/)** — 以 31 个真实 BI 操作任务成对比较有无 Skills，重复运行并确定性检查工具选择、执行顺序、审批节点与秘密保护。 **结果限于作者任务集，并增加上下文成本。**
- **2026-08-04 · Hex · [Introducing Evals](https://hex.tech/blog/evals/)** — 版本化 YAML eval suite、Context Preview、定时漂移检测和模型/成本 sweep。
- **2026-08-13 · Hex · [Introducing DataBench](https://hex.tech/blog/databench-agentic-analytics-benchmark/)** — 在混乱的合成企业数据仓库中设置 100 个问答与开放分析任务，覆盖指标歧义、缺失证据和拒绝作答。 **任务集保持私有，适合研究评测方法。**
- **2026-09-01 · ClickHouse · [The Agentic Analytics Benchmark](https://clickhouse.com/blog/agentic-analytics-benchmark-data-agent-mnist)** — 201 个生产问题、29 个模型，以通过率、成本、时延和轮次预算联合评测；公开方法和限制。
- **2026-09-17 更新 · Databricks Documentation · [Test and monitor a Genie Agent](https://docs.databricks.com/aws/en/genie-agents/monitor)** — 串联线上反馈、人工纠错与离线基准；区分 Chat 的 SQL 结果比较和 Agent 的 LLM 评判，适合设计持续维护的验收集。
- **2026-10-14 更新 · dbt Labs · [Introducing ADE-bench: measuring how AI agents perform data work](https://www.getdbt.com/blog/ade-bench-dbt-data-benchmarking)** — 以真实 dbt 项目、DuckDB 数据与 Docker 环境测试模糊修复任务，并联合观察测试通过率、成本和运行时。 **结果属于发布方特定配置。**
- **2026-10-27 · Data–Marc · [Can You Trust Your Fabric Data Agent? Programmatically Testing Accuracy and Determinism](https://data-marc.com/2026/10/27/can-you-trust-your-fabric-data-agent-programmatically-testing-accuracy-and-determinism/)** — 保存参考查询，每次从当前数据计算期望值，再运行 SDK 评测并留存步骤。参考查询的身份、权限与数据快照必须和被测 Agent 对齐。
- **2026-10-27 · ClickHouse · [The Agentic Analytics Benchmark: ranking tables and labeling failures with Jev](https://clickhouse.com/blog/agentic-analytics-benchmark-jev)** — 表排序、类型化失败归因与确定性事实检查；**检索组件表现较好，但跨 20 个模型未出现显著端到端准确率提升**，保留负结果与开发/保留集边界。
- **2026-10-29 · Michael John Peña · [Fabric Data Agent Accuracy Is a Distribution, Not a Number](https://michaeljohnpena.com/blog/2026-10-29-fabric-data-agent-determinism-real-nem-data/)** — 对 24 问题、三种表述做多次新会话评测，比较数值判定、SDK judge 与 pass^k。仅覆盖指定电力数据、Standard runtime 和预览 SDK，不代表所有 Fabric Agent。

### 演讲与视频

- **2026-05-21 · Preset · [Anatomy of our Internal Data Agent](https://preset.io/events/how-we-built-our-agents/)** — 公开 Live Talk，覆盖内部数据专家、工具、语义层和数据团队工作方式。
- **2026-05-26 · Open Data Circle · [Data Agents Need an Agent-facing Data Plane](https://speakerdeck.com/opendatacircle/data-agents-need-an-agent-facing-data-plane)** — freshness、semantics、multimodality、governance、actionability、observability 六维框架与演进图。
- **2026-10-28 · Atlan Context Conference · [The Post-AI Data Stack: A blueprint for analytics agents](https://atlan.com/context-conference/post-ai-data-stack/)** — **36:55 公开视频与逐字稿**；指标、Ontology、Skills 上下文及客户落地讨论，覆盖认证指标优先、标注推断、版本治理与评测回流。准确率陈述属于发布方内部经验。

## 中文与国内实践

### 已公开材料

- **2026-11-04 · 中国互联网协会 · [人工智能数据智能体 总体要求（征求意见稿）](https://www.isc.org.cn//profile//2026/11/04/ba0151d7-1449-443f-a906-728138495601.pdf)** — 数据任务闭环、性能与恢复、溯源、安全、人工干预及协同要求，可用于整理验收清单。**这是团体标准征求意见稿，不是已生效标准，也不是 8 月研究报告**；[官方通知](https://www.isc.org.cn/article/30968611055464448.html)要求“12月3日前”反馈。
- **2026-08-17 · 中国互联网协会人工智能工作委员会 × 中国信通院 · [《数据智能体研究报告（2026）》征求意见稿](https://www.isc.org.cn/article/30075177847877632.html)** — 55 页中文分类框架，覆盖定义、与 BI/RPA/NL2SQL/LLM 的差异、参考架构、关键技术、生态、应用和安全合规；注意它是征求意见稿，不是最终版。
- **2026-04-17 / 2026-07-14 · Shopee @ QCon 北京 · [议题页](https://qcon.infoq.cn/2026/beijing/presentation/7006) / [全文实录](https://www.infoq.cn/article/LfO7mzdhxMWTtICFuTNb)** — 渐进披露 Multi-Agent、画像/记忆、语义模型、File-as-Context、Sandbox、Skills 和自动评测；目前未核到官方完整视频。
- **2026-04-16–18 · 网易 @ QCon 北京 · [从 Copilot 到 DataAgent：企业级智能数据开发治理平台的技术演进和实践](https://qcon.infoq.cn/2026/beijing/presentation/7030)** — EasyData 从 Copilot、Agent 到 CLI 化，并连接任务诊断与智能分析。
- **2026-04-16–18 · 美团 @ QCon 北京 · [不止 ChatBI：懂归因、能洞察的美团 Data Agent 落地实践](https://qcon.infoq.cn/2026/beijing/presentation/6946)** — 全流程架构、业务知识图谱、记忆、动态语义层和机评体系。
- **2026-04-25 · 同程旅行 @ DACon 上海 · [DataAgent 在分析和营销场景的智能化建设探索](https://www.bagevent.com/event/9108668/p/569570)** — 从分析规划、归因到营销建议与流程的闭环；页面为大会摘要。
- **2026-07-03 · 腾讯云大数据 · [构建可信、可控、可演进的 Data Agent](https://developer.cloud.tencent.cn/article/2703714)** — 统一语义层、多 Agent、Skills、权限审计和持续学习六要素。
- **2026-08-21–22 · 数新智能 @ AICon 深圳 · [基于 DataCyber 的 Data Agent](https://aicon.infoq.cn/2026/shenzhen/presentation/7205)** — SRW 执行三角与 GPME 治理四件套，连接湖仓、元数据、语义层和 MCP 工具面。
- **2026-09-01 · 腾讯 DataBuddy · [数据语义驱动的企业 Agent Runtime 实践](https://developer.cloud.tencent.cn/article/2735067)** — Runtime、权限、沙箱、HITL、Trace、分层记忆与评测回流三条主线。
- **2026-09-09 · 云器科技 · [从 Tool Calling 到 Data Agent：企业数据智能体的生产化路径](https://www.yunqi.tech/resource/blogs/enterprise-data-agent-production)** — 语义层、长工作流、Sandbox、Trace 与评测闭环；效果数字属于厂商案例口径。
- **2026-09-10 · 腾讯云大数据 · [2026 腾讯云大数据年度精选技术实践指南](https://www.infoq.cn/minibook/W2lxNULd8rJGsXWjEgMX)** — 汇总 DataBuddy、WeData、Agent-Ready 数据平台与 ChatBI → 决策智能体实践。
- **2026-09-19 · 快手技术沙龙 · [Data Agent：数据生产与智能决策新范式](https://www.ithome.com/1/005/819.htm)** — 父子 Agent、Skills、知识/记忆、Trace 与评测准入；当前可得页面是媒体回顾，数字应视为“据快手分享”。
- **2026-10-27 · 云器科技 @ DACon 北京 · [从数据底座到 AI 知识底座，云器在 DACon 带来了什么？｜附演讲材料](https://www.yunqi.tech/resource/blogs/dacon-ai-lakehouse)** — 官方会后复盘，说明抽取、语义对齐、认证和运行反馈的知识生产链，以及 AI ETL、Semantic View、SingSight 的分工。**正文可读；完整 PPT 需扫码小程序，本轮未核验直接下载或录像。**
- **2026-10-29 · 云器科技 · [让 AI Agent 真正理解业务：云器 Semantic View 如何提供统一语义与可信数据上下文](https://www.yunqi.tech/resource/blogs/semantic-view-ai-agent)** — 从内省命令与 `semantic_view()` 先确认指标、粒度、关联再计算；对象授权不等于行列隔离，语义层也不会自动修复源数据质量。
- **2026-11-04 · 衡石科技 · [从问数到分析资产：衡石 Data Agent 的任务拆解、辅助创作与持续优化](https://www.hengshi.com/blog/hengshi-data-agent-tasks-analytics-assets.html)** — HQL 指标、查询、建模和看板创作组成交付链；恢复前分别读取和核对已有产物，减少重复创建。**销售分析是任务设计示例，工具与写入边界依具体版本和入口核验。**

### 会议议程与公开材料核验

<details>
<summary><strong>展开已举办、但具体录像或幻灯片尚未核验的场次</strong></summary>

QCon 上海 **2026-10-22–24** 与 DACon 北京 **10 月 23–24 日**均已举办。上次于 **2026-11-02** 复查时，下列记录仍仅确认官方大纲；本轮沿用该材料核验状态。大会结束或出现 PPT 汇总入口，不等于已核验该场次的可读录像、实录或幻灯片，因此继续标记为 `agenda`：

- [专题总页：Agentic 时代的数据系统重构](https://qcon.infoq.cn/2026/shanghai/track/1976)
- [DAS：当 Data 遇见 Agent——网易云音乐大数据 AI Infra 的共生之路](https://qcon.infoq.cn/2026/shanghai/presentation/7257) — 五层 AI Infra、安全纵深、数据虚拟化与语义知识库。
- [Data Agent - 快手大数据智能化探索之路](https://qcon.infoq.cn/2026/shanghai/presentation/7230) — 父子 Agent、动态上下文管理、知识飞轮与自动评测。
- [如何构建 AI Native 的数据语义层：从 Data Agent 实践到可执行的 Semantic Runtime](https://qcon.infoq.cn/2026/shanghai/presentation/7342) — 语义模型到 SQL 编译、grain/cardinality/fan-out 与 Ontology tools。
- [DIBP-小红书数据 Agent 的语义层建设实践](https://qcon.infoq.cn/2026/shanghai/presentation/7343) — 单 Agent → Harness → Multi-Agent 与 Context Layer。
- [从代码生成到可信交付：美团 AIDE 数据研发 Agent 实践](https://qcon.infoq.cn/2026/shanghai/presentation/7356) — 需求、开发测试、审批上线、高风险护栏与真实会话评测。
- [DACon 北京 2026 议程](https://www.bagevent.com/event/9196611) — 包含 360、高德、京东、理想汽车和 OntoOS 等 Data Agent/本体相关场次；保留议程入口，不把扫码领取材料视为已公开可读取的完整 PPT。

</details>

## 开源实现与公开源码

> “公开源码”不自动等于 OSI 开源。下列无许可证、混合许可证或 EAP 项目已显式标注；使用前请自行核对仓库当前 LICENSE。

### 选型快表

这张表只做入口导航，不是排行榜。完整说明和许可证提示仍以下方项目条目为准。

| 采用目标 | 可先看 | 值得关注 | 采用前检查 |
|---|---|---|---|
| 给现有 Coding Agent 增加数据能力 | Google Data Agent Kit Plugin | Skills 与 MCP tools 的组合 | 支持的数据源、客户端兼容性与权限范围 |
| 用元数据图谱支撑可信分析 | DataHub Analytics Agent | Context Graph 读写与知识反馈 | 元数据完整度、Warehouse 连接和写回边界 |
| 做 dbt / SQL 工程 Agent | Altimate Code | 确定性工具、编译与校验 | 项目兼容性、执行隔离和人工 Review 门禁 |
| 做企业多源分析 | DataFoundry | 统一语义、只读边界与审计回放 | 项目仍处早期，需验证连接器和运维能力 |
| 编排复杂分析计划 | DeepEye | Typed DAG、Validator、Optimizer、Executor | 研究实现与生产治理之间的补齐成本 |
| 建设可演进语义层 | EvoOntology | 版本化 Ontology 与 MCP 暴露 | 本体维护责任、变更审核和回滚机制 |
| Java / Spring 技术栈 | Spring AI Alibaba DataAgent | Graph 编排、SQL/Python 分析、MCP/RAG | 与现有权限、数据源和观测体系的集成 |
| 语义建模驱动问数 | WrenAI | 开放上下文层与语义模型 | 多许可证边界、部署模式和治理需求 |

### 2026 新项目 / 新公开实现

- **GoogleCloudPlatform/[data-agent-kit-plugin](https://github.com/GoogleCloudPlatform/data-agent-kit-plugin)** — 15+ Google Data Cloud 服务的 MCP tools + Agent Skills；面向 Codex、Claude Code 等插件客户端。Apache-2.0。
- **datahub-project/[analytics-agent](https://github.com/datahub-project/analytics-agent)** — DataHub Context Graph/MCP → SQL warehouse → LangGraph/LLM → Vega-Lite，并能把缺失术语和文档反馈给上下文图。Apache-2.0。
- **AltimateAI/[altimate-code](https://github.com/AltimateAI/altimate-code)** — dbt/SQL/数据工程 Agent harness；v0.12.9 增加 model-free tool CLI/MCP、结构化 dbt 血缘和经 Owner 审查的工作区规则，并修复分析角色的写工具拒绝边界。MIT。
- **datagallery-ai/[dataagent](https://github.com/datagallery-ai/dataagent)**（DataFoundry）— 28 类数据源、统一语义、只读边界、凭据隔离、字段脱敏与全链路回放。Apache-2.0；项目自标 early but usable。
- **aliyun/[data-agent-skill](https://github.com/aliyun/data-agent-skill)** — 阿里云 Data Agent 的 CLI 与 MCP 两套 Skills，支持数据库/文件分析、深度报告与会话复用；仓库当前未声明项目级许可证时应按公开源码处理。
- **aws-samples/[sample-data-agent-on-duckdb](https://github.com/aws-samples/sample-data-agent-on-duckdb)** — AgentCore 内进程 DuckDB，直接查询 S3 Parquet、S3 Tables、Glue Catalog 与 DuckLake。MIT-0。
- **microsoft/[fabric-data-agent-workshop](https://github.com/microsoft/fabric-data-agent-workshop)** — 语义模型准备、多源 Agent、LLM-as-Judge 校准与 MLflow 评测的动手 workshop。MIT。
- **HKUSTDial/[DeepEye](https://github.com/HKUSTDial/DeepEye)** — 自然语言计划编译为 typed DAG，再经 Validator → Optimizer → Executor；区分 AgentNode 与确定性 ToolNode，支持并行、Sandbox 和人工 steering。Apache-2.0。
- **openai/[openai-cookbook Data Analyst](https://github.com/openai/openai-cookbook/tree/main/examples/agents_api/apps/data_analyst)** — `search_tables`、`search_context`、`query_warehouse`、`save_memory` 四个聚焦工具；凭据不进模型，数据库连接只读并限制超时/行数。
- **ruc-datalab/[EvoOntology](https://github.com/ruc-datalab/EvoOntology)** — 面向异构表/文件/数据库的自演进 Ontology Layer，提供 MCP、Codex 和 Claude Code 插件。MIT。
- **HKUSTDial/[DataSpace](https://github.com/HKUSTDial/DataSpace)** — 异构工作区 benchmark、数据集、evaluator 和 baseline；KDD Cup 2026 官方 benchmark。MIT。
- **AgenticDataBench/[AgenticDataBench](https://github.com/AgenticDataBench/AgenticDataBench)** — 15 个领域、细粒度技能标签、生成器、testbed 和多 Agent harness。Apache-2.0。
- **HKUSTDial/[kddcup2026-data-agents-starter-kit](https://github.com/HKUSTDial/kddcup2026-data-agents-starter-kit)** — 最小 ReAct baseline 与竞赛输入/输出协议。**无项目级 LICENSE，按公开源码处理。**
- **Automattic/[agentic-analytics](https://github.com/Automattic/agentic-analytics)** — 面向 Parse.ly、GA 与第一方数据的 Coding Agent plugin，使用 DuckDB 本地缓存并生成报告。早期、**无 LICENSE**。

### ♻️ 2026 重要更新 / 持续活跃

- **spring-ai-alibaba/[DataAgent](https://github.com/spring-ai-alibaba/DataAgent)** — Spring AI Alibaba Graph 上的企业数据分析 Agent，覆盖 Text-to-SQL、Python 深度分析、报告、MCP 与 RAG。Apache-2.0。
- **getnao/[nao](https://github.com/getnao/nao)** — context-as-code、评测、自托管 UI 与 MCP；11 月 26 日 v0.4.8 增加聊天创建个人 Skill、查询 SQL 回传和看板实际查询，v0.4.9 提供后续修复。**根 Apache-2.0 + Enterprise 文件商业条款，仍属混合许可。**
- **JetBrains/[databao-agent](https://github.com/JetBrains/databao-agent)** — Context engine/语义层驱动的本地 Python Data Agent，连接 SQL、dbt 与 Vega-Lite。**EAP，不建议生产使用。**
- **Canner/[WrenAI](https://github.com/Canner/WrenAI)** — 开放上下文层/语义模型驱动问数；wren 0.17 新增 Ossie/OpenMetadata 互操作，10 月 30 日 0.17.1 修复兼容性。**版本与多许可证均按组件核对。**
- **eosphoros-ai/[DB-GPT](https://github.com/eosphoros-ai/DB-GPT)** — 通用 Agentic AI 数据助手/应用平台；2026-08 发布 v0.8.2。MIT。
- **ucbepic/[DataAgentBench](https://github.com/ucbepic/DataAgentBench)** — 企业异构 DB benchmark、验证器与持续榜单。**根目录无 LICENSE，按公开 benchmark 处理。**

### 更多项目与工程组件

按实现类型区分完整 Agent、工作区、工具服务、语义组件和评测环境。每项的机制、技术文档、2026 更新证据与使用边界见 [项目资料路线](PROJECT_GUIDE.md)。

| 项目 | 类型 | 核心机制 / 用途 | 许可证与状态 |
|---|---|---|---|
| [Datus Agent](https://github.com/Datus-ai/Datus-agent) | 完整 Agent | v0.4.6 通过项目配置或插件定义子 Agent，按任务选择提示词、工具、Skills 和 MCP。 | [Apache-2.0](https://github.com/Datus-ai/Datus-agent/blob/v0.4.6/LICENSE)；2026-11-27 release |
| [dbt MCP Server](https://github.com/dbt-labs/dbt-mcp) | 工具服务 | v2.10.1 调整 job/run 的 Owner 目标与共享列举策略；授权宿主需处理相应 listing 策略。 | [Apache-2.0](https://github.com/dbt-labs/dbt-mcp/blob/main/LICENSE)；2026-11-03 release |
| [dbt Agent Skills](https://github.com/dbt-labs/dbt-agent-skills) | 技能包 | 可安装的 dbt 流程知识：先检查真实数据、迭代建模、再测试验证；包含指标建模与技能 A/B 评估材料。 | [Apache-2.0](https://github.com/dbt-labs/dbt-agent-skills/blob/main/LICENSE)；2026 有重要更新 |
| [ADE-bench](https://github.com/dbt-labs/ade-bench) | 评测环境 | 用真实 dbt 项目、数据库、隔离容器与结果测试评测数据工作；可比较模型、MCP、技能包带来的效果与成本。 | [Apache-2.0](https://github.com/dbt-labs/ade-bench/blob/main/LICENSE)；2026 有重要更新 |
| [MCP Toolbox for Databases](https://github.com/googleapis/mcp-toolbox) | 工具服务 | v1.16.0 增加 MCP Skills / UI 资源并修复 protected 写入检查；bigquery-execute-sql 默认可写，官方建议用于有人监督的开发流程，不建议生产 Agent 直接使用。 | [Apache-2.0](https://github.com/googleapis/mcp-toolbox/blob/06ea49d9a487a72c22419b5a8d5c22c11f0d7485/LICENSE)；2026-11-05 UTC release |
| [Boring Semantic Layer (BSL)](https://github.com/boringdata/boring-semantic-layer) | 语义组件 | 基于 Ibis 的轻量语义层，将维度与指标封装为可查询模型；可作为 Agent 的指标工具底座，减少临时重写口径。 | [MIT](https://github.com/boringdata/boring-semantic-layer/blob/main/LICENSE)；2026 有重要更新 |
| [R&D-Agent](https://github.com/microsoft/RD-Agent) | 实验 Agent | 以研究 Agent 提出假设、开发 Agent 编码实验、执行反馈再迭代，覆盖数据科学与建模任务，适合观察实验闭环。 | [MIT](https://github.com/microsoft/RD-Agent/blob/main/LICENSE)；2026 有重要更新 |
| [Data Formulator](https://github.com/microsoft/data-formulator) | 分析工作区 | 把数据连接、加载 Agent、带记忆的 Data Thread、图表细化和报告分享串在可分支的可视工作区，适合交互式分析。 | [MIT](https://github.com/microsoft/data-formulator/blob/5477f0e236426dc8f74a498ec400414fba7fbc0f/LICENSE)；2026 有重要更新 |
| [Jupyter AI](https://github.com/jupyterlab/jupyter-ai) | Notebook 工作区 | 在 JupyterLab 内让 Agent 编辑、运行和调试 Notebook；以 ACP/MCP 接入工具，适合保留单元格与执行结果作为分析证据。 | [BSD-3-Clause](https://github.com/jupyterlab/jupyter-ai/blob/dc4d493031484480040a89e68ecea8d49f1665e2/LICENSE)；2026 有重要更新 |
| [dlt MCP Server](https://github.com/dlt-hub/dlt-mcp) | 工具服务 | 为 Agent 提供 dlt 管道、表结构、增量状态、schema diff 与 SELECT 查询工具，适合数据接入和管道诊断。 | [Apache-2.0](https://github.com/dlt-hub/dlt-mcp/blob/main/LICENSE)；2026 有重要更新 |
| [Vanna 2.0](https://github.com/vanna-ai/vanna) | 已归档框架 | 由应用提供身份和组信息，贯穿 Agent、SQL 工具与流式表格图表；兼容适配器不保证行级安全。2026-03-29 已归档，保留作架构研究案例。 | [MIT](https://github.com/vanna-ai/vanna/blob/365d0617c1a4567ffee1b19b40c27feb4206bfcf/LICENSE)；🗄️ 2026-03-29 已归档 |
| [SQLBot](https://github.com/dataease/SQLBot) | ChatBI 应用 / MCP 提供方 | 术语与 SQL 示例辅助问数，支持工作空间和嵌入式接入；v1.10.3 增加动态检索策略等。 | [FIT2CLOUD modified GPLv3](https://github.com/dataease/SQLBot/blob/main/LICENSE)，含附加条件；2026-10-29 release |

## 论文与评测

### 论文筛选与本仓实跑

SIGMOD 和 VLDB 最近一批的 **17 篇**支持按作者或 DOI 检索。网页版可叠加会议、届次、数据开放范围、运行条件和复现核验。旧论文仍可在全部论文中浏览。 [打开论文筛选](https://pyramiding.github.io/awesome-data-agents/?type=research&edition=2026#library) · [查看已实跑样例](https://pyramiding.github.io/awesome-data-agents/?type=research&verification=sample-run#library)

| 项目 | 本次运行覆盖 | 记录 |
|---|---|---|
| PrepBench | 本地评测器接受参考 CSV，空提交返回 `NOT_FOUND`。 | [环境、命令与实际输出](reproductions/prepbench.md) |
| AutoDDG | 在 CPU 上为 12 行 × 3 列的公开样例做画像，离线生成 384 字符的描述。 | [环境、命令与实际输出](reproductions/autoddg.md) |
| QuWARTS | 从两篇原文重复抽取，每次生成 3 条有出处的 SQLite 记录。两次都把同一人的卒日填成了生日。 | [环境、命令与实际输出](reproductions/quwarts.md) |

### 学术会议论文

#### SIGMOD VLDB 论文

补录 **17 篇**，含 SIGMOD 2026 8 篇、VLDB 2026 9 篇，其中 QuWARTS 为演示论文。数据准备可从 BAT、ELT-Bench 和 PrepBench 读起，语义查询可对照 ScaleDoc、SemBench 与 Abacus。 [网页版查看新增](https://pyramiding.github.io/awesome-data-agents/?latest=1&type=research#library)

| 会议与轨道 | 论文 | 工程阅读重点 | 代码、数据与复现说明 |
|---|---|---|---|
| SIGMOD 2026 · Research | [BAT](https://doi.org/10.1145/3802020) | 目标表只有定义时，生成多步 ETL，并通过执行反馈筛选候选流程。 | [作者代码与运行说明](https://github.com/ZJU-DAILY/BAT/blob/9dcda6498173f65400509a3d3383715e74a178e5/README.md#quickstart) · [实验数据归档](https://drive.google.com/file/d/1mkFwOzdKuDVA4Y9fdX08KgRpZVVkJZXk/view?usp=sharing) · [公开数据转换基准](https://github.com/asu-cactus/Data_Transformation_Benchmark) |
| SIGMOD 2026 · Research | [AutoDDG](https://doi.org/10.1145/3786626) · [作者开放稿](https://arxiv.org/abs/2502.01050) | 为目录 Agent 生成可搜索的表简介，核查描述是否有真实字段和样本支撑。 | [作者代码与 Quick Start notebook](https://github.com/VIDA-NYU/AutoDDG/blob/f286ac697bdb0a199eac1ce0778401f30341b4bb/examples/quick_start.ipynb) · [可运行的 CSV 样例](https://github.com/VIDA-NYU/AutoDDG/blob/f286ac697bdb0a199eac1ce0778401f30341b4bb/examples/clark_dataset.csv) · [已发布的 Python 包](https://pypi.org/project/autoddg/) |
| SIGMOD 2026 · Research | [MultiVis-Agent](https://doi.org/10.1145/3786670) · [作者开放稿](https://arxiv.org/abs/2601.18320) | 把跨模态绘图任务拆成协作步骤，用逻辑规则和独立指标检查图表。 | [作者代码与运行说明](https://github.com/Jinwei-Lu/MultiVis/blob/95611327982351eec84e1d1de43b0c531446906d/README.md#quick-start) · [MultiVis-Bench 数据](https://github.com/Jinwei-Lu/MultiVis/tree/95611327982351eec84e1d1de43b0c531446906d/MultiVis-Bench) · [Spider 数据](https://yale-lily.github.io/spider) |
| SIGMOD 2026 · Research | [ScaleDoc](https://doi.org/10.1145/3802106) · [作者开放稿](https://arxiv.org/abs/2509.12610) | 用可对照的成本与质量指标，评估语义过滤如何扩展到大规模文档。 | [作者代码与数据准备](https://github.com/Seurgul/ScaleDoc/blob/33d6e815a84f9ac295336d6ece97f66adab5fa51/README.md#data-preparation) · [GovReport 语料](https://gov-report-data.github.io/) · [BigPatent 语料](https://evasharma.github.io/bigpatent/) · [作者查询集](https://github.com/Seurgul/ScaleDoc/tree/33d6e815a84f9ac295336d6ece97f66adab5fa51/dataset) |
| SIGMOD 2026 · Research | [DeepEye-SQL](https://doi.org/10.1145/3802035) · [作者开放稿](https://arxiv.org/abs/2510.17586) | 把需求理解、生成和验证分开，定位候选查询在哪一步出错。 | [作者代码与各数据集运行说明](https://github.com/HKUSTDial/DeepEye-SQL/blob/252ab45a7adf9f88fb93d1ff27ca019d20f0449a/docs/README.md) · [BIRD 数据](https://bird-bench.github.io/) · [Spider 2.0 数据与后端说明](https://spider2-sql.github.io/) · [作者公开预测](https://github.com/HKUSTDial/DeepEye-SQL/tree/252ab45a7adf9f88fb93d1ff27ca019d20f0449a/results) |
| SIGMOD 2026 · Research | [DIVER](https://doi.org/10.1145/3786640) · [作者开放稿](https://arxiv.org/abs/2602.12064) | 让模型先通过查询确认库里的实际值，再生成依赖这些值的 SQL。 | [作者代码与运行说明](https://github.com/thatmee/DIVER/blob/0446ca9c5e0466eaa2ed75d36310ec31166228dc/README.md#to-run-diver) · [BIRD 数据](https://bird-bench.github.io/) |
| SIGMOD 2026 · Experiments & Analysis | [Comparison and Analysis of Value Linking](https://doi.org/10.1145/3802029) · [作者开放稿](https://zenodo.org/records/21221700) | 分开测值索引、检索和最终 SQL 执行，确认质量下降发生在哪一层。 | [作者代码与实验说明](https://github.com/athenarc/experimental-analysis-of-value-linking/blob/089b11d9944d6d0f7daef178baa30014bec856bf/README.md) · [公开扰动任务与基准样例](https://github.com/athenarc/experimental-analysis-of-value-linking/tree/089b11d9944d6d0f7daef178baa30014bec856bf/assets/all_benchmarks_human) · [公开数据库与预建索引](https://huggingface.co/datasets/ValueLinking/value_linking_assets) |
| SIGMOD 2026 · Research | [AgentTune](https://doi.org/10.1145/3769758) · [作者开放稿](https://renata.borovica-gajic.com/data/2026_sigmod.pdf) | 把数据库参数调优拆成负载分析、参数筛选、范围裁剪和评测。 | [作者代码与 Quick Start](https://github.com/intlyy/AgentTune/blob/9b68872434665ef552b98999b05a785cb5d7aa4c/README.md#quick-start) · [Sysbench 工作负载](https://github.com/akopytov/sysbench) · [Join Order Benchmark](https://github.com/winkyao/join-order-benchmark) |
| VLDB 2026 · Experiments, Analysis & Benchmarks | [ELT-Bench](https://www.vldb.org/pvldb/vol19/p84-jin.pdf) | 按阶段检查 Agent 是否能从真实来源取数、加载并产出正确的最终表。 | [论文原版代码与环境说明](https://github.com/uiuc-kang-lab/ELT-Bench/blob/f11d73620800a3baccde5a62731e648526b2998b/README.md#environment-setup) · [API 数据包](https://drive.google.com/file/d/1-Gv5g_Yg_YrR-NxH4s2tSEK3VhJQc2Q0/view) · [数据库数据包](https://drive.google.com/file/d/11vQqNEWXoPG6sjKytAn7TtFLDMiQa17I/view) · [评测真值包](https://drive.google.com/file/d/1qVAzU3kgn_G72QQ4b5zt3e1hwkQcSgDq/view) |
| VLDB 2026 · Experiments, Analysis & Benchmarks | [PrepBench](https://www.vldb.org/pvldb/vol19/p2866-wang.pdf) | 拆开测追问质量、转换结果和可读工作流，定位数据准备 Agent 的短板。 | [作者代码、基线与评测说明](https://github.com/TsinghuaDatabaseGroup/prepbench/blob/993a3139da932e144d588f7b775d092827fc89c8/README.md#quickstart) · [数据与工作区说明](https://github.com/TsinghuaDatabaseGroup/prepbench/blob/993a3139da932e144d588f7b775d092827fc89c8/docs/DATASET.md) |
| VLDB 2026 · Research | [DeepPrep](https://www.vldb.org/pvldb/vol19/p3371-fan.pdf) | 用可回退的树式规划组合数据清洗、连接和重塑，并用表结果反馈纠错。 | [作者代码与评测运行说明](https://github.com/ruc-datalab/DeepPrep/blob/b4e64b0b7997391bf91c0f614dccfbad03610ecf/README.md#-quick-start) · [Synth-Spider 与 Synth-Bird 数据包](https://huggingface.co/fmh1art/DeepPrep_Dataset/tree/main) |
| VLDB 2026 · Experiments, Analysis & Benchmarks | [SemBench](https://www.vldb.org/pvldb/vol19/p1754-trummer.pdf) | 用同一组多模态任务横向比较语义过滤、连接与聚合。 | [作者代码与可执行说明](https://github.com/SemBench/SemBench/blob/c4b2bcff3a5907148f504cfb6faea4c6d3f90e8f/README.md#-quick-start) · [公开场景数据包](https://drive.google.com/drive/folders/1pqf8DKFai16MR80Z7pcls5FgBbom-IJt?usp=sharing) · [作者基准站](https://sembench.github.io/SemBench/) |
| VLDB 2026 · Research | [Abacus](https://www.vldb.org/pvldb/vol19/p1060-russo.pdf) | 为同一语义算子流程选物理执行计划，比较质量、成本和延迟。 | [作者代码与逐实验复现说明](https://github.com/mitdbg/palimpzest/blob/807ed301c4d2457ef304647e6095184556bd1e83/abacus-research/README.md) · [MultiModalQA 数据](https://github.com/allenai/multimodalqa/tree/master) · [CUAD 法律文档基准](https://www.atticusprojectai.org/cuad) |
| VLDB 2026 · Demo | [QuWARTS](https://www.vldb.org/pvldb/vol19/p4530-mazumder.pdf) | 根据查询需求从文档抽取关系表，避免把全部内容都转成结构化数据。 | [作者代码与实验复现说明](https://github.com/aritra741/QuWARTS/blob/81ac94d50469e468b27fbace0adb230a3f3366cd/README.md#reproducing-paper-experiments) · [作者的 Player 数据](https://github.com/aritra741/QuWARTS/tree/81ac94d50469e468b27fbace0adb230a3f3366cd/source_data/Player) · [作者演示视频](https://users.cs.utah.edu/~afariha/quwarts.mp4) |
| VLDB 2026 · Research | [OpenSQL](https://www.vldb.org/pvldb/vol19/p1628-li.pdf) | 看中间监督如何连接子任务，再区分数据合成、训练和推理。 | [作者推理代码与运行说明](https://github.com/TsinghuaDatabaseGroup/OpenSQL/blob/64b04edf0501f9be9ff5b5702154ad07800f9a25/infer/README.md#quick-start) · [BIRD 数据](https://bird-bench.github.io/) · [Spider 数据](https://yale-lily.github.io/spider) |
| VLDB 2026 · Research | [NL2SQLBench](https://www.vldb.org/pvldb/vol19/p1001-hou.pdf) | 固定数据与评测，把单项组件变化对端到端成绩的影响量化。 | [作者代码与运行说明](https://github.com/HOU-SZ/NL2SQLBench/blob/989dca105e79651997ff90e73f53d0fc3d06d9f5/README.md#-run) · [BIRD 官方开发集](https://bird-bench.github.io/) |
| VLDB 2026 · Research | [LLM-AutoDP](https://www.vldb.org/pvldb/vol19/p794-cheng.pdf) | 用下游微调与评测反馈选数据处理策略，缓存可复用的中间结果。 | [作者代码与运行说明](https://github.com/secretflow/ACoLab/blob/f122d5913c090245ffb7bee86622f0e8e4845a46/Autodp-paper-code/README.md) · [Huatuo-26M-Lite 公开数据](https://huggingface.co/datasets/FreedomIntelligence/Huatuo26M-Lite) · [作者开放的实验设置](https://arxiv.org/html/2601.20375#S4.SS1) |

**复现条件** ELT-Bench 链接到论文原版代码和数据，完整任务涉及多个数据源与数据库服务。AutoDDG 提供可跑的 CSV 样例，ScaleDoc 需另行生成标注，OpenSQL 未核实到论文权重下载入口。

已收录项目补入两篇关联论文。DeepEye 的系统演示继续归在项目条目，标注纠错研究的工件对应后续 VLDB 扩展版。 [DeepEye 演示论文](https://doi.org/10.1145/3788853.3801612) · [标注纠错的 VLDB 扩展版](https://www.vldb.org/pvldb/vol19/p931-jin.pdf)

#### CIDR EDBT DASFAA 论文

补录 **11 篇**，含 CIDR 2026 4 篇、EDBT 2026 5 篇、DASFAA 2026 与 2025 各 1 篇。可从评测集标注、数据发现与整合、候选 SQL 验证三个环节读起。 [原批次快照](https://github.com/Pyramiding/awesome-data-agents/tree/8cb1865fb1d754edc8f3ac6d1abc6b306d4cb70b#cidr-edbt-dasfaa-论文)

| 会议与轨道 | 论文 | 工程阅读重点 | 代码、数据与复现说明 |
|---|---|---|---|
| CIDR 2026 · 会议论文 | [Text-to-SQL Benchmarks are Broken](https://vldb.org/cidrdb/papers/2026/p5-jin.pdf) | 用执行证据区分 SQL 生成错误、金标错误和问题歧义。 | [扩展版作者代码与运行说明](https://github.com/uiuc-kang-lab/text_to_sql_benchmarks/blob/fe766045c55b6875a43b30e9ac7683df5582f8cf/README.md) · [扩展版改标数据](https://github.com/uiuc-kang-lab/text_to_sql_benchmarks/tree/fe766045c55b6875a43b30e9ac7683df5582f8cf/data) · [公开 SQL 预测包](https://drive.google.com/file/d/1lhWvaI15UnAa7Mjs1dtKiBEfLRzJJpEz/view?usp=sharing) |
| CIDR 2026 · 会议论文 | [BenchPress](https://www.vldb.org/cidrdb/papers/2026/p16-wenz.pdf) | 搭建从已有查询采样到人工确认的评测集生产流程。 | [作者代码与启动说明](https://github.com/fabian-wenz/enterprise-txt2sql/blob/59c935389aee53ab37ca9d842312755046458358/README.md) · [FIBEN 样例数据](https://github.com/fabian-wenz/enterprise-txt2sql/tree/59c935389aee53ab37ca9d842312755046458358/data/fiben) · [随附查询样例](https://github.com/fabian-wenz/enterprise-txt2sql/tree/59c935389aee53ab37ca9d842312755046458358/website/data) |
| CIDR 2026 · 会议论文 | [The Pneuma Project](https://www.vldb.org/cidrdb/papers/2026/p31-balaka.pdf) | 把目标表结构当作数据发现和整合的约束，并核查每一步的证据。 | [作者实现与 Docker Compose](https://github.com/TheDataStation/pneuma-seeker/tree/c9cb2cd9120745c709dd1b7d8e16c94100214289) · [运行笔记本](https://github.com/TheDataStation/pneuma-seeker/blob/c9cb2cd9120745c709dd1b7d8e16c94100214289/quick_start.ipynb) · [KramaBench 数据](https://huggingface.co/datasets/eugenie-y/KramaBench) |
| CIDR 2026 · 会议论文 | [BridgeScope](https://www.cidrdb.org/cidr2026/papers/p4-weng.pdf) | 看数据库工具接口如何复用计划、检查权限和优化数据访问。 | [作者代码与运行说明](https://github.com/duoyw/bridgescope/blob/5846550dd2e8ee8cfe2789f017e0926f538828de/README.md#-run-the-code) · [数据库实验备份](https://github.com/duoyw/bridgescope/releases/download/db/backup_db.zip) · [测试脚本与基准目录](https://github.com/duoyw/bridgescope/tree/5846550dd2e8ee8cfe2789f017e0926f538828de/benchmark) |
| EDBT 2026 · Short Paper | [Reliable End-to-End Text-to-SQL Generation](https://www.openproceedings.org/2026/conf/edbt/paper-177.pdf) | 将候选 SQL 按结果分组，用执行熵估计查询可靠性。 | [作者代码与运行笔记本](https://github.com/kckevinchen/RTS-SQL/blob/7ac4146872dd242497b68cd7756f9b12985f608a/run.ipynb) · [BIRD 开发集](https://huggingface.co/datasets/birdsql/bird_sql_dev_20251106) · [Spider 数据](https://yale-lily.github.io/spider) |
| EDBT 2026 · Research | [Diverse Unionable Tuple Search](https://www.openproceedings.org/2026/conf/edbt/paper-50.pdf) | 从数据湖召回可纵向合并的元组，优先保留能补充新信息的行。 | [作者代码与复现实验](https://github.com/northeastern-datalab/dust/blob/6bab789a9e61518d45bdd10d8ee1886e240e7ee8/README.md#reproducibility) · [SANTOS 数据](https://zenodo.org/records/7758091) · [UGEN-V1 数据入口](https://github.com/northeastern-datalab/gen/tree/bbac21bb307221039450d9af56727ed3bd8b6b34) |
| EDBT 2026 · Short Paper | [Fuzzy Integration of Data Lake Tables](https://www.openproceedings.org/2026/conf/edbt/paper-48.pdf) | 让多表整合保留缩写、别名和近似值对应的记录。 | [作者代码与复现实验](https://github.com/northeastern-datalab/fuzzy_fd/blob/8f60a0cb31046df17b519b9c092f3942e858e82c/README.md#reproducibility) · [Auto-Join 公开基准](https://github.com/Yeye-He/Auto-Join) · [下游实体匹配笔记本](https://github.com/northeastern-datalab/fuzzy_fd/blob/8f60a0cb31046df17b519b9c092f3942e858e82c/entity_matching/entity_matching.ipynb) |
| EDBT 2026 · Industrial & Applications | [Automating Efficient Data Collection](https://www.openproceedings.org/2026/conf/edbt/paper-285.pdf) | 从自然语言要求起草结构化数据集，再补齐缺失字段并保留日志。 | [作者插件与安装说明](https://github.com/guy-dar/sent2model/blob/ce7d5e1d4e2f3adfaad2044ad19c8d85a20ddb4d/README.md#local-installation) · [Wikidata 数据入口](https://www.wikidata.org/wiki/Wikidata:SPARQL_query_service/Wikidata_Query_Help) |
| EDBT 2026 · Experiments & Analyses | [Benchmarking LLMs for Knowledge Graph Validation](https://openproceedings.org/2026/conf/edbt/paper-187.pdf) | 用有标签的知识图谱断言测试 Agent 的证据检索和核验步骤。 | [作者代码与 Quick Start](https://github.com/FactCheck-AI/FactCheck/blob/b2139420ebc1ab112dacb14ee0fbaa4468152737/README.md#-quick-start) · [论文评测数据](https://github.com/FactCheck-AI/FactCheck/tree/b2139420ebc1ab112dacb14ee0fbaa4468152737/dataset) · [作者的 RAG 数据入口](https://github.com/FactCheck-AI/FactCheck/tree/b2139420ebc1ab112dacb14ee0fbaa4468152737/rag_dataset) |
| DASFAA 2026 · Research | [HIPPO](https://link.springer.com/chapter/10.1007/978-981-92-0372-7_13) · [作者开放稿](https://arxiv.org/abs/2502.17315) | 比较同一张表用文本和图片输入时，问答与事实核验的差异。 | [固定代码、权重与运行说明](https://github.com/NEUIR/HIPPO/blob/9081ca8e9f9057d3c8ee83c7577999bdcd3b804e/README.md#reproduce) · [MMTab 数据](https://huggingface.co/datasets/SpursgoZmy/MMTab) · [作者发布的 DPO 偏好数据](https://huggingface.co/datasets/HaolanWang/HIPPO/tree/main) · [DPO 训练脚本](https://github.com/NEUIR/HIPPO/blob/9081ca8e9f9057d3c8ee83c7577999bdcd3b804e/scripts/train.sh) |
| DASFAA 2025 | [PET-SQL](https://link.springer.com/chapter/10.1007/978-981-95-3830-0_13) · [作者开放稿与工件入口](https://bonaldli.github.io/publication/petsql/) | 拆解两轮生成、模式缩减和跨模型一致性，并用 Spider 执行评测。 | [作者代码与 Docker 说明](https://github.com/zhshLii/PETSQL/blob/3d73b36ab42525e593c4d70edb74987eac741744/readme.md#run) · [Spider 数据](https://yale-lily.github.io/spider) |

**复现范围** BenchPress 提供查询样例，完整 Beaver 企业数据未公开。标注纠错的公开工件对应后续 VLDB 扩展版，Spider 2.0-Snow 需要访问 Snowflake。Sentence-to-Model 提供可试跑的数据采集流程，精确重跑论文的主动学习对比仍需重建数据快照。

EDBT 的两篇论文沿用首期卷期日期 2025-06-26，PET-SQL 归属 DASFAA 2025，正式论文于 2026-01-02 上线。

#### NAACL EACL COLING 论文

补录 **15 篇**，覆盖 EACL 2026，以及 NAACL 和 COLING 最近已公开的 2025 届。各条沿用 ACL Anthology 的发表月份，作者文档另列代码版本、数据与运行条件。 [原批次快照](https://github.com/Pyramiding/awesome-data-agents/tree/009b595d942370c0ac0649860fc4607b7e513d76#naacl-eacl-coling-论文)

| 会议与轨道 | 论文 | 工程阅读重点 | 代码、数据与复现说明 |
|---|---|---|---|
| NAACL 2025 · 主会 | [PRACTIQ](https://aclanthology.org/2025.naacl-long.13/) | 先判断问题能否回答，再评估澄清、拒答和 SQL 执行。 | [固定版作者四步数据生成和运行说明](https://github.com/amazon-science/conversational-ambiguous-unanswerable-text2sql/blob/03d8ff1a530c8a3c3e6c5eb581fdb1b216808619/README.md) · [Spider 公开源数据和数据库](https://yale-lily.github.io/spider) |
| NAACL 2025 · 主会 | [MSc-SQL](https://aclanthology.org/2025.naacl-long.107/) | 用同一批候选比较选错查询和模型没生成正确查询的区别。 | [固定版 MIT 代码、Docker 和评分命令](https://github.com/layer6ai-labs/msc-sql/blob/0ea255f7da533f02945893639b15a249e05d3c2c/README.md) · [BIRD 公开任务和 SQLite 库](https://bird-bench.github.io/) |
| NAACL 2025 · Findings | [MMAU](https://aclanthology.org/2025.findings-naacl.267/) | 用离线测试分开评估工具规划与工具执行。 | [固定版 AXLearn 评测说明](https://github.com/apple/axlearn/blob/34aed43c1b6e581c4753d06d7cbeedd5010ef26b/docs/research/mmau/README.md) · [MMAU 公开评测文件](https://huggingface.co/datasets/apple/mmau/tree/main) |
| NAACL 2025 · Industry | [H&PS Traffic Incidents](https://aclanthology.org/2025.naacl-industry.4/) | 用真实交通记录复查事件问答能否对齐时间、地点和类别。 | [固定版演示代码与 Notebook 说明](https://github.com/ComputerVisionFans/LLM-Hallucination-Traffic-Incidents-Dataset/blob/f2ad9cc8b1a38fc361fefa6e8b385181083540b0/README.md) · [固定版交通事件样本](https://github.com/ComputerVisionFans/LLM-Hallucination-Traffic-Incidents-Dataset/blob/f2ad9cc8b1a38fc361fefa6e8b385181083540b0/database.json) · [作者发布的完整历史记录归档](https://github.com/ComputerVisionFans/LLM-Hallucination-Traffic-Incidents-Dataset/blob/f2ad9cc8b1a38fc361fefa6e8b385181083540b0/original/Wiener_2013-2023_FullDataset.json.zip) |
| EACL 2026 · Findings | [FeatEng](https://aclanthology.org/2026.findings-eacl.308/) | 运行生成的特征代码，用下游模型的分数变化评估实际收益。 | [固定版 Apache-2.0 代码与评测命令](https://github.com/FeatEng/FeatEng/blob/e84a86cc17bb954dd53771211699f7da5c02528c/README.md) · [公开基准任务与提示](https://huggingface.co/datasets/FeatEng/Benchmark) · [公开训练与测试表格](https://huggingface.co/datasets/FeatEng/Data) |
| EACL 2026 · 主会 | [ClinSQL](https://aclanthology.org/2026.eacl-long.64/) | 区分临床筛选逻辑的评分与数据库实际执行结果。 | [固定版 MIT 代码及数据库评测说明](https://github.com/Barryshen1/ClinSQL/blob/1d819960eb3ce3ac0e9beb4e801810a05735fd58/README.md) · [公开 ClinSQL 基准及评分材料](https://huggingface.co/datasets/yifeis02/ClinSQL/tree/main) |
| EACL 2026 · Findings | [LitE-SQL](https://aclanthology.org/2026.findings-eacl.186/) | 把向量选表和执行反馈纠错分开检查。 | [固定版 MIT 代码、训练与评测说明](https://github.com/shengminp/LitE-SQL/blob/e591873da0e4775bc9e830afd77beb3258d2acf6/README.md) · [BIRD 官方数据](https://bird-bench.github.io/) · [Spider 官方数据](https://yale-lily.github.io/spider) |
| EACL 2026 · Findings | [Role-Conditioned Refusals](https://aclanthology.org/2026.findings-eacl.316/) | 按角色重复同一问数任务，核对应允许、应拒绝与误拒情况。 | [固定版生成代码与 PostgreSQL 配置说明](https://github.com/klisura-code/LLM-Access-Control-Datasets/blob/9179b2ec6d84df56803cbbeb2650cd86b7c1b56f/README.md) · [固定版 Spider 与 BIRD 角色策略数据](https://github.com/klisura-code/LLM-Access-Control-Datasets/tree/9179b2ec6d84df56803cbbeb2650cd86b7c1b56f/data) |
| EACL 2026 · 主会 | [T²-RAGBench](https://aclanthology.org/2026.eacl-long.8/) | 沿问题、检索证据到数值答案核对财报问答。 | [固定版作者实现与评测配置](https://github.com/uhh-hcds/g4kmu-paper/tree/b35ef5f41e726d99a16ff4773b10112a1fdd1ea7) · [作者公开财报问答数据](https://huggingface.co/datasets/G4KMU/t2-ragbench) · [作者评测提交格式](https://t2ragbench.demo.hcds.uni-hamburg.de/submission.html) |
| EACL 2026 · Findings | [MapAgent](https://aclanthology.org/2026.findings-eacl.67/) | 对照不同地理数据源的工具路由与多步求解。 | [固定版作者代码、单样本与本地测试说明](https://github.com/Hasebul/MapAgent/blob/c5d1bce2f8045157cd60d59c02b8dff28a44bbb5/README.md) · [固定版四组地理空间任务](https://github.com/Hasebul/MapAgent/tree/c5d1bce2f8045157cd60d59c02b8dff28a44bbb5/datasets_dir) |
| COLING 2025 · 主会 | [MAC-SQL](https://aclanthology.org/2025.coling-main.36/) | 观察选表、问题拆解与 SQL 执行纠错怎样接力。 | [固定版作者代码、SQLite 示例和评分命令](https://github.com/wbbeyourself/MAC-SQL/blob/31a9df5e0d520be4769be57a4b9022e5e34a14f4/README.md) · [BIRD 公开任务和数据库](https://bird-bench.github.io/) · [Spider 公开数据](https://yale-lily.github.io/spider) |
| COLING 2025 · 主会 | [MiMoTable](https://aclanthology.org/2025.coling-main.173/) | 对照工作簿问答、编辑和可视化的不同交付件。 | [固定版 MIT 代码与提示构建说明](https://github.com/jasonNLP/MiMoTable/blob/96ff0bc7b38f4d79e709875296ea4919940b5fe3/README.md) · [固定版公开工作簿与任务](https://github.com/jasonNLP/MiMoTable/tree/96ff0bc7b38f4d79e709875296ea4919940b5fe3/data) |
| COLING 2025 · 主会 | [MURRE](https://aclanthology.org/2025.coling-main.386/) | 检查逐跳找表能否补齐跨表查询所需的表。 | [固定版检索、SQL 生成与评测说明](https://github.com/zhxlia/Murre/blob/d905f0fa588d49faca588bd7f6e838e46449ae77/README.md) · [固定版 Spider 与 BIRD 派生任务](https://github.com/zhxlia/Murre/tree/d905f0fa588d49faca588bd7f6e838e46449ae77/dataset) |
| COLING 2025 · 主会 | [GraphOTTER](https://aclanthology.org/2025.coling-main.368/) | 沿表头层级和单元格关系追踪答案出处。 | [固定版图推理与启动说明](https://github.com/JDing0521/GraphOTTER/blob/f3b959eae8a090bf3df8996f39b7924050533513/README.md) · [固定版 HiTab 和 AIT-QA 任务资料](https://github.com/JDing0521/GraphOTTER/tree/f3b959eae8a090bf3df8996f39b7924050533513/dataset) |
| COLING 2025 · 主会 | [FuncEvalGMN](https://aclanthology.org/2025.coling-main.308/) | 当数据库内容不可用时，用 SQL 对实测图评分的误判。 | [固定版作者代码与训练、评测说明](https://github.com/Leon0-0/FuncEvalGMN/blob/a92c37be21f9f32669d5113ad50bf3263c0d8144/README.md) · [公开 SQL 对及标签](https://github.com/Leon0-0/FuncEvalGMN/tree/a92c37be21f9f32669d5113ad50bf3263c0d8144/GMN/database) |

PRACTIQ 可从公开 Spider 数据生成样例。MiMoTable 提供工作簿和提示构建脚本，完整评测需另接模型与评分流程。ClinSQL 的任务和评分规则可直接查看，完整数据库执行需单独申请原数据。

#### SIGIR CIKM WSDM 论文

补录 **14 篇** 2026 年会议论文，覆盖表格发现、财务核对、工作簿操作、时序预测和证据评测。每条均附作者代码、数据入口与复现说明。 [原批次快照](https://github.com/Pyramiding/awesome-data-agents/tree/aa6337b807d45b1aae03e49f3cfc86548b8cecd6#sigir-cikm-wsdm-论文)

| 会议与轨道 | 论文 | 工程阅读重点 | 代码、数据与复现说明 |
|---|---|---|---|
| SIGIR 2026 · Full Research | [FollowTable](https://doi.org/10.1145/3805712.3809658) | 分开检验表主题相关性和模型是否遵守具体检索条件。 | [固定版基线与评测命令](https://github.com/AriKing11/FollowTable_Benchmark/blob/bdff0a70fdf0651276a8f22350466c327903b205/experiments/src/README.md) · [固定版四组公开检索数据](https://github.com/AriKing11/FollowTable_Benchmark/tree/bdff0a70fdf0651276a8f22350466c327903b205/data) |
| SIGIR 2026 · Resources | [TReB](https://doi.org/10.1145/3805712.3808617) | 按表格技能定位分析失败，交叉比较文本推理与程序执行。 | [固定版 Apache-2.0 评测代码和说明](https://github.com/JT-LM/jiutian-treb/blob/b85df3df14c13d619043cc223349ab664a24e7f3/README.md#-how-to-evaluate-llms-on-treb) · [TReB 作者公开数据](https://huggingface.co/datasets/JT-LM/JIUTIAN-TReB/tree/main) |
| SIGIR 2026 · Resources | [FinAuditing](https://doi.org/10.1145/3805712.3808578) · [Cardiff 大学公开发表版](https://orca.cardiff.ac.uk/id/eprint/188425/) | 以真实 XBRL 资料复核财务语义匹配、关系识别与数字一致性。 | [固定版 MIT 入门套件与评测说明](https://github.com/The-FinAI/FinAuditing/blob/ccf99d9b0a1610576f8997fb18b35076c9bbb838/README.md) · [作者三项财务审计数据](https://huggingface.co/collections/TheFinAI/finauditing-taxonomy-structured-auditing-68e5f80606e22454027075e7) |
| SIGIR 2026 · Resources | [AgentSim](https://doi.org/10.1145/3805712.3808577) | 沿公开轨迹核查每一步取证，并标记模型和人工验证如何介入。 | [固定版 Apache-2.0 代码与运行说明](https://github.com/searchsim-org/sigir26-agentsim/blob/e711e3c5c66deb079e7478c8e24bb9008e1e5648/README.md) · [公开 Agent-Trace Corpus](https://huggingface.co/datasets/searchsim/agentsim-atc) · [公开多跳证据轨迹](https://huggingface.co/datasets/searchsim/agentsim-atc-multihop) |
| SIGIR 2026 · Resources | [DeepResearch-9K](https://doi.org/10.1145/3805712.3808597) | 从高难测试集检查多步检索与工具调用，再对照作者训练配置。 | [固定版作者代码与训练评测说明](https://github.com/Applied-Machine-Learning-Lab/SIGIR2026_DeepResearch-R1/blob/93e646fbd67988a19f8a27152db893ae117d938f/README.md) · [公开 DeepResearch-9K 数据](https://huggingface.co/datasets/artillerywu/DeepResearch-9K) · [公开 DeepResearch-Hard 评测集](https://huggingface.co/datasets/artillerywu/DeepResearch-Hard) |
| CIKM 2026 · Demo | [TabClaw](https://doi.org/10.1145/3799682.3840274) | 用样例复查执行前计划确认、多表分工和技能沉淀。 | [固定版作者代码与本地启动说明](https://github.com/ustc-table-mining/TabClaw/blob/420125a1207a25216b9d1443522a3ff0e3f1a921/README.md) · [固定版公开表格样例](https://github.com/ustc-table-mining/TabClaw/tree/420125a1207a25216b9d1443522a3ff0e3f1a921/demo_data) |
| CIKM 2026 · Demo | [TabgenQA](https://doi.org/10.1145/3799682.3840263) | 生成可核查答案的多表求和、均值与极值题，再导出评测输入。 | [固定版 Demo 源码与 Docker 说明](https://github.com/dtalab-unimore/TabgenQA/blob/432bad6d32e4b44452288a861f24ef7b66344717/README.md) · [Gradino 固定版公开数据](https://github.com/dtalab-unimore/Gradino/tree/1669bff296816b9a27a0f8b625917299eb98173b/datasets) |
| CIKM 2026 · Full Research | [AlphaCast](https://doi.org/10.1145/3799682.3840596) | 对照时序特征、历史案例和预测反思如何进入同一分析流程。 | [固定版代码、案例库与实验命令](https://github.com/ustc-time-series/AlphaCast/blob/aa8b70b50921753b1dbdae9e264a523052d9a331/README.md) · [论文使用的 ETT 公开数据](https://github.com/zhouhaoyi/ETDataset/tree/main/ETT-small) |
| CIKM 2026 · Full Research | [StatSheets](https://doi.org/10.1145/3799682.3840907) | 在查数之前先测工作簿表头、单元格类型和表格范围。 | [作者 v1.1.0 代码与实验说明](https://github.com/AntoineGauquier/Structured-Prediction-for-Scalable-Spreadsheet-Table-Understanding/tree/v1.1.0) · [StatSheets 数据与复现归档](https://zenodo.org/records/21975228) |
| CIKM 2026 · Resources | [BWOR](https://doi.org/10.1145/3799682.3840171) | 用中英成对题核对数学约束、求解器代码与目标值。 | [固定版作者 Agent 与执行说明](https://github.com/bwz96sco/or_llm_agent/blob/5dccdaab89ab91c3cb28066fe849423dc124d287/README.md) · [BWOR 公开中英题和参考答案](https://huggingface.co/datasets/SJTU/BWOR) |
| WSDM 2026 · Full Research | [TableMind](https://doi.org/10.1145/3773966.3777932) | 让模型执行代码后复看结果，再用作者权重和公开基准评测。 | [固定版作者代码与训练评测说明](https://github.com/ustc-table-mining/TableMind/blob/af03dcc8890ca1ac30ba942925807bd5c7424f17/README.md) · [公开训练与评测数据](https://huggingface.co/datasets/Jclennon/TableMind-data) · [作者公开模型权重](https://huggingface.co/Jclennon/TableMind) |
| WSDM 2026 · Full Research · Oral | [CoDA](https://doi.org/10.1145/3773966.3777986) | 对照分层规划与检索执行，检查取证结果如何返回规划器。 | [固定版作者代码与复现说明](https://github.com/liuxuanzhang718/CoDA/blob/d856acb6763d462e6bbe94023dd34a0f3af10200/README.md) · [FlashRAG 公开问答数据](https://huggingface.co/datasets/RUC-NLPIR/FlashRAG_datasets) |
| WSDM 2026 · Full Research | [C²-Cite](https://doi.org/10.1145/3773966.3777933) | 分开测回答和引文，核对引用是否实际支撑结论。 | [固定版 Apache-2.0 代码和评测命令](https://github.com/BAI-LAB/c2cite/blob/3f0ac1495858e660c4acd74fcbb8065c88ce4658/README.md) · [ALCE 公开评测数据包](https://huggingface.co/datasets/princeton-nlp/ALCE-data) · [SynSciQA 训练材料](https://github.com/EdisonNi-hku/Robust_Evidence_Based_QA) |
| WSDM 2026 · Full Research | [TimeReasoner](https://doi.org/10.1145/3773966.3777931) | 用 ETTh1 脚本检查预测窗口、推理策略与误差的关系。 | [固定版 ETTh1 实验脚本](https://github.com/ustc-time-series/TimeReasoner/blob/9bed75b6ea71b05bc57216891bb9de71122cfb68/script/ETTh1/ETTh1_96_96.py) · [ETT 公开时序数据](https://github.com/zhouhaoyi/ETDataset/tree/main/ETT-small) · [作者公开稿中的提示与实验设置](https://arxiv.org/html/2505.24511) |

TabgenQA 链接底层 Gradino 已发布数据。用演示系统生成新数据需配置模型。TimeReasoner 的公开脚本覆盖 ETTh1 示例，其他数据按论文设置准备。

#### AAAI IJCAI ICDE 论文

补录 **14 篇** 2026 年会议论文。每篇给出会议出处、作者代码、公开数据或样例，以及一条可从文档着手的运行路线。 [原批次快照](https://github.com/Pyramiding/awesome-data-agents/tree/d676fdfc91a27d4a27b1c7d66ba2d7b780fad4db#aaai-ijcai-icde-论文)

| 会议与轨道 | 论文 | 工程阅读重点 | 代码、数据与复现说明 |
|---|---|---|---|
| AAAI 2026 · 技术主会 · Oral | [SheetBrain](https://doi.org/10.1609/aaai.v40i40.40671) · [作者开放论文](https://arxiv.org/abs/2510.19247) | 从工作簿结构定位到受限工具执行，检查跨表问数的依据。 | [固定版 MIT 代码与 CLI 示例](https://github.com/microsoft/SheetBrain/blob/68fdda3c52603ce4f67b22f32c787c5cdcc1c59d/README.md) · [公开工作簿基准文件](https://huggingface.co/datasets/neuromaner/sheetbench/tree/main) |
| AAAI 2026 · 技术主会 | [DataMind-Analysis](https://doi.org/10.1609/aaai.v40i41.40831) · [作者开放论文](https://arxiv.org/abs/2506.19794) | 按错误类型追查分析代码失效，再对照专项训练数据和公开权重。 | [固定版诊断、训练与评测文档](https://github.com/zjunlp/DataMind/blob/a814927159470ad1624602d233f57b7c0be5882e/datamind-analysis/README.md) · [作者公开 SFT 数据](https://huggingface.co/datasets/zjunlp/DataMind-Analysis-SFT-Data) · [QRData 公开基准](https://github.com/xxxiaol/QRData) |
| AAAI 2026 · 技术主会 | [AutoLink](https://doi.org/10.1609/aaai.v40i40.40672) · [作者开放论文](https://arxiv.org/abs/2511.17190) | 分步观察选表、选列和查询修订，先从 BIRD 本地开发集验证。 | [固定版 Apache-2.0 代码与两个运行入口](https://github.com/wzy416/AutoLink/blob/26c723158445d5c831290315c9a93ba76eb5bd0e/README.md) · [BIRD 数据与 SQLite 开发集](https://bird-bench.github.io/) · [Spider2-Lite 数据与云仓说明](https://spider2-sql.github.io/) |
| AAAI 2026 · 技术主会 | [DSCodeBench](https://doi.org/10.1609/aaai.v40i38.40540) · [作者开放论文](https://arxiv.org/abs/2505.15621) | 把数据科学代码能力单独取出来，用公开题目和运行结果评估。 | [固定版评测代码与依赖说明](https://github.com/ShuyinOuyang/DSCodeBench/blob/e75ef26fedea7415bdffd3e1cbff95ddad89e7e2/benchmark_construction_evaluation/README.md) · [固定版 1,000 道任务](https://github.com/ShuyinOuyang/DSCodeBench/tree/e75ef26fedea7415bdffd3e1cbff95ddad89e7e2/benchmark) |
| AAAI 2026 · 技术主会 | [RetrySQL](https://doi.org/10.1609/aaai.v40i39.40556) · [作者开放论文](https://arxiv.org/abs/2507.02529) | 把失败查询和修订显式纳入训练，检验自纠错能否恢复正确结果。 | [固定版 MIT 代码与生成、训练、评测命令](https://github.com/allegro/RetrySQL/blob/13899db528be1c4aadfdbc0de654b799eb592bc7/README.md) · [BIRD 官方数据](https://bird-bench.github.io/) |
| IJCAI-ECAI 2026 · 主会 | [IN-VKGE](https://ijcai.org/proceedings/2026/448) | 复查空结果究竟来自映射缺失、数据支撑不足，还是表达式需修正。 | [固定版架构、Docker 与快速运行说明](https://github.com/HomuraT/IN-VKGEnrichment/blob/6694020cc3d0932d84c65142bd1b4382836e144e/README.md) · [固定版 Bgee 与 NPD 问题数据](https://github.com/HomuraT/IN-VKGEnrichment/tree/6694020cc3d0932d84c65142bd1b4382836e144e/resources/datasets) · [固定版 Bgee 与 NPD 运行命令](https://github.com/HomuraT/IN-VKGEnrichment/blob/6694020cc3d0932d84c65142bd1b4382836e144e/common-commands.md) |
| IJCAI-ECAI 2026 · 主会 | [RT-QA](https://ijcai.org/proceedings/2026/682) | 把参考答案由固定文本改成取数脚本，评估实时数据问答。 | [固定版代码、配置及评测文档](https://github.com/leaves-slient/RT-Bench/blob/40b807d06565a68de1789df16acc6ee766271cd5/README.md) · [固定版公开 L1/L2/L3 数据](https://github.com/leaves-slient/RT-Bench/tree/40b807d06565a68de1789df16acc6ee766271cd5/dataset) |
| IJCAI-ECAI 2026 · 主会 | [StructureBench](https://ijcai.org/proceedings/2026/267) | 检查小模型在 SQL 和工具调用中是否按要求生成可执行结构。 | [固定版 Apache-2.0 代码与运行参数](https://github.com/Str-Ben/StructureBench/blob/db4a8eca2f629ea0b8809930085ccae2bef91010/README.md) · [公开 SQL 数据](https://huggingface.co/datasets/gretelai/synthetic_text_to_sql) · [固定版各子集和约束说明](https://github.com/Str-Ben/StructureBench/blob/db4a8eca2f629ea0b8809930085ccae2bef91010/appendix.md) |
| ICDE 2026 · Research | [LEAF-SQL](https://doi.org/10.1109/ICDE65706.2026.00181) | 从简化例子分辨 SQL 骨架、执行反馈和搜索剪枝，再用 BIRD 对照。 | [固定版代码、简化示例与完整部署](https://github.com/Atlamtiz/LEAF-SQL/blob/d02bfd1618c8649d220f29e9a2341f95aac546cb/README.md) · [BIRD 官方 SQLite 数据](https://bird-bench.github.io/) |
| ICDE 2026 · Research | [Text2VectorSQL](https://doi.org/10.1109/ICDE65706.2026.00109) | 对照向量检索与 SQL 组合时的执行结果，先走最小 SQLite 示例。 | [固定版代码与三种数据库复现指南](https://github.com/OpenDCAI/Text2VectorSQL/blob/05195ea7b32ca5b31593f96bf074c3f8761f05d7/REPRODUCTION_GUIDE.md) · [VectorSQLBench 公开基准](https://huggingface.co/datasets/VectorSQL/VectorSQLBench) · [作者配套数据归档](https://huggingface.co/datasets/dongwenyao/text2vecsql_zip/tree/main) |
| ICDE 2026 · Research | [Hexgen-Flow](https://doi.org/10.1109/ICDE65706.2026.00134) | 用同一批多阶段 SQL 请求对照调度策略与端到端延迟。 | [固定版模拟器与运行说明](https://github.com/Relaxed-System-Lab/Hexgen-Flow/blob/09e9a20779b6883c6bf2c2bc07af6df5d75e7f36/README.md) · [固定版公开推理请求轨迹](https://github.com/Relaxed-System-Lab/Hexgen-Flow/blob/09e9a20779b6883c6bf2c2bc07af6df5d75e7f36/simulator/cli/input_file_trace3.json) |
| ICDE 2026 · Research | [FusionSQL](https://doi.org/10.1109/ICDE65706.2026.00182) | 先使用可执行评测校准，再比较无标签准确率估计与真实评分。 | [固定版 MIT 代码与评测、合成说明](https://github.com/phkhanhtrinh23/FusionSQL/blob/1d3ea4d189ca31e401d3b1325d9d9234ca0ba5aa/README.md) · [BIRD 官方数据与参考 SQL](https://bird-bench.github.io/) |
| ICDE 2026 · Research · EAB | [SQLMorph](https://doi.org/10.1109/ICDE65706.2026.00196) | 对查询做受控变异，判断结果漏行、多行或连接复杂度增加时的变化。 | [固定版 MIT 指标代码及用法](https://github.com/dais-labo/sqlmorph/blob/4fbaf87790a145ce9c07ed264257b78aea1f724d/docs/METRICS.md) · [固定版查询变异样本](https://github.com/dais-labo/sqlmorph/blob/4fbaf87790a145ce9c07ed264257b78aea1f724d/experiments/metrics/table_shape_sensitivity/mutants_v1.json) · [BIRD 原始库与数据](https://bird-bench.github.io/) |
| ICDE 2026 · Research | [Text2SQL-Flow](https://doi.org/10.1109/ICDE65706.2026.00267) | 核对合成问句和 SQL 是否配对，以及检索能否找到结构相关的示例。 | [数据构造、训练与检索的作者复现说明](https://github.com/TechNomad-ds/Text2SQL-Flow/blob/b6416bda8c0e1184d6e1b50eb1b59fa2e472e2e7/README.md) · [SQLFlow 公开数据集](https://huggingface.co/datasets/debugger123/SQLFlow) |

IN-VKGE 请用固定版命令文档里的文件名，主 README 的示例路径与发布数据不同。Hexgen-Flow 的公开材料覆盖调度模拟。其余依赖和数据条件见网页版导读。

#### KDD NeurIPS WWW 论文

补录 **10 篇** 2026 年会议论文，按实验起点整理代码、数据和运行条件。NeurIPS 官网已列出相关海报，正文链接指向作者公开稿，最终论文集尚未核验。ReFuGe 的正式出版信息见 KAIST 记录，正文可从作者公开稿阅读。 [原批次快照](https://github.com/Pyramiding/awesome-data-agents/tree/3ea14f14c3e3c8c98a4f7f68fa06a4214369dc47#kdd-neurips-www-论文)

| 会议与轨道 | 论文 | 工程阅读重点 | 代码、数据与复现说明 |
|---|---|---|---|
| KDD 2026 · AI for Sciences | [DataPRM](https://doi.org/10.1145/3770855.3819049) | 根据中间执行结果逐步评估分析轨迹，检查错误能否修正。 | [固定版本代码归档](https://zenodo.org/records/20746575) · [固定版评测说明](https://github.com/zjunlp/DataMind/blob/cbf5c76490f994b76faea9804d4ea8402d2cf6c2/dataprm/README.md) · [DABStep 过程标签](https://huggingface.co/datasets/zjunlp/DataPRM-DABStep) · [ScienceAgentBench 过程标签](https://huggingface.co/datasets/zjunlp/DataPRM-ScienceAgentBench) |
| KDD 2026 · Research | [EvoDS](https://doi.org/10.1145/3770855.3818002) | 对照技能获取、复用与上下文压缩对长流程的影响。 | [作者源码、任务配置与运行说明](https://github.com/usail-hkust/EvoDS/blob/14635a4a71f81c980a8b984880214115e22b56b0/README.md) · [DA-Code 数据与访问条件](https://huggingface.co/datasets/Luo2003/DA-Code) · [ScienceAgentBench 任务数据](https://huggingface.co/datasets/osunlp/ScienceAgentBench) |
| KDD 2026 · Research | [APEX-SQL](https://doi.org/10.1145/3770855.3818075) | 把数据库探索、SQL 生成与验证串起来，先复跑本地 SQLite。 | [作者 BIRD 代码与 SQLite 复现说明](https://github.com/Tencent/APEX-SQL-Project/blob/8611d3cda9e439a8af00da1153eda1017f5e3bae/BIRD/README.md) · [BIRD 官方数据入口](https://bird-bench.github.io/) · [Spider 2.0-Snow 复现文档](https://github.com/Tencent/APEX-SQL-Project/blob/8611d3cda9e439a8af00da1153eda1017f5e3bae/Spider2/README.md) |
| KDD 2026 · AI for Sciences | [PaperRepro](https://doi.org/10.1145/3770855.3818943) | 逐步检查环境搭建、代码执行、图表恢复和证据评分。 | [作者源码与单工作区复现说明](https://github.com/luolin101/PaperRepro/blob/e410fa8f3a8999da5e5240b0372cc98e05b8b57d/README.md) · [REPRO-Bench 公开任务与报告](https://huggingface.co/datasets/chuxuan/REPRO-Bench) · [作者基准说明与评测脚本](https://github.com/luolin101/PaperRepro/blob/e410fa8f3a8999da5e5240b0372cc98e05b8b57d/benchmark/README.md) |
| NeurIPS 2026 · 主会 · Poster | [BIRD-RL](https://arxiv.org/abs/2610.29426) · [NeurIPS 官方海报](https://neurips.cc/virtual/2026/poster/152242) | 检查多轮 SQL 调试时的状态隔离，并从公开模型和评测集开始复跑。 | [MIT 代码、环境与训练评测命令](https://github.com/bird-bench/BIRD-RL/blob/612ea5cdbf0f3c30867da8accfaf87dad211babd/README.md) · [SIX-GYM-SQLite 训练数据](https://huggingface.co/datasets/birdsql/six-gym-sqlite) · [BIRD-CRITIC-SQLite 评测数据](https://huggingface.co/datasets/birdsql/bird-critic-1.0-sqlite) |
| NeurIPS 2026 · 主会 · Poster | [RelAgent](https://arxiv.org/abs/2605.07840) · [NeurIPS 官方海报](https://neurips.cc/virtual/2026/poster/151742) | 沿候选轨迹检查关系表特征搜索，再复核导出的确定性执行程序。 | [作者代码与快速运行说明](https://github.com/HxyScotthuang/RelAgent/blob/40ac51810f5a376287d9b4585946c93b3c55c882/README.md#usage) · [RelBench 公共数据与加载说明](https://relbench.stanford.edu/) · [4DBInfer 公开数据档案](https://huggingface.co/datasets/stanford-star/dbinfer) |
| NeurIPS 2026 · Evaluations & Datasets · Poster | [SpreadsheetBench 2](https://arxiv.org/abs/2606.29955) · [NeurIPS 官方海报](https://neurips.cc/virtual/2026/poster/139155) | 用真实业务工作簿测试从跨表推理到模型、修复表格或图表的完整交付。 | [作者源码、Docker 与评测说明](https://github.com/RUCKBReasoning/SpreadsheetBench-2/blob/a7bdc2d358e052d35a94768e1f487c0d9e9c0011/README.md) · [公开任务、工作簿与评分材料](https://huggingface.co/datasets/KAKA22/SpreadsheetBench-v2) |
| NeurIPS 2026 · Evaluations & Datasets · Poster | [MBABench 1.0](https://arxiv.org/abs/2605.22664) · [NeurIPS 官方海报](https://neurips.cc/virtual/2026/loc/sydney/poster/139577) | 评测从金融建模任务到 Excel 工作簿的交付，区分数据子集与执行界面。 | [1.0 作者实现与评分说明](https://github.com/namkoong-lab/MBABench-1.0/blob/0e6c9815a6046139f1226bf20d654f732f9ad2f9/README.md) · [公开 ModelOff 工作簿和任务](https://huggingface.co/datasets/namkoong-lab/mbabench-modeloff/tree/main) |
| WWW 2026 · Short Paper | [ReFuGe](https://arxiv.org/abs/2601.17735) · [KAIST 正式出版记录](https://pure.kaist.ac.kr/en/publications/refuge-feature-generation-for-prediction-tasks-on-relational-data/) | 以关系库上的预测任务检查特征搜索、筛选与表格产物。 | [固定版源码与单任务运行说明](https://github.com/K-Kyungho/REFUGE/blob/16500a8516effe067ef4a3d196e7a0962519097d/README.md) · [RelBench F1 公开数据](https://huggingface.co/datasets/stanford-star/relbench-v1/tree/main/rel-f1) |
| WWW 2026 · Research | [STaR](https://doi.org/10.1145/3774904.3792372) | 检查表格推理的中间路径，复用作者训练和评测配置。 | [固定版 MIT 代码与训练评测说明](https://github.com/ustc-table-mining/STaR/blob/5bcf1defdf932b92f9c719c71ec8d8a7b7b01759/readme.md) · [作者公开数据与文件切分](https://huggingface.co/datasets/zhjai/STaR-Datasets) |

已有条目同步补证。FDABench 归入 KDD Datasets & Benchmarks。M4Bench 补齐 NeurIPS 海报与公开脱敏运行证据，源临床数据仍需单独授权。 [FDABench 正式论文](https://doi.org/10.1145/3770855.3817454) · [M4Bench 官方海报](https://neurips.cc/virtual/2026/poster/139625) · [M4Bench 脱敏证据](https://huggingface.co/datasets/hannesill/m4bench-evidence)

#### ICML 等会议

补录 **12 篇** 2026 年会议论文。日期依据见条目导读，其中 DRAMA 已在 2025 年出版，列入 2026 年 SIGMOD 研究议程。作者材料注明版本和复现条件。 [原批次快照](https://github.com/Pyramiding/awesome-data-agents/tree/333876b053039d18dfab8a109ff4a2e359344101#学术会议论文)

| 会议与轨道 | 论文 | 工程阅读重点 | 作者代码与数据 |
|---|---|---|---|
| EMNLP 2026 · 主会 | [DSAEval](https://aclanthology.org/2026.emnlp-main.970/) | 用真实任务对照执行代码、过程证据与结果。 | [任务 JSON、下载器与评估器](https://github.com/AMA-CMFAI/DSAEval) · [作者项目与任务说明](https://dsaeval.github.io/DSAEval/) |
| EMNLP 2026 · Industry | [GRACE-DS](https://aclanthology.org/2026.emnlp-industry.244/) | 用隐藏检查定位表格 Agent 的流程违规与纠错效果。 | [论文版 MIT 代码与配置预检](https://github.com/Alexx221x/GRACE-DS/tree/archive) |
| EMNLP 2026 · Findings | [BIRD-Ent / Spider-Ent](https://aclanthology.org/2026.findings-emnlp.1971/) | 在离线 SQLite 上复核复杂 schema 与分散知识下的 SQL 结果。 | [数据、原始 SQLite 库与执行评测脚本](https://huggingface.co/datasets/jjjycaptain/BIRD-Spider-Ent) |
| ICML 2026 · 主会 | [DSGym](https://proceedings.mlr.press/v306/nie26b.html) | 统一可执行评测，检查模型答对时是否需要真实数据。 | [固定版评测框架与启动说明](https://github.com/fannie1208/DSGym/tree/461a464da3e5d2bbea409462c61c8999527b4616) · [固定版数据目录与样例](https://github.com/fannie1208/DSGym/tree/461a464da3e5d2bbea409462c61c8999527b4616/data) |
| ICML 2026 · 主会 | [DeepAnalyze](https://proceedings.mlr.press/v306/zhang26aq.html) | 对照课程式轨迹训练、公开权重和从数据到报告的样例。 | [固定源码与启动说明](https://github.com/ruc-datalab/DeepAnalyze/tree/afc697a11675c59683b9f6596c3ab3b3d661182a) · [公开模型权重](https://huggingface.co/RUC-DataLab/DeepAnalyze-8B) · [DataScience-Instruct 训练数据](https://huggingface.co/datasets/RUC-DataLab/DataScience-Instruct-500K) |
| ICML 2026 · 主会 | [R³DAO](https://proceedings.mlr.press/v306/liu26at.html) | 让失败反馈重构工作流，并核对复用状态和重跑范围。 | [作者源码与本地界面启动说明](https://github.com/notoufa/R3DAO) |
| VLDB 2026 · Demo | [TOFFEE](https://www.vldb.org/pvldb/vol19/p4738-cong.pdf) | 对照执行引导的轨迹合成、审核与导出。 | [固定代码与一轨迹样例](https://github.com/wang0702/TOFFEE/blob/83d202ff2f47729f36724adcd6093a2ae44d7052/README.md) · [作者 TOFFEE-30K 数据入口](https://huggingface.co/datasets/toffee2027/toffee-30k) |
| ACL 2026 · Findings | [DataSciBench](https://aclanthology.org/2026.findings-acl.181/) | 先复跑无外部依赖的任务，再把检查扩展到代码与产物。 | [作者代码与单任务运行说明](https://github.com/THUDM/DataSciBench/) · [数据卡与访问申请](https://huggingface.co/datasets/zd21/DataSciBench) |
| ACL 2026 · Findings | [Finch](https://aclanthology.org/2026.findings-acl.523/) | 用公开工作簿复核完整财会流程和中间产物。 | [作者原版协议与评估代码](https://github.com/FinWorkBench/Finch/tree/previous) · [公开工作流与工作簿](https://huggingface.co/datasets/FinWorkBench/Finch) |
| SIGMOD 2026 · Research | [DRAMA](https://doi.org/10.1145/3769781) | 把开放域取数、实际计算和证据链放到同一评测里。 | [固定系统代码与评测说明](https://github.com/uiuc-kang-lab/drama/tree/72baf854658d83244b94014af31dbb1e9e200e7d) · [固定 DramaBench 任务与参考结果](https://github.com/uiuc-kang-lab/drama/tree/72baf854658d83244b94014af31dbb1e9e200e7d/drama-bench) |
| PVLDB 19(6) · 研究论文 | [TACO](https://www.vldb.org/pvldb/vol19/p1386-fan.pdf) | 把模糊问题、开放库表检索与跨库执行分开验收。 | [基线实现与复现说明](https://github.com/Akanezora0/TACO-Benchmark) · [作者数据入口](https://huggingface.co/datasets/Akanezora/TACO-Benchmark) |
| ICLR 2026 · 主会 | [DARE-bench](https://proceedings.iclr.cc/paper_files/paper/2026/hash/f72d4fdfd5eb425cd81df9fe6272a533-Abstract-Conference.html) | 分别验收预测效果和指定分析步骤是否遵循。 | [作者代码与运行说明](https://github.com/Snowflake-Labs/dare-bench) · [已发布评测子集](https://github.com/Snowflake-Labs/dare-bench/tree/main/data/eval) |

已有两篇也补上了正式版本入口。 [DAB · EMNLP 主会](https://aclanthology.org/2026.emnlp-main.1872/) · [DataCross · EMNLP Findings](https://aclanthology.org/2026.findings-emnlp.1229/)

### 附代码与数据的论文

补录 **7 篇** 2026 年提交或正式出版的论文。每条同时给出作者代码和可核验的数据、样例或任务入口。 [原批次快照](https://github.com/Pyramiding/awesome-data-agents/tree/063e58637963be72f8df227573e9f08d935b5aa7#附代码与数据的论文)

| 原始日期与论文 | 作者代码 | 数据或样例 | 复现起点 |
|---|---|---|---|
| 2026-11-24 · [LOCuST](https://arxiv.org/abs/2611.32646) | [评测代码与题目](https://github.com/lagewel001/LOCuST) | [统计表与语义图下载](https://lagewel001.github.io/LOCuST/) | 按表检索、给定表 SQL、端到端三种设置定位误差。 |
| 2026-11-13 · [GDP.xlsx](https://arxiv.org/abs/2611.17766) | [Apache-2.0 Harbor 评测代码](https://github.com/surge-ai/gdp-xlsx) | [Hugging Face 公开样例（3 题）](https://huggingface.co/datasets/surgeai/GDP.xlsx) | 用 3 道公开题验证工作簿、证据和评分流程。 |
| 2026-10-15 · [Data World](https://arxiv.org/abs/2610.21656) | [生成器、审核与评测代码](https://github.com/Zhanli-Li/Data-World) | [DataWorld-Bench 数据卡与文件](https://huggingface.co/datasets/Zhanli-Li/DataWorld-Bench) | 先核对合成机制、可见数据与审计记录，再跑公开任务。 |
| 2026-10 · [DSAgentBench](https://aclanthology.org/2026.emnlp-main.107/) | [固定版代码与 Docker 单题启动](https://github.com/vis-nlp/DSAgentBench/tree/6e7b47195db8297671fa2c5827bfb9603c721dc8) | [固定版任务、样例与数据源配置](https://github.com/vis-nlp/DSAgentBench/tree/6e7b47195db8297671fa2c5827bfb9603c721dc8/evaluation_examples/examples/data_science) | 从 ds001 单题验证桌面工具链、数据加载和最终产物。 |
| 2026-10 · [LongDS-Bench](https://aclanthology.org/2026.emnlp-main.584/) | [固定源码与 Lite 单题测试](https://github.com/zjunlp/DataMind/tree/a814927159470ad1624602d233f57b7c0be5882e/longds) | [LongDS v1.1 Full / Lite 数据卡](https://huggingface.co/datasets/zjunlp/LongDS) | 先跑 Lite 单题，再检查长对话中的口径修改、回滚与产物一致性。 |
| 2026-08-08 · [FDABench（KDD 正式版）](https://doi.org/10.1145/3770855.3817454) | [作者基线与 DAG 评测代码](https://github.com/fdabench/FDAbench) | [FDABench-Full 数据集](https://huggingface.co/datasets/FDAbench2026/FDAbench-Full) | 对照异构输入、基线执行与 DAG 评分。 |
| 2026-07-09 · [CausalDS](https://arxiv.org/abs/2607.08093) | [Apache-2.0 评测代码](https://github.com/andleb/causalds) | [CC0 公开数据与固定题集](https://huggingface.co/datasets/andleb/causalds) | 先预检查 100 题，再对照关联、干预和反事实任务。 |

复现条件见各条目导读。GDP.xlsx 公开 3 道样例，论文评测使用 70 道题。DSAgentBench 和 LongDS-Bench 的部分原始输入由外部数据源按自身条款提供。

### 11 月论文补录

补录 **8 篇** 11 月公开论文，以 arXiv v1 的 UTC 日期为准。每篇导读给出可借鉴的方法和论文实验的适用范围。 [原批次快照](https://github.com/Pyramiding/awesome-data-agents/tree/6437026ec39b81c59cf0f897d6796bc7a0abfc89#11-月论文补录)

| 首次提交（UTC） | 论文 | 工程阅读重点 |
|---|---|---|
| 2026-11-27 | [DSArena](https://arxiv.org/abs/2611.36888) | 用匿名报告的双选评测开放分析任务，观察人评与自动裁判的差异。 |
| 2026-11-21 | [KDD Cup 2026 Data Agent 设计空间](https://arxiv.org/abs/2611.28970) | 从十强实现对照任务编排、证据复用与状态管理。 |
| 2026-11-18 | [DSFlow](https://arxiv.org/abs/2611.25111) | 把统计假设检查接到方法选择、降级与报告审计。 |
| 2026-11-13 | [DataTrace](https://arxiv.org/abs/2611.18926) | 分别检查根因正确性和实际访问的证据路径。 |
| 2026-11-13 | [MEM-SQL / HARE](https://arxiv.org/abs/2611.18338) | 区分单条复用与跨查询重组，再判断何时加载 schema。 |
| 2026-11-09 | [OGDA](https://arxiv.org/abs/2611.12114) | 用可回查原表的本体和动作图限制异构数据探索。 |
| 2026-11-07 | [BuySideFlow](https://arxiv.org/abs/2611.12966) | 检查数据可见时间和版本，捕捉数值碰巧正确的时点错误。 |
| 2026-11-04 | [BobFlow](https://arxiv.org/abs/2611.05761) | 用可查看中间结果的数据流承接人工检查和反馈。 |

### Benchmark 选择指南

| 你想验证什么 | 可先看 | 主要信号 | 使用时注意 |
|---|---|---|---|
| 数据模型变更与管道修复 | [ADE-bench](https://github.com/dbt-labs/ade-bench) | dbt 项目、真实数据、隔离容器和测试 | 固定任务/工具/引擎版本，联合记录成本和运行时 |
| 企业异构数据库问答 | DAB | 真实企业任务、端到端分析能力 | 以最新版任务和榜单为准，避免混用早期规模 |
| 跨领域技能覆盖 | AgenticDataBench | 领域与细粒度 Skill 标签 | 适合定位能力缺口，不等于你的生产分布 |
| 多模态工作区分析 | DataSpace | 六种模态、确定性表格评测 | 需同时评估检索、执行和最终产物 |
| 端到端数据工程 | DataClawEval | PySpark、MySQL、HiveSQL、Presto/Trino、FlinkSQL | 关注环境复现、依赖与执行副作用 |
| 生产分析问题的成本质量权衡 | ClickHouse Agentic Analytics Benchmark | 通过率、成本、时延与轮次预算 | 模型和工具配置会显著影响横向比较 |

- **2026-01-29 · [DataCross](https://arxiv.org/abs/2601.21403)** 🧪 — 跨模态异构数据分析 benchmark 与多数据源专家 Agent，覆盖结构化数据、扫描报告和图像。
- **2026-02-04 · [Data Agents: Levels, State of the Art, and Open Problems](https://arxiv.org/abs/2602.04261)** — SIGMOD 2026 tutorial；提出 L0–L5 自治分级。
- **2026-03-21 · [Can AI Agents Answer Your Data Questions?](https://arxiv.org/abs/2603.20576)** — DAB；请优先看最新版 v3（2026-10-07），旧搜索摘要仍可能显示早期数据规模。
- **2026-06-03 · [SIGMOD 2026 Data Agents Tutorial Slides](https://2026.sigmod.org/slides/DataAgents-SIGMOD2026.pdf)** — L0–L5 分级、数据生命周期各类 Agent 与开放问题的完整教程幻灯片。
- **2026-06-07 · [Data Agents Under Attack](https://arxiv.org/abs/2606.08661)** 🧪 — 面向 Data Agent 的威胁分类，覆盖三类攻击目标、七类战术和十四类技术。
- **2026-07-02 · [AgenticDataBench](https://arxiv.org/abs/2607.01647)** 🧪 — 15 个垂直领域、真实 B2B 金融科技用例与 skill-level 评测。
- **2026-07 · [UniDataBench](https://aclanthology.org/2026.acl-long.1556/)** — ACL 2026；结构化、半结构化和非结构化多源数据分析，并提出 ReActInsight。
- **2026-07 · [DataSage](https://aclanthology.org/2026.findings-acl.309/)** — ACL Findings 2026；外部知识检索、多角色辩论和多路径推理的洞察发现框架。
- **2026-07-30 · [DataClawEval](https://arxiv.org/abs/2607.28033) / [code](https://github.com/Dicemy/DataClawEval)** 🧪 — 100 个工业级端到端数据工程任务，覆盖 PySpark、MySQL、HiveSQL、Presto/Trino 与 FlinkSQL。
- **2026-08-04 · [DataSpace](https://arxiv.org/abs/2608.03451)** — 410 个任务、7,439 个 artifacts、六种模态和确定性 evaluator。
- **2026-08 · [KDD Cup 2026: Data Agents for Complex Data Analysis](https://dataagent.top/)** — 官方赛道、数据、规则与赛后材料入口；与 DataSpace/KDD Starter Kit 配合使用。
- **2026-08-28 · [Evaluating Enterprise Analytics Agents](https://arxiv.org/abs/2609.09182)** — 端到端、trace-backed 的企业分析 Agent 评测方法，覆盖语义、执行、拒答与升级。
- **2026-09-21 · [Data Agents: Agentic Data Systems](https://arxiv.org/abs/2609.24137)** — TKDE accepted；语义数据组织、语义算子、Agentic pipeline、反馈、记忆与主动适应六组件。
- **2026-09-21 · [Learned Enterprise Data Comprehension](https://arxiv.org/abs/2609.25286)** 🧪 — 通过学习式压缩与路由处理 schema、关系、政策和业务角色；强结果尚待独立复现。
- **2026-10-23 · [AdaPRA: Process Reward Agents with Adaptive Rubrics for Data Science](https://arxiv.org/abs/2610.33245)** — 持久工作区与跨尝试记忆，过程奖励 Agent 实际检查轨迹和代码，再按任务调整 rubric。收益属于论文给定模型、预算和 DSPredict 任务，不等于通用 BI 验收结果。
- **2026-10-25 · [CaliMem: Search-Efficient Data Agent via Calibrated Memory](https://arxiv.org/abs/2610.34500)** — 数据整理策略执行前先预测结果，再以实测偏差校准记忆中的结论与适用条件，减少一次失败后过度概括；面向训练数据整理，不是企业问数框架。
- **2026-10-27 · [M4Bench: Evaluating Procedural Specification for Clinical EHR Derivation Agents](https://arxiv.org/abs/2610.37459)** — 用 28 个 EHR 派生任务检验时间窗、缺失规则与输出粒度。**部分一致性奖励与严格通过率采用不同口径，源数据有独立访问条件。** [NeurIPS 海报](https://neurips.cc/virtual/2026/poster/139625) · [公开脱敏证据](https://huggingface.co/datasets/hannesill/m4bench-evidence)
- **2026-11-03 · [VidUEU-Agent: A Data-Curation Agent for Multimodal Understanding, Editing, and Unified Tasks](https://arxiv.org/abs/2611.04418)** 🧪 — 视频过滤、信号挖掘、元数据构建与指令样本路由，再以训练反馈调整数据分布。**面向多模态训练数据整理，不是 BI 框架；规模与收益为论文自述，本轮仅核验论文。**

## 持续更新的产品与架构文档

- **Microsoft Fabric · [Data agent concepts](https://learn.microsoft.com/en-us/fabric/data-science/concept-data-agent)** — Orchestrator、OneLake 数据源、语义模型、Purview 策略与多 Agent 集成；2026-05 更新。
- **Microsoft Fabric · [Evaluate your data agent](https://learn.microsoft.com/fabric/data-science/evaluate-data-agent)** — SDK 化测试与质量评估；2026-09 更新。
- **Alibaba Cloud DMS · [Data Agent OpenAPI integration guide](https://www.alibabacloud.com/help/en/dms/data-agent-openapi-integration-guide)** — 核心抽象、API 调用流程和两类集成场景；2026-06 更新。
- **Alibaba Cloud DataWorks · [Data Agent 简介（中文）](https://help.aliyun.com/zh/dataworks/user-guide/new-data-agent)** — **2026-10-29 更新**，展开八层架构、Context Graph、Agent 管控、自动化、工作流与 IM；11 月 5 日复查，[英文版](https://www.alibabacloud.com/help/en/dataworks/user-guide/new-data-agent)现也标注 10 月 29 日并包含八层架构。本轮校正语言版本状态，不另算新资料。
- **Alibaba Cloud SLS · [DataAgent core concepts](https://www.alibabacloud.com/help/en/sls/sls-dataagent-core-concept)** — 三层 Context Model 结构；2026-09 更新。
- **Alibaba Cloud MaxCompute · [Multi-source, multi-engine DataAgent](https://www.alibabacloud.com/help/en/maxcompute/user-guide/multi-source-multi-engine-dataagent)** — 企业数据、对象文件和本地知识的联合分析；2026-10 更新。
- **Alibaba Cloud AnalyticDB · [Data Agent architecture](https://www.alibabacloud.com/help/en/analyticdb/analyticdb-for-postgresql/data-agent/)** — 四层整体架构与使用边界；2026-09 更新。

### 国际平台接入与实现细节

- **2026-08-28 更新 · Microsoft Learn · [Best practices for improving data agent query generation](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-configuration-best-practices)** — 将上下文落实到 Schema 选择、对象描述、跨表规则和查询示例，尤其适合借鉴表粒度、先聚合后连接、财年及单位说明。
- **2026-09-01 更新 · Microsoft Learn · [Add Fabric data agents to a Foundry agent with Fabric IQ (preview)](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-foundry-fabric-iq)** — 经 OneLake Catalog 发现多个领域数据 Agent，再由 Foundry 统一调用；包含跨 Agent 问题测试和长任务配置。
- **2026-09-04 更新 · Microsoft Learn · [Data agent as Model Context Protocol server](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-mcp-server)** — 把已发布数据 Agent 暴露为单个 MCP 工具，附 Python 和编辑器接入；重点关注工具描述与 Bearer token 认证。
- **2026-10-13 更新 · Microsoft Learn · [Fabric data agent runtime](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-runtime)** — 通过标准与预览运行时理解编排、路由和查询生成的发布边界，可借鉴升级验证、回归评测和生产变更流程。
- **2026-10-13 更新 · Google Cloud · [Data Engineering Agent API: Build data pipelines with an agent](https://docs.cloud.google.com/gemini/data-agents/data-engineering-agent/api-overview)** — 给出基于 A2A 的 Agent Card、流式与同步消息接口，可用于将数据工程 Agent 接入自有应用并处理权限和完成状态。
- **2026-10-16 更新 · Databricks Documentation · [Genie One MCP server](https://docs.databricks.com/aws/en/agents/mcp-tools/genie-mcp)** — 经 Unity Gateway 将 Genie 暴露为对话分析工具，按 Unity Catalog 权限访问数据并返回来源链接，适合研究具备业务语义的工具接口。
- **2026-10-20 更新 · Google Cloud · [Use the Colab Enterprise Data Science Agent with BigQuery](https://docs.cloud.google.com/bigquery/docs/colab-data-science-agent)** — 演示从 BigQuery 或 CSV 进入 Notebook 分析，覆盖探索、缺失值、预测与可视化，并可比较 SQL、DataFrames 和 PySpark 路径。
- **2026-10-20 更新 · Google Cloud · [Use the Data Engineering Agent to build and modify data pipelines](https://docs.cloud.google.com/bigquery/docs/data-engineering-agent-pipelines)** — 用自然语言生成和审阅 Dataform SQLX 流水线，包含预览与提示示例；明确区分生成代码、应用变更和执行流水线。
- **2026-10-23 更新 · Atlan AI Labs · [The FDE Playbook for Analytics Agents](https://analytics-playbook.atlan.com/)** — V4 实施手册，从封存黄金集到指标生成、按题检索、轨迹改进和发布门禁，附模板及故障排查；内部仓库评测与复合案例不能外推为独立生产证明。
- **2026-10-30 发布 · Hex · [Governed mode](https://learn.hex.tech/docs/agent-management/governed-mode)** — 按资产类型和状态引导 Agent 来源选择。**官方明确不是硬安全边界，不替代数仓或数据连接权限**；[独立发布记录](https://learn.hex.tech/changelog/2026-10-30)提供日期证据。

## 贡献与勘误

发现值得加入的原始资料，或已有条目的日期、链接、许可证、状态有误？可以[推荐资料或提交勘误](https://github.com/Pyramiding/awesome-data-agents/issues/new/choose)，中文和英文都欢迎；提交 Issue 不需要先编辑 JSON。

直接提交 PR 时，请同步涉及的 README 与机器索引字段。请提供原始 URL、可核验日期、资料类型、核心技术点，以及是否为产品方自述/议程/转载。完整收录标准与检查步骤见 [CONTRIBUTING.md](CONTRIBUTING.md)。

本仓提供资料索引、编辑归纳与工程评审模板，不代表对任何产品、论文结果或许可证状态的背书。链接内容与许可证可能变化，采用前请再次核验。

## 许可 / License

本仓库的原创文字、注释、资料的选择与编排，以及原创图示，采用 [Creative Commons Attribution 4.0 International（CC BY 4.0）](LICENSE) 许可，且仅限于贡献者有权授予的著作权及类似权利。允许转载、改编和商用；分享时须适当署名、附许可链接并说明是否修改。可署名为「Pyramiding 与贡献者，Awesome Data Agents」，并链接到[本仓库](https://github.com/Pyramiding/awesome-data-agents)。

外链文章、论文、代码、数据集和其他第三方材料仍适用各自的权利与许可；收录或引用不意味着本仓库授予其使用权。商标权不在本许可范围内。不受著作权或类似权利保护的材料，以及法律允许的例外使用，不受本许可新增限制。

Original text, annotations, selection and arrangement of resources, and original diagrams in this repository are licensed under [CC BY 4.0](LICENSE), only to the extent the contributors hold the relevant copyright and similar rights. You may share and adapt this material, including commercially, with appropriate attribution, a license link, and an indication of changes. Suggested attribution: “Pyramiding and contributors, Awesome Data Agents,” with a link to [this repository](https://github.com/Pyramiding/awesome-data-agents).

Linked articles, papers, code, datasets, and other third-party materials remain subject to their respective rights and licenses. Inclusion or citation does not grant rights to those materials. Trademark rights are not licensed. Material not protected by copyright or similar rights, and uses permitted by applicable exceptions or limitations, remain unaffected. See the [license summary](https://creativecommons.org/licenses/by/4.0/) and [full legal text](LICENSE).
