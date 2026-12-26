# Tryambak Kaushik

Building and testing model-serving systems for scale and failure recovery.

**Upstream work** ·
[Agent Substrate](https://github.com/agent-substrate/substrate/tree/main) ·
[Dynamo](https://github.com/ai-dynamo/snapshot/tree/main) ·
[KServe](https://github.com/kserve/kserve/tree/master) ·
[llm-d](https://github.com/llm-d/llm-d/tree/main) ·
[Semantic Router](https://github.com/vllm-project/semantic-router/tree/main) ·
[SGLang](https://github.com/sgl-project/sglang/tree/main) ·
[vLLM](https://github.com/vllm-project/vllm/tree/main)

## Ongoing work

<table>
<tr>
<td><strong><a href="https://github.com/llm-d/llm-d/issues/3308">KV-aware agent lifecycle</a></strong></td>
<td><p>Exploring how paused agents can free inference capacity and reclaim it on resume.</p></td>
</tr>
<tr>
<td><strong><a href="https://github.com/kserve/kserve/issues/6277">Hardware-aware inference configuration</a></strong></td>
<td><p>Designing eligibility rules and deterministic ranking for hardware-aware inference in KServe.</p></td>
</tr>
</table>

## Selected work

<table>
<tr>
<td><strong>Multimodal serving</strong></td>
<td>
<p>Cut OpenVLA’s host-to-GPU image payload by <strong>87.5%</strong> (24 → 3 bytes per pixel), with identical perplexity on NVIDIA H200. Added replayable synthetic inputs across FlashDreams modes.</p>
<p><strong>Merged</strong> · <a href="https://github.com/vllm-project/vllm/pull/75899">OpenVLA GPU normalization</a> · <a href="https://github.com/NVIDIA/flashdreams/pull/684">FlashDreams input replay</a><br>
<strong>Open PR</strong> · <a href="https://github.com/vllm-project/vllm/pull/76606">Cohere2 Vision processing</a></p>
</td>
</tr>
<tr>
<td><strong>Distributed inference reliability</strong></td>
<td>
<p>Eliminated a <strong>3×</strong> broker backlog overcount, making llm-d’s queue-depth reporting accurate across replicas.</p>
<p><strong>Merged</strong> · <a href="https://github.com/llm-d/llm-d-async/pull/606">Backlog aggregation</a> · <a href="https://github.com/llm-d/llm-d-async/pull/574">Multi-replica testing</a> · <a href="https://github.com/llm-d/llm-d-async/pull/593">Lifecycle disruptions</a> · <a href="https://github.com/llm-d/llm-d-async/pull/609">SQL lifecycle</a> · <a href="https://github.com/llm-d/llm-d/pull/3300">llm-d dashboard aggregation</a><br>
<strong>Open PRs</strong> · <a href="https://github.com/llm-d/llm-d/pull/3324">GCP monitoring alignment</a> · <a href="https://github.com/llm-d/llm-d/pull/3325">Dashboard release scoping</a></p>
</td>
</tr>
<tr>
<td><strong>Runtime resilience</strong></td>
<td>
<p>Improved <strong>Dynamo Snapshot</strong> CI with <strong>5 required failure and restart scenarios</strong>.<br>
Added database guards to prevent <strong>llm-d Batch Gateway</strong> jobs from being incorrectly failed or requeued during worker takeover.<br>
Added <strong>Agent Substrate</strong> policy checks to reject unsupported upgrades and rollbacks.</p>
<p><strong>Merged</strong> · <a href="https://github.com/llm-d/llm-d-batch-gateway/pull/685">Batch takeover</a> · <a href="https://github.com/ai-dynamo/snapshot/pull/518">Dynamo Snapshot recovery</a> · <a href="https://github.com/agent-substrate/substrate/pull/3493">Release transitions</a><br>
<strong>Open PR</strong> · <a href="https://github.com/sgl-project/sglang/pull/42780">SGLang GPU-rank recovery</a></p>
</td>
</tr>
<tr>
<td><strong>Agentic serving</strong></td>
<td>
<p>Enabled live streaming of ReMoM’s final answers, with cancellation on disconnect.</p>
<p><strong>Merged</strong> · <a href="https://github.com/vllm-project/semantic-router/pull/8943">ReMoM native streaming</a><br>
<strong>Open PR</strong> · <a href="https://github.com/vllm-project/semantic-router/pull/9756">Semantic Router response consistency</a></p>
</td>
</tr>
</table>

## Upstream activity

<!-- upstream-activity:start -->
**20 merged PRs** across **10 upstream repositories** · 2026-01-01 to 2026-12-26 (UTC) · [Source PRs](https://github.com/search?type=pullrequests&q=author%3Atryambak2019%20is%3Apr%20is%3Amerged%20is%3Apublic%20-user%3Atryambak2019%20merged%3A2026-01-01..2026-12-26)

<img src="activity/monthly.svg" width="540" alt="Line chart of public upstream PRs merged by month.">

<img src="activity/repositories.svg" width="540" alt="Donut chart of public upstream PRs merged by repository.">

<sub>Last updated 2026-12-26 (UTC). Counts public PRs authored by @tryambak2019 and merged into repositories outside the personal account.</sub>
<!-- upstream-activity:end -->
