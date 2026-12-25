# Data Agent 公开分享导航

[返回总览](README.md) · [项目资料路线](PROJECT_GUIDE.md) · [机器索引](resources.json) · [更新记录](UPDATES.md)

**资料截止：2026-12-25。** 每条导读标明可访问的材料和建议关注的技术细节。阅读视频时，可优先使用已记录的时间点或文字实录。

[按问题找分享](#先按问题选择) · [多智能体协作与工具调用](#多智能体协作与工具调用) · [强化学习与轨迹优化](#强化学习与轨迹优化) · [DataFunTalk](#datafuntalk-讲义与图文实录) · [竞赛讲义与回放](#竞赛讲义与回放) · [公开实录与幻灯片](#公开实录与幻灯片)

## 先按问题选择

| 想解决的问题 | 建议先读 | 接着做什么 |
|---|---|---|
| Data Agent 到底覆盖哪些数据工作？ | SIGMOD 教程讲义 | 对照本仓的上下文、执行、验证与运营四个工程轴，明确系统范围 |
| 企业问数怎样演进到多步分析？ | Shopee 全文实录 | 对照项目的上下文组织、执行隔离与评测，找出与自己场景相同的约束 |
| 怎样识别“SQL 能跑，分析却错了”？ | Catch 7 AI Analysis Mistakes | 把粒度、完整时间窗和来源对账转成可以失败的验收问题 |
| 怎样把判断与证据留给下一次任务？ | Build 3 AI Harnesses | 为一个指标写定义、检查与证据记录，再实现实际生效的门禁和失效检查 |
| 怎样让上下文成为团队可维护的资产？ | Atlan Context Conference | 区分已确认指标、推断、人工审核与版本变更 |
| 怎样开始配置一个托管分析 Agent？ | 火山引擎培训页 + 对应版本文档 | 先核对版本形态、可检索资产和工具开关，再验证实际调用身份 |

## 多智能体协作与工具调用

| 公开材料 | 具体看什么 |
|---|---|
| [MACT 会议视频](https://aclanthology.org/2025.findings-naacl.54.mp4) · [论文](https://aclanthology.org/2025.findings-naacl.54/) · [样例](https://github.com/boschresearch/MACT/blob/1aeba16eaa0ae33e1e9d10596cf05bb684279ef7/datasets_examples/tat.jsonl) | 把规划者选择动作和编程者执行动作分开记录，检查每次追加调用的依据 |
| [KDD Cup 讲义与回放](https://dataagent.top/presentations) · [美团复盘](https://tech.meituan.com/2026/08/13/KDD-2026-meituan-papers.html) · [冠军方案运行说明](https://github.com/zhezh/kddcup2026_champion/blob/bdc874fc4260e3565ae0dce041728fdf5b376709/README.md) | 对照视频理解、文档处理与 SQL / Python 工具的分工，区分单题协作和多题并发 |
| [瑶池执行校验](https://developer.aliyun.com/article/1710941) · [AIDBS 追问](https://developer.aliyun.com/article/1795563) · [TCDataAgent 并行检索](https://developer.cloud.tencent.com/article/2757873) | 三篇中文工程文章。重点看追问何时让计划失效、不同来源的结果由谁复核 |
| [Databricks 预测工作流](https://www.databricks.com/blog/what-happened-what-will-happen) · [评分源码](https://github.com/databricks-industry-solutions/tabpfn-databricks/blob/8ce39d6fc6ca432703e763f934a1c45083c6a757/agent/multiagent/agent_server/evaluate_e2e.py) | 将文章中的流程与评分条件一一对照，再试[五条合成轨迹](reproductions/agent-coordination.md) |

[专题导读](AGENT_COORDINATION.md) · [按协作机制筛选](https://pyramiding.github.io/awesome-data-agents/?topic=coordination#library)

## 强化学习与轨迹优化

[专题导读与代码](AGENT_TRAINING.md) · [网页筛选](https://pyramiding.github.io/awesome-data-agents/?topic=training#library)

| 想解决的问题 | 一手资料 | 阅读提示 |
| --- | --- | --- |
| 如何重放一条新的 SQL？ | [AWS × Zuora 技术文章](https://aws.amazon.com/blogs/machine-learning/zuora-closes-the-agent-optimization-loop-turning-production-traces-for-agentic-rl-with-amazon-bedrock-agentcore-and-amazon-sagemaker-ai/) | 区分录制的工具响应、冻结的数据库和线上影子评测。 |
| 有了执行反馈还要核对什么？ | [Thinking Machines 与 ReViSQL 团队](https://thinkingmachines.ai/news/putting-task-expertise-into-rl/) | 查看参考 SQL、问题与外部证据的修订，再读训练配置。 |
| 多条有效轨迹如何取舍？ | [PRISM-DS](https://www.snowflake.com/en/blog/engineering/dare-bench-llm-data-science-workflows/) · [HybridResearcher](https://www.snowflake.com/en/blog/engineering/hybridresearcher-deep-research-agents/) | 分开看监督样本筛选和强化学习时的提前终止。 |
| 哪些步骤应参与训练？ | [MTSQL-R1](https://aclanthology.org/2026.acl-long.1563/) · [Mixture-of-Minds](https://aclanthology.org/2026.acl-long.112/) · [ForeAgent](https://aclanthology.org/2026.acl-long.182/) | ACL 论文页附官方视频入口，分别关注逐轮反馈、分阶段训练和执行前优选。 |
| 国内有哪些相关交流？ | [福州大学报告通知](https://ccds.fzu.edu.cn/info/1150/11664.htm) | 2026-04-02，京东智能城市研究院潘哲逸。仅有议程与摘要。 |

## DataFunTalk 讲义与图文实录

| 分享 | 可访问材料 | 工程阅读重点 |
|---|---|---|
| 2025-03-14 · 王昊奋 · KG+LLM 协同 | [同济实验室公开原始讲义（37 页 PDF）](https://tongji-kgllm.github.io/assets/talks/DataFun_Summit2025.pdf) | 作为语义与知识上下文的背景阅读。第 30 页起介绍如何用问答反馈补充知识。 |
| 2026-04-09 · 小红书、观远、蚂蚁 · 从 ChatBI 到 DataAgent | [观远发布的直播图文整理](https://www.guandata.com/blogdetail/agent-harness) | 对照语义缓存、Cube 和业务本体，检查指标口径、权限与回归。 |
| 2026-01-17 · 赵恒 · 开源 Data Engineering Agent 的成长之路 | [官方议程](https://www.bagevent.com/event/9095910/p/568393) · [可读图文（署名转载）](https://www.6aiq.com/article/kai-yuan-data-engineering-agent-de-cheng-zhang-zhi-lu-1779030464166) | 看表结构、历史 SQL 和语义上下文如何进入 Datus 的交互式工作流。 |
| 2026-10-24 · 网易智企 · 数据平台 AI Native 改造 | [讲者团队公开实录](https://www.cnblogs.com/163yun/articles/23555859) | 结合冷表治理与问数检查依赖证据、查询 DSL 权限和错例回流。 |

赵恒场次的 DataFunTalk 原文在核验环境返回 403，表中提供可读的署名转载。云器 DACon 会后文章可直接阅读，完整讲义需扫码领取。 [云器会后原文](https://www.yunqi.tech/resource/blogs/dacon-ai-lakehouse) · [网页版 DataFunTalk 筛选](https://pyramiding.github.io/awesome-data-agents/?type=talk&tag=datafuntalk#library)

## 竞赛讲义与回放

KDD Cup 2026 官方档案提供 8 套原始讲义及全场回放。可并排读 TorchTensor 的执行与校验、NV Data Explorer 对工具集的取舍，以及 Olympus 的验证流程。 [官方讲义与回放](https://dataagent.top/presentations)

## 11 月工程分享补录

| 日期与材料 | 可访问入口 | 工程阅读重点 |
|---|---|---|
| 2026-11-25 · 网易云音乐 · Doris Summit 查询治理 | [大会技术整理稿与架构图](https://www.selectdb.com/blog/netease-cloud-music-apache-doris-ai-query-governance) | 检查 Agent SQL 的执行前授权、执行中限流与审计。 |
| 2026-11-10 · 本体建模与 GMV 异常 · 中文录屏 | [发布方视频与带时间戳的机器转写](https://developer.cloud.tencent.com/video/88586) | 从 24 分钟看本体映射和收入下钻，从 30:14 看异常工作流。 |
| 2026-11-09 · 巴黎 Meetup · 五个分析 Agent 回放 | [主办方复盘、公开回放与分段导航](https://getnao.io/blog/agentic-analytics-meetup-paris-shark-tank/) · [nao Labs 官方完整回放（含分段）](https://www.youtube.com/watch?v=FR4SBJdAxkk) · [11 月 4 日活动页](https://luma.com/c9vvmfmk) | 从 17:52 看 GitGuardian 的 MCP 工具范围，45:17 看 Hostaway 的指标层，59:00 看 Data Culture 的上线评测。 |
| 2026-11-03 · Dataracity · Fabric 语义模型前后对照 | [创作者公开教程视频](https://www.youtube.com/watch?v=1oPGjC1dP-4) | 从 3:30 看 AdventureWorks 基线，10:43 用同一组问题对照模式精简和已验证答案。 |

本表核对了整理稿、视频入口和可读转写。腾讯云字幕为机器生成，术语和数值以视频为准。完整播放仍待逐段核验。

## 11 月 30 日补录的实录、回放与讲义

| 原始日期 | 分享与材料 | 跟做时看什么 |
|---|---|---|
| 2026-11-27 · 讲义公开 | [DynUG 会场讲义（挪威语，30 页）](https://www.dynug.no/wp-content/uploads/2026/11/1-Dynug-hostkonferanse-2026-Claude-som-analyseverktoy-i-Fabric.pdf) | 11 月 25 日场次。第 20–24 页展示如何用 Modeling MCP 补语义模型元数据，把数值查询交给预算指标、原因追问交给预算提案原文。 |
| 2026-10-01 · 场次 | [MotherDuck · 官方视频](https://www.youtube.com/watch?v=Z7zt59iJz9g) · [带时间戳实录](https://motherduck.com/videos/build-a-data-agent-workshop/) | 对照 Data Chat Mini 的 MCP 工具白名单、只读连接及图表输出，再看同一后端怎样接入 Slack。 |
| 2026-09-11 · 场次 | [Manychat · PyData 场次](https://pretalx.com/pydata-amsterdam2026/talk/BANDQK/) · [官方回放](https://www.youtube.com/watch?v=IXmZU7GHFy4) · [团队架构文章](https://medium.com/manychat-engineering/answers-you-can-question-how-we-built-an-analytics-agent-you-can-verify-f34c1bbd6fd4) | 把问答所用口径、SQL 和数据来源连起来看，再看 CI 如何检查过期元数据。 |

已核对讲义全文、文字实录及回放入口。MotherDuck 实录页直连返回 502。MotherDuck 和 PyData 官方视频页可打开，播放器在核验环境要求登录，起播待核验。DynUG 讲义也作为 Microsoft 参考实现的配套资料收录。 [讲义发布时间](https://www.dynug.no/wp-json/wp/v2/media/7196)

## 海外工程分享

| 日期依据 | 分享 | 可访问材料 | 阅读重点 |
|---|---|---|---|
| 2026-08-26 · 实录发布 | Thales InFlight Experience | [完整实录与视频章节](https://answers.databricks.com/ai-agents-at-scale-thales-transformed-ife-databricks-genie-CKWj85NUA1Y) · [官方视频](https://www.youtube.com/watch?v=CKWj85NUA1Y) | 12:30 开始看工具路由，18:22 看航司间的隔离和身份传递。 |
| 2026-08-26 · 实录发布 | Singapore CPF Board · AskPorto | [完整实录与视频章节](https://answers.databricks.com/askporto-building-intelligent-data-analytics-databricks-genie-N4E0DPd66JQ) · [官方视频](https://www.youtube.com/watch?v=N4E0DPd66JQ) | 19:09 的领域路由与 24:32 的代用户授权可连在一起读。 |
| 2026-09-17 · 场次 | Junya Morita · Recruit Co. | [dbt Summit 按需页](https://www.getdbt.com/dbt-summit/on-demand/beyond-semantic-models-domain-context-as-code-for-high-accuracy-text-to-sql) · [场次视频](https://www.youtube.com/watch?v=4gFcivfHR3A) | 对照同名埋点导致的错答，检查 YAML、日志代码和 QA 如何随功能一起上线。 |

两份逐字稿正文、会议页面和视频入口已核对，完整播放待核验。

## 国内工程分享

| 日期依据 | 分享 | 可访问材料 | 阅读重点 |
|---|---|---|---|
| 2026-11-05 · 实录发布 | 蒋鸿翔 · 网易智企·数帆 | [DACon 文字实录](https://www.cnblogs.com/163yun/articles/23555859) | 看冷表治理怎样形成建议，值班诊断怎样取证，再对照知数 DataAgent 的口径与权限。 |
| 2026-10-20 · 活动 | 镜舟 MIP 发布会 | [官方分场回放页](https://mirrorship.ai/zh/events/mip-launch) · [架构图与演示复盘](https://mirrorship.ai/zh/blog/introducing-mip-enterprise-ai-analytics) | 先读架构与产品演示场。官网标注五场可观看，完整播放待核验，讲义下载需表单。 |
| 2026-09-22 · 整理稿发布 | 崔京 · 金山岭 CAIO 峰会 | [讲者团队整理稿与配图](https://www.asktable.com/zh-CN/blog/2026-09-22/see-first-decide-ai-data-insights-foundation) | 从中国铝业采购问数案例理解现有平台接入、指标定义与岗位权限。 |

## 11 月 20 日新增的视频与议程

| 日期依据 | 分享 | 可访问材料 | 阅读重点 |
|---|---|---|---|
| 2026-11-20 · 视频发布（上海时间） | OpenAI · Data Agent 系列 | [插件概览](https://www.youtube.com/watch?v=KrlfehIapEA) · [团队数据接入](https://www.youtube.com/watch?v=oJIuz3AFfEQ) · [业务问数](https://www.youtube.com/watch?v=JEgTn37Sk50) | 先看管理员控制接入，再看分析人员如何追问和核查来源。工作区接入细节见[官方说明](https://help.openai.com/en/articles/20001518-using-the-data-plugin-in-chatgpt-work-and-codex)。 |
| 2026-11-20 · 议程公布 | AskTable、阿里云、枢行数据、中国人民大学 · 成都场 | [主办方议程](https://www.asktable.com/zh-CN/blog/2026-11-20/chengdu-enterprise-data-agent-event-2026) | 议程安排在 11 月 27 日。按场次查企业级数据分析智能体、AIDBS 与本体协作，11 月 30 日复查可读材料为议程。 |

三集视频的标题、发布者与日期已通过 OpenAI 官方频道核对，完整播放待核验。

## 11 月新增的复盘、回放入口与议程

| 日期依据 | 讲者 / 场次 | 已核验的材料 | 建议关注 |
|---|---|---|---|
| 2026-11-18 · 复盘发布 | 许继良，正泰集团 / Doris Summit | [SelectDB 官网复盘](https://www.selectdb.com/blog/chint-selectdb-ai-agent-vector-search-practice) · [大会 10 月 21–22 日总览](https://www.selectdb.com/blog/apache-doris-summit-2026-agentic-ai-md) | 先读第 4 节。对照应用服务按权限获取数据、临时 DuckDB 承载结果集、Agent 执行分析三段边界。 |
| 2026-11-15 · 复盘发布 | Robert Sahlin，Data & AI Stockholm Summit | [讲者复盘](https://robertsahlin.substack.com/p/building-data-platforms-by-for-and) · [演讲视频页](https://www.youtube.com/watch?v=MTWM-xFE4b0) · [大会 10 月 14 日议程](https://dataaistockholm.com/summit) | 从上游数据故障的案例读起，看看 Agent 如何获知一张表虽可查却已过时。 |
| 2026-11-14 · 场次 | 刘镔辉，COSCon'26 / Datastrato | [官方议程](https://www.bagevent.com/event/coscon26)，16:00–16:30。已确认讲者与提纲，讲义、实录及回放待核验。 | 用 GMV 下滑案例梳理跨源数据发现、口径、查询前校验和错误回归问题。 |
| 2026-11-11 · 美洲首场 | Ali Ghodsi、Greg Brockman，Databricks DATA + AI LIVE | [按需页](https://www.databricks.com/resources/webinar/context-is-just-the-beginning) · [官方视频页](https://www.youtube.com/watch?v=BsVfRCNI8IY) · [各场次安排](https://community.databricks.com/t5/learning-events/data-ai-live-context-is-just-the-beginning-meet-your-data-smart/ec-p/174147) | 看销售表现和 AI 支出示例怎样结合企业语境推进工作，再对照 [Genie Ontology 架构说明](https://www.databricks.com/blog/announcing-ga-genie-ontology)。 |

表中两篇复盘正文可读。两条回放的完整播放待核验。

## 公开实录与幻灯片

下表沿用 11 月 5 日补录时的材料核验记录。

| 日期依据 | 分享 | 已确认的材料 | 建议关注 |
|---|---|---|---|
| 2026-05-26 · 发布 | Open Data Circle · [Data Agents Need an Agent-facing Data Plane](https://speakerdeck.com/opendatacircle/data-agents-need-an-agent-facing-data-plane) | 幻灯片页；本轮直接请求超时，另经原站页面读取确认 | 将数据面、权限和观测作为 Agent 接入的一部分，而不只关注模型调用 |
| 2026-06-03 · 教程日期 | SIGMOD · [Data Agents 教程讲义](https://2026.sigmod.org/slides/DataAgents-SIGMOD2026.pdf) | PDF，沿用既有收录；文件较大，本轮响应头正常，完整下载超时 | 自治分级与数据生命周期；分级本身不等于生产验收结论 |
| 2026-07-10 · 发布 | Paras Doshi · [Catch 7 AI Analysis Mistakes Before They Drive Decisions](https://www.insightextractor.com/p/maven-session-slide-deck-download) | [18 页 PDF](https://www.insightextractor.com/api/v1/file/162a46cb-90f0-42da-9c25-6bde530522be.pdf) | 指标定义、粒度、时期覆盖与来源对账；案例数字是虚构教学数据，不能当作项目实测 |
| 2026-07-14 · 实录发布 | Shopee / InfoQ · [从 AI 取数到智能分析：企业级数据 Agent 的多阶段演进与工程化落地](https://www.infoq.cn/article/LfO7mzdhxMWTtICFuTNb) | 实录正文可读取；本轮直接请求受限（451）；原 QCon 北京场次在 4 月 | 从链路到多阶段编排，结合 File-as-Context、Sandbox、Skills 与评测运营 |
| 2026-07-16 · 发布 | Paras Doshi · [Build 3 AI Harnesses for Trustworthy Analytics](https://www.insightextractor.com/p/session-slide-and-recording-build) | [15 页 PDF](https://www.insightextractor.com/api/v1/file/c04ec353-b782-4432-b631-1a0d42353cbb.pdf) | 上下文、校验、证据复用的文件布局；示例 hook 只是提醒，证据失效条件仍需实际实现 |
| 2026-10-28 · 场次日期 | Atlan · [The Post-AI Data Stack: A blueprint for analytics agents](https://atlan.com/context-conference/post-ai-data-stack/) | 36:55 视频与可定位逐字稿，沿用 11 月 2 日核验 | 指标、Ontology、Skills 的分工，以及人工审核和迭代评测；客户数字属于分享方经验 |

两份 Paras Doshi 发布页都提到录像，本轮只核验了可读讲义，不据页面标题宣称录像已完整验证。保留作者原始页面与 PDF 链接，便于材料更新后继续定位。

## 官方视频入口与带领取条件的材料

| 日期 | 入口 | 本轮或既有核验边界 | 配套阅读 |
|---|---|---|---|
| 2026-08-20 | 火山引擎 VeDI · [分析洞察快速入门-04 搭建流程概览](https://developer.volcengine.com/videos/7566240392669528073) | 11 月 5 日核验官方页面、发布元数据与简介。完整播放及逐字稿待核验 | [3.21 系列文档](https://docs.volcengine.com/docs/data-agent-private/v3-21-0?lang=zh)，版本形态和参数以实际安装版本为准 |
| 2026-10-27 | 云器科技 · [DACon 北京会后复盘](https://www.yunqi.tech/resource/blogs/dacon-ai-lakehouse) | 正文复盘可读；完整 PPT 需扫码小程序，沿用既有访问限制 | [Semantic View 技术文章](https://www.yunqi.tech/resource/blogs/semantic-view-ai-agent) |

## 只有议程时怎样使用

[QCon 上海与 DACon 北京的待核验场次](README.md#会议议程与公开材料核验)可以用来了解选题和讲者，但仍保留 `agenda`。找到具体场次的可读实录、幻灯片或回放后再补材料，不以“大会已结束”代替材料核验。

维护时同时保存三种日期：**场次发生日期、实录/视频发布日期、本仓核验日期**。同一场分享的材料晚于大会公开时，不能将它们混成一个发布时间。

## 把分享转成一次工程检查

1. 先写出分享解决的约束，例如业务口径不一致、上下文丢失、长任务失败或工具权限过宽。
2. 在 [项目资料路线](PROJECT_GUIDE.md) 中找到对应机制，核对当前版本是否已经实现，还是仅有设计或路线图。
3. 为该机制写一个会失败的例子，例如改变时间范围、引入一对多关联或撤销某个资源权限。
4. 保存查询、结果、使用的定义和失败时的处理过程；有实际运行证据后，再填入自己的验收记录。

这份导航提供阅读与检查顺序，未替读者执行项目部署或复现分享中的效果。
