# Awesome Data Agents · 2026

**[打开网页版 →](https://pyramiding.github.io/awesome-data-agents/)** · [论文与评测](PAPERS.md) · [项目资料路线](PROJECT_GUIDE.md) · [公开分享导航](TALKS.md) · [增量更新记录](UPDATES.md)

一份面向 Data Agent 工程决策的公开资料索引。沿作者、项目和大会原文，读懂系统如何取数、执行、验证，以及怎样把结果交付给人。

A source-checked guide to Data Agent architectures, implementations, benchmarks, and production practices. Chinese notes, original-language sources.

**362 条资料** · `88` 架构与实践 · `40` 公开实现 · `45` 分享与议程 · `125` 研究 · `35` 持续文档 · `29` 评测

**资料截止：2026-12-01（Asia/Shanghai）** · [收录方法](METHODOLOGY.md) · [机器可读索引](resources.json)

![Data Agent 原创系统参考图：跨层控制面约束身份、策略、预算审批与审计；Know 组织元数据、指标语义、血缘和已审核记忆；Act 通过任务 DAG、检查点及 SQL/Python/API 沙箱执行并观察；Prove 分别检查执行、数据与业务语义，附带来源、查询和限制，证据不足则澄清或升级；轨迹经评测、人工审核后形成获准的改进。](data-agent-system-map-v2.png)

*原创工程参考图。治理约束贯穿上下文、工具执行与分层验证，运行轨迹经评测和人工审核后进入改进流程。*

<a name="按目标阅读"></a>

## 从这里开始 · Start here

| 你想做什么 | 建议入口 |
| --- | --- |
| 建立全景认识 | [先看结论](#先看结论) · [2026 十个起点](#2026-十个起点) |
| 设计或评审 Data Agent | [参考架构与工作流](#一眼看懂-data-agent) · [交付成熟度](#交付成熟度从会回答到可托付) · [设计评审模板](DESIGN_REVIEW.md) |
| 选项目或跟做实现 | [项目资料路线](PROJECT_GUIDE.md) · [实现选型快表](#选型快表) |
| 看公开分享与工程案例 | [分享导航](TALKS.md) · [国内案例](#国内工程案例与项目文档) · [海外案例](#海外工程案例与项目文档) |
| 找论文、数据与复现 | [论文目录](PAPERS.md) · [本仓实跑](#论文筛选与本仓实跑) · [Benchmark 选择指南](#benchmark-选择指南) |
| 看竞赛题目和赛后方案 | [KDD Cup 与阿里云天池](#竞赛与赛后方案) |
| 回查收录批次 | [更新记录与网页版批次链接](UPDATES.md) |

## 先看结论

以下判断来自本仓对 2026 年公开材料的归纳。

1. **给业务上下文设负责人。** 表结构、指标口径、血缘、历史 SQL 和新鲜度共同约束答案。按问题装配上下文，并设置版本与更新责任。 [OpenAI](https://openai.com/index/inside-our-in-house-data-agent/) · [Anthropic](https://claude.com/resources/articles/how-anthropic-enables-self-service-data-analytics-with-claude) · [Snowflake](https://www.snowflake.com/en/blog/agent-context-layer-trustworthy-data-agents/)
2. **执行约束与验证都要落在工具上。** 通过语义层限制粒度、关联和 fan-out，分别检查查询执行、数据结果和业务语义。保留查询、来源及限制。
3. **上线评测覆盖轨迹和边界。** 用实际任务单独衡量证据、拒答、权限、成本与时延。先完成单 Agent 的执行与验证闭环，能确认并行探索、分工或隔离的收益时再拆为多个 Agent。 [Hex](https://hex.tech/blog/evaluate-data-agents/) · [DAB](https://arxiv.org/abs/2603.20576) · [ClickHouse](https://clickhouse.com/blog/agentic-analytics-benchmark-data-agent-mnist)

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

## 工程实践与公开分享

按问题选择一篇架构、一份实现和一个可检查的结果，再用 [设计评审模板](DESIGN_REVIEW.md) 把它们转成验收项。[实录、回放和幻灯片](TALKS.md) · [按任务选择项目](PROJECT_GUIDE.md#按任务选择起点)

<a name="中文与国内实践"></a>
<a name="已公开材料"></a>

### 国内工程案例与项目文档

- **可信问数与结果对账。** 对照中文实录的指标、粒度和证据引用。 [Shopee 全文实录](https://www.infoq.cn/article/LfO7mzdhxMWTtICFuTNb) · [镜舟架构与分场回放](https://mirrorship.ai/zh/events/mip-launch)
- **业务治理与运行时。** 读取冷表下线建议、岗位工具权限和运行审计。 [网易智企 DACon 实录](https://www.cnblogs.com/163yun/articles/23555859) · [腾讯 DataBuddy Runtime](https://developer.cloud.tencent.cn/article/2735067)
- **验收条款。** 从团体标准征求意见稿提取溯源、任务恢复和人工干预检查项。 [征求意见稿](https://www.isc.org.cn//profile//2026/11/04/ba0151d7-1449-443f-a906-728138495601.pdf) · [官方通知](https://www.isc.org.cn/article/30968611055464448.html)

[国内工程专题批次 · 10 条](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-21-china-engineering-enrichment#library) · [国内项目文档路线](PROJECT_GUIDE.md#国内项目文档阅读路线)

### 海外工程案例与项目文档

- **语义口径的维护。** 追踪领域负责人审核、样例失效和查询来源。 [Spotify Vedder](https://engineering.atspotify.com/2026/6/encoding-your-domain-expert-the-context-layer-behind-spotifys-data-assistant) · [DoorDash Vera](https://careersatdoordash.com/blog/inside-vera-doordashs-data-agent/)
- **权限和运行证据。** 比较终端用户身份、查询预算、部署隔离和审计。 [Thales 实录](https://answers.databricks.com/ai-agents-at-scale-thales-transformed-ife-databricks-genie-CKWj85NUA1Y) · [CPF Board AskPorto 实录](https://answers.databricks.com/askporto-building-intelligent-data-analytics-databricks-genie-N4E0DPd66JQ) · [incident.io](https://incident.io/blog/agentic-data-analyst-pt-i)
- **发布前评测。** 给工具规则设计正反样本，再对照候选版本与现网基线。 [Pinterest 评测](https://medium.com/pinterest-engineering/how-pinterest-improved-analytics-agent-compliance-with-loop-engineering-d3c52d0abaa2) · [Snowflake Agent 版本评测](https://docs.snowflake.com/en/developer-guide/cortex-ai-cookbook/agent-evaluations)

[海外工程专题批次 · 13 条](https://pyramiding.github.io/awesome-data-agents/?batch=2026-11-21-international-engineering-enrichment#library) · [海外项目文档路线](PROJECT_GUIDE.md#海外项目文档阅读路线)

### 国际资料导航

| 工程问题 | 建议先读 |
| --- | --- |
| 如何限定数据工程 Agent 的验证范围 | [dbt Wizard Harness](https://docs.getdbt.com/blog/wizard-agent-harness) · [dbt Agent Skills](https://docs.getdbt.com/blog/dbt-agent-skills) |
| 怎样设计分析工具和持久状态 | [Cube Analytics Harness](https://cube.dev/blog/building-an-agentic-analytics-harness) · [Preset 生产化拆解](https://preset.io/blog/preset-chatbot-technical-deep-dive/) |
| 如何维护业务上下文并回归其收益 | [Hex 上下文建议](https://hex.tech/blog/introducing-context-suggestions/) · [MotherDuck 仓内上下文](https://motherduck.com/blog/context-belongs-in-the-warehouse/) · [Xorq 配对实验](https://xorq.dev/blog/orientation-over-reasoning/) |
| 怎样保留用户身份和工具访问证据 | [AWS 身份传播](https://aws.amazon.com/blogs/security/identity-aware-ai-data-agents-with-aws-lake-formation-and-trusted-identity-propagation/) · [Genie MCP](https://docs.databricks.com/aws/en/agents/mcp-tools/genie-mcp) |

### DataFunTalk 讲义与图文实录

从讲者公开的图谱讲义，到小红书、观远和 Datus 的问数与数据工程实践，按原始 PDF、图文整理和领取条件选读。 [分享导航](TALKS.md#datafuntalk-讲义与图文实录) · [网页版筛选](https://pyramiding.github.io/awesome-data-agents/?type=talk&tag=datafuntalk#library)

### 会议议程与公开材料核验

QCon 上海与 DACon 北京的部分场次仍按 11 月 2 日的记录标为 `agenda`。议程可用于核对选题与讲者，完整录像、实录或幻灯片按具体场次核验。 [QCon 上海专题](https://qcon.infoq.cn/2026/shanghai/track/1976) · [DACon 北京议程](https://www.bagevent.com/event/9196611) · [11 月 2 日议程复查](UPDATES.md#2026-11-02)

## 开源实现与公开源码

### 选型快表

先按部署目标选起点，再核对对应版本、运行环境和许可证。 [项目路线与采用条件](PROJECT_GUIDE.md) · [网页版公开实现](https://pyramiding.github.io/awesome-data-agents/?type=open-source#library)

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

[11 月补录的固定项目启动路线](PROJECT_GUIDE.md#11-月专题补录的启动路线) · [可跟做的实现与样例](PROJECT_GUIDE.md#本轮可跟做的实现) · [托管平台官方教程](PROJECT_GUIDE.md#托管平台沿官方教程复现)

<a name="持续更新的产品与架构文档"></a>
<a name="国际平台接入与实现细节"></a>

从 [网页版技术文档](https://pyramiding.github.io/awesome-data-agents/?type=living-doc#library) 查官方接入、权限、运行时与评测说明。

## 论文与评测

[论文目录](PAPERS.md) 汇总 125 条研究，提供出版入口、作者工件、公开数据与复现条件。可在 [网页版筛选论文](https://pyramiding.github.io/awesome-data-agents/?type=research#library) 按会议、届次和证据范围查找。

### 学术会议论文

<a name="sigmod-vldb-论文"></a>
<a name="cidr-edbt-dasfaa-论文"></a>
<a name="naacl-eacl-coling-论文"></a>
<a name="sigir-cikm-wsdm-论文"></a>
<a name="aaai-ijcai-icde-论文"></a>
<a name="kdd-neurips-www-论文"></a>
<a name="icml-等会议"></a>

[SIGMOD / VLDB](PAPERS.md#sigmod-vldb-论文) · [CIDR / EDBT / DASFAA](PAPERS.md#cidr-edbt-dasfaa-论文) · [NAACL / EACL / COLING](PAPERS.md#naacl-eacl-coling-论文) · [SIGIR / CIKM / WSDM](PAPERS.md#sigir-cikm-wsdm-论文) · [AAAI / IJCAI / ICDE](PAPERS.md#aaai-ijcai-icde-论文) · [KDD / NeurIPS / WWW](PAPERS.md#kdd-neurips-www-论文) · [ICML 等会议](PAPERS.md#icml-等会议)

### 附代码与数据的论文

<a name="11-月论文补录"></a>

[公开代码与数据入口](PAPERS.md#附代码与数据的论文) · [11 月论文补录](PAPERS.md#11-月论文补录) · [其他研究资料](PAPERS.md#其他研究资料)

### 论文筛选与本仓实跑

三份本仓运行记录包含固定版本、命令、实际输出和覆盖范围。 [PrepBench 评测输入](reproductions/prepbench.md) · [AutoDDG 本地描述生成](reproductions/autoddg.md) · [QuWARTS 文档抽取与查询](reproductions/quwarts.md) · [网页版样例筛选](https://pyramiding.github.io/awesome-data-agents/?type=research&verification=sample-run#library)

### 竞赛与赛后方案

- **KDD Cup 2026** 用多模态工作区测端到端数据分析。可对照赛规、最终榜单、DataSpace 任务和 8 套官方赛后讲义。 [赛规](https://dataagent.top/rules) · [最终榜单](https://dataagent.top/leaderboard) · [讲义与回放](https://dataagent.top/presentations)
- **阿里云天池** 按能力选题。DeepSearch 看多步检索，AFAC 看长文档问答和多模态研报，早期 NL2SQL 看中文取数。 [赛题与方案入口](https://pyramiding.github.io/awesome-data-agents/?type=evaluation&tag=competition#library)

### Benchmark 选择指南

| 你想验证什么 | 可先看 | 主要信号 | 使用时注意 |
|---|---|---|---|
| 数据模型变更与管道修复 | [ADE-bench](https://github.com/dbt-labs/ade-bench) | dbt 项目、真实数据、隔离容器和测试 | 固定任务/工具/引擎版本，联合记录成本和运行时 |
| 企业异构数据库问答 | [DAB](https://arxiv.org/abs/2603.20576) | 真实企业任务、端到端分析能力 | 以最新版任务和榜单为准，避免混用早期规模 |
| 跨领域技能覆盖 | [AgenticDataBench](https://arxiv.org/abs/2607.01647) | 领域与细粒度 Skill 标签 | 适合定位能力缺口，不等于你的生产分布 |
| 多模态工作区分析 | [DataSpace](https://arxiv.org/abs/2608.03451) | 六种模态、确定性表格评测 | 需同时评估检索、执行和最终产物 |
| 端到端数据工程 | [DataClawEval](https://arxiv.org/abs/2607.28033) · [作者代码](https://github.com/Dicemy/DataClawEval) | PySpark、MySQL、HiveSQL、Presto/Trino、FlinkSQL | 关注环境复现、依赖与执行副作用 |
| 生产分析问题的成本质量权衡 | [ClickHouse Agentic Analytics Benchmark](https://clickhouse.com/blog/agentic-analytics-benchmark-data-agent-mnist) | 通过率、成本、时延与轮次预算 | 模型和工具配置会显著影响横向比较 |

## 增量更新

[查看完整更新记录](UPDATES.md)。每个资料批次都有固定的网页版链接。早期批次和纯证据更新也可从对应链接回查。 [本批竞赛与 DataFunTalk 分享](https://pyramiding.github.io/awesome-data-agents/?batch=2026-12-01-contests-and-datafun#library)

<a name="11-月工程落地与开源实现补录"></a>
<a name="2026-11-30可跟做的工程分享与开源实现"></a>
<a name="2026-11-25增量更新"></a>
<a name="2026-11-21增量更新"></a>
<a name="2026-11-20增量更新"></a>
<a name="2026-11-06重点项目证据复核"></a>
<a name="2026-11-05技术文档项目路线与公开分享"></a>

<details>
<summary>此前的专题和更新入口</summary>

[11 月工程实践补录](UPDATES.md#11-月工程落地与开源实现补录) · [11 月 30 日工程增量](UPDATES.md#2026-11-30可跟做的工程分享与开源实现) · [11 月 25 日增量](UPDATES.md#2026-11-25增量更新) · [11 月 21 日增量](UPDATES.md#2026-11-21公开分享技术博客与项目文档) · [11 月 20 日增量](UPDATES.md#2026-11-20技术博客与公开分享) · [11 月 6 日证据复核](UPDATES.md#2026-11-06六个项目证据复核与自动校验) · [11 月 5 日项目文档与分享](UPDATES.md#2026-11-05项目技术文档与公开分享扩充)

</details>

## 贡献与勘误

发现值得加入的原始资料，或已有条目的日期、链接、许可证、状态有误？可以[推荐资料或提交勘误](https://github.com/Pyramiding/awesome-data-agents/issues/new/choose)，中文和英文都欢迎；提交 Issue 不需要先编辑 JSON。

提交资料 PR 时，请更新 [机器可读索引](resources.json)，提供原始 URL、可核验日期、资料类型、核心技术点和证据边界。论文目录从索引生成。 [贡献指南](CONTRIBUTING.md) · [网页版与生成流程](WEB.md)

本仓提供资料索引、编辑归纳与工程评审模板，不代表对任何产品、论文结果或许可证状态的背书。链接内容与许可证可能变化，采用前请再次核验。

## 许可 / License

本仓库的原创文字、注释、资料的选择与编排，以及原创图示，采用 [Creative Commons Attribution 4.0 International（CC BY 4.0）](LICENSE) 许可，且仅限于贡献者有权授予的著作权及类似权利。允许转载、改编和商用；分享时须适当署名、附许可链接并说明是否修改。可署名为「Pyramiding 与贡献者，Awesome Data Agents」，并链接到[本仓库](https://github.com/Pyramiding/awesome-data-agents)。

外链文章、论文、代码、数据集和其他第三方材料仍适用各自的权利与许可；收录或引用不意味着本仓库授予其使用权。商标权不在本许可范围内。不受著作权或类似权利保护的材料，以及法律允许的例外使用，不受本许可新增限制。

Original text, annotations, selection and arrangement of resources, and original diagrams in this repository are licensed under [CC BY 4.0](LICENSE), only to the extent the contributors hold the relevant copyright and similar rights. You may share and adapt this material, including commercially, with appropriate attribution, a license link, and an indication of changes. Suggested attribution: “Pyramiding and contributors, Awesome Data Agents,” with a link to [this repository](https://github.com/Pyramiding/awesome-data-agents).

Linked articles, papers, code, datasets, and other third-party materials remain subject to their respective rights and licenses. Inclusion or citation does not grant rights to those materials. Trademark rights are not licensed. Material not protected by copyright or similar rights, and uses permitted by applicable exceptions or limitations, remain unaffected. See the [license summary](https://creativecommons.org/licenses/by/4.0/) and [full legal text](LICENSE).
