# 工具被调用后，怎样判断它的贡献？

[专题导读](../AGENT_COORDINATION.md) · [网页版专题](https://pyramiding.github.io/awesome-data-agents/?topic=coordination#library) · [本批更新](https://pyramiding.github.io/awesome-data-agents/?batch=2026-12-25-agent-coordination#library)

2026-12-25 在 Python 3.12.11 上运行。第一项读取已发布结果，第二项给单个评分函数输入合成轨迹。下载材料后均可离线完成，两个本仓脚本只使用标准库。本次核对了两份评分源码和六份结果文件的 Git 对象标识，均与下方指定提交一致。原始数据、外部代码和模型不随仓库分发。

## 实验一 · 按题配对，再看完整流程是否真的用过工具

材料来自 [Analyst Agent 的实验说明](https://github.com/PriyankaSIRIKONDA/analyst-agent/blob/0fc49da47a812bb043e82d9fd5548c3bfb28c259/README.md)、[六份结果文件](https://github.com/PriyankaSIRIKONDA/analyst-agent/tree/0fc49da47a812bb043e82d9fd5548c3bfb28c259/results) 和 [作者的分析程序](https://github.com/PriyankaSIRIKONDA/analyst-agent/blob/0fc49da47a812bb043e82d9fd5548c3bfb28c259/eval/analyze.py)。本仓另写了[配对统计脚本](../examples/tool-ablation.py)。

从本仓根目录执行下列命令。只检出指定版本的评分程序和结果目录。

```sh
workdir=$(mktemp -d)
git clone --no-checkout https://github.com/PriyankaSIRIKONDA/analyst-agent.git "$workdir/project"
git -C "$workdir/project" checkout 0fc49da47a812bb043e82d9fd5548c3bfb28c259 -- eval/analyze.py results
python3 -IB examples/tool-ablation.py "$workdir/project/results"
```

以完整流程为左侧、关闭一项功能为右侧。两边按题目 ID 对齐，要求题面和参考 SQL 一致。沿用作者口径，排除参考 SQL 在不同 SQLite 版本上耗时差异很大的 `bird_701`。完整流程和关闭检索两份文件中的 `bird_138` 各出现两次，每份保留首条。BIRD 三份文件原有 150、149、148 行，配对后各 148 题。演示集每份 20 题。

| 数据与关闭项 | 两边都对 | 仅完整对 | 仅关闭后对 | 两边都错 | 完整流程触发数 | 触发且对错变化 |
|---|---:|---:|---:|---:|---:|---:|
| 演示 · 文档检索 | 16 | 4 | 0 | 0 | 15 | 4 |
| 演示 · SQL 修复 | 19 | 1 | 0 | 0 | 0 | 0 |
| BIRD · 文档检索 | 73 | 7 | 10 | 58 | 89 | 10 |
| BIRD · SQL 修复 | 74 | 6 | 6 | 62 | 6 | 0 |

前四列互斥，相加等于题数。后两列是交叉统计。检索触发按完整流程 `tool_calls` 中出现 `search_docs` 计，修复触发按 `repairs_used > 0` 计。一次题目中多次调用只算一题。

### 用作者程序复核差值

在同一个终端继续。先阅读上述版本的分析程序，单独安装它需要的 NumPy。每次只传一对文件，在临时目录生成四份报告。

```sh
python3.12 -m venv "$workdir/venv"
"$workdir/venv/bin/python" -m pip install numpy==2.5.2
(
  set -e
  cd "$workdir/project"
  PATH="$workdir/venv/bin:$PATH"
  for suite in bird demo; do
    for variant in nodocs norepair; do
      report="${suite}_${variant}.md"
      if [ "$suite" = bird ]; then
        python3 -IB eval/analyze.py "results/${suite}_full.jsonl" "results/${suite}_${variant}.jsonl" --out "$report" --exclude bird_701
      else
        python3 -IB eval/analyze.py "results/${suite}_full.jsonl" "results/${suite}_${variant}.jsonl" --out "$report"
      fi
    done
  done
)
```

下表取自作者程序的输出。差值为关闭后准确率减去完整流程准确率，单位为百分点。按题配对重采样 1,000 次，种子为 0。

| 数据与关闭项 | 完整流程 | 关闭后 | 差值 | 95% 区间 |
|---|---:|---:|---:|---:|
| 演示 · 文档检索 | 20/20 | 16/20 | −20.0 | [−40.0, −5.0] |
| 演示 · SQL 修复 | 20/20 | 19/20 | −5.0 | [−15.0, 0.0] |
| BIRD · 文档检索 | 80/148 | 83/148 | +2.0 | [−3.4, +7.4] |
| BIRD · SQL 修复 | 80/148 | 80/148 | 0.0 | [−4.7, +4.7] |

**怎么读？** 在 BIRD 子集上关闭修复，净变化为零，却有 12 题的对错改变。它们在完整流程里均未触发修复。演示集里也有一题在未触发修复时发生了变化。工具可见性、上游生成和采样波动都值得继续排查。现有记录来自不同运行，无法隔离某次调用的因果效应。区间描述这批题的重采样波动，未覆盖多次推理间的方差。本仓没有执行数据库查询或重新判断答案。

## 实验二 · 工具名、调用顺序与结果就绪

[Databricks 技术文章](https://www.databricks.com/blog/what-happened-what-will-happen) · [多智能体示例说明](https://github.com/databricks-industry-solutions/tabpfn-databricks/blob/8ce39d6fc6ca432703e763f934a1c45083c6a757/agent/multiagent/README.md) · [固定评分源码](https://github.com/databricks-industry-solutions/tabpfn-databricks/blob/8ce39d6fc6ca432703e763f934a1c45083c6a757/agent/multiagent/agent_server/evaluate_e2e.py) · [本仓检查脚本](../examples/tool-workflow.py)

从本仓根目录执行。脚本先检查 SHA-256，只提取固定版本的 `tool_workflow` 函数，去掉评分注册装饰器。用最小对象替代 Trace 和 Feedback，未导入项目、运行 MLflow 或调用外部服务。

```sh
workdir=$(mktemp -d)
curl -fsSL 'https://raw.githubusercontent.com/databricks-industry-solutions/tabpfn-databricks/8ce39d6fc6ca432703e763f934a1c45083c6a757/agent/multiagent/agent_server/evaluate_e2e.py' -o "$workdir/evaluate_e2e.py"
python3 -IB examples/tool-workflow.py "$workdir/evaluate_e2e.py"
```

本仓构造五条单请求轨迹。取数对应 `query_space`，轮询对应 `poll_response`，预测对应 `fit_and_predict_inline`。本仓顺序规则要求先取数，若返回等待中则继续轮询，数据就绪后才允许预测一次并成功结束。

| 合成轨迹 | 原函数检查工具名 | 本仓检查顺序和状态 |
|---|---|---|
| 取数就绪 → 预测成功 | 通过 | 通过 |
| 取数等待 → 轮询就绪 → 预测成功 | 通过 | 通过 |
| 预测成功 → 取数就绪 | 通过 | 拒绝 |
| 取数等待 → 预测成功 | 通过 | 拒绝 |
| 取数就绪后直接结束 | 拒绝 | 拒绝 |

原函数按名称子串检查取数和预测是否出现，允许跳过轮询。两条反例揭示了这项指标的覆盖范围。完整项目还会检查训练数据与预测结果，不能由单项结果推断完整系统会接受这些轨迹。本仓规则只处理单次请求。若存在并行取数或重试，还要把每次预测关联到正确的请求与结果版本。
