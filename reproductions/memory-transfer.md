# 修复经验能帮到下一道题吗

[专题导读](../AGENT_LEARNING.md) · [原论文](https://arxiv.org/abs/2608.07213) · [作者固定版本](https://github.com/ai-jiaqian/text-to-sql-memory-crystallization/tree/0dc484c5d1654172a7bbd39785189f3c1b57356a) · [本仓分库脚本](../examples/memory-transfer.py)

**同库新题的首答准确率提高了 4.34 个百分点。** 在另一个允许出错后继续修复的实验里，最终准确率的差异没有达到统计显著。评估记忆时，先确定目标是减少首次失败，还是提高交付前的正确率。

2026-12-25 用 Python 3.12.11 和 NumPy 2.5.2 在本地运行作者的完整离线统计脚本，另用 Python 标准库独立复算主实验。使用作者已公布的判定标签，未重新生成 SQL、调用模型、运行数据库或验证参考答案。

## 主实验 · 同库新题

按 `seed + db + query_id` 配对，比较不提供记忆的 `none` 与复用已验证修正样例的 `w0`。三个随机种子各有 461 对，排除其中 1 对不可评记录后共 **1,382 对**。同一道题可能出现在多个种子里，按库和题号去重后是 **999 道题、11 个数据库**。

| 无记忆时 | 加入记忆后答对 | 加入记忆后答错 |
| --- | ---: | ---: |
| 答对 | 791 | 67 |
| 答错 | 127 | 397 |

无记忆组答对 858 次（62.08%），记忆组答对 918 次（66.43%）。净变化按原始计数计算，`(127 − 67) / 1382 × 100 = 4.34` 个百分点。作者脚本先对数据库重采样，再对库内题目重采样，保留同题的不同种子。10,000 次重采样得到 95% 区间 **+1.38 至 +7.46 个百分点**。

### 总分掩盖了哪些差异

本仓脚本逐库统计相同的配对结果。下表选取净增最多、净减和配对数最多的三个库。

| 数据库 | 配对数 | 由错转对 | 由对转错 | 准确率变化 |
| --- | ---: | ---: | ---: | ---: |
| `toxicology` | 132 | 22 | 6 | +12.12 个百分点 |
| `debit_card_specializing` | 57 | 3 | 6 | −5.26 个百分点 |
| `card_games` | 171 | 12 | 8 | +2.34 个百分点 |

逐库结果用于定位需要回看的题目。第二个库只差 3 次，单凭这些标签无法确定是召回、样例本身还是生成环节导致退步。

## 另一组实验 · 允许继续修复

读取作者的 `live_repair_cost` 和 `live_repair_mcnemar`。这里比较 `none` 和 `repair_w0`，共 1,383 对。两组首答基线与主实验不同，应在本表内比较。

| 观察时点 | 无记忆 | 有记忆 | 配对检验 |
| --- | ---: | ---: | ---: |
| 首次尝试 | 61.46% | 64.14% | 双侧 McNemar p ≈ 0.0057 |
| 允许修复后的最终结果 | 70.43% | 69.99% | 双侧 McNemar p ≈ 0.6510 |

在最终结果上，58 对仅记忆组正确，64 对仅无记忆组正确。这个实验没有提供最终准确率提高的充分证据。若目标是节省重试成本，还需要同时记录调用次数、实际耗时和费用。

## 如何复算

在本仓根目录运行。把论文材料放到独立临时目录。第一步只需 Python 3.10+ 和 Git，无需模型密钥。

```sh
workdir=$(mktemp -d)
git clone --no-checkout https://github.com/ai-jiaqian/text-to-sql-memory-crystallization.git "$workdir/paper"
git -C "$workdir/paper" checkout --detach 0dc484c5d1654172a7bbd39785189f3c1b57356a
python3 examples/memory-transfer.py "$workdir/paper/results/paired"
```

脚本按库输出 CSV，最后一行为 `all,1382,791,127,67,397,+4.34`。固定输入是 `none` 和 `w0` 各自对应的种子 42、7、13 共六份 JSONL。若题号重复、种子错位、两组键或可评状态不匹配，脚本会停止。

接着运行作者的统计脚本。以下是与本次核验环境一致的命令，另需 Python 3.12。

```sh
python3.12 -m venv "$workdir/venv"
"$workdir/venv/bin/python" -m pip install numpy==2.5.2
"$workdir/venv/bin/python" -IB "$workdir/paper/scripts/reproduce_paper.py"
```

本次完整模式退出码为 0，输出文件 `artifacts/reproduction_audit.json` 中的 6 项 `principal_checks` 和 21 项 `assertions` 均通过。作者提供的 `--quick` 只重采样 500 次。完整推理另需 `bird_dev_1106` 数据库、模型权重和服务。 [作者复算说明](https://github.com/ai-jiaqian/text-to-sql-memory-crystallization/blob/0dc484c5d1654172a7bbd39785189f3c1b57356a/docs/REPRODUCIBILITY.md) · [数据范围](https://github.com/ai-jiaqian/text-to-sql-memory-crystallization/blob/0dc484c5d1654172a7bbd39785189f3c1b57356a/docs/DATA.md) · [逐题结果](https://github.com/ai-jiaqian/text-to-sql-memory-crystallization/tree/0dc484c5d1654172a7bbd39785189f3c1b57356a/results/paired)
