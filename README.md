# Tryambak Kaushik

Building and testing model-serving systems for scale and failure recovery.

**Upstream work** ·
[Agent Substrate](https://github.com/agent-substrate/substrate/pull/3493) ·
[Dynamo](https://github.com/ai-dynamo/snapshot/pull/518) ·
[llm-d](https://github.com/llm-d/llm-d/pull/3300) ·
[Semantic Router](https://github.com/vllm-project/semantic-router/pull/8943) ·
[SGLang (open PR)](https://github.com/sgl-project/sglang/pull/42780) ·
[vLLM](https://github.com/vllm-project/vllm/pull/75899)

## Ongoing work

### Active design discussions

<table>
<tr>
<td><strong><a href="https://github.com/llm-d/llm-d/issues/3308">KV-aware agent lifecycle</a></strong></td>
<td>Exploring how paused agents can free inference capacity and reclaim it on resume. <a href="https://github.com/llm-d/llm-d/issues/3308#issuecomment-7819728568">Shared proof-of-concept results</a>.</td>
</tr>
<tr>
<td><strong><a href="https://github.com/kserve/kserve/issues/6277">Hardware-aware inference configuration</a></strong></td>
<td>Designing eligibility rules and deterministic ranking for hardware-aware inference in KServe. <a href="https://github.com/kserve/kserve/issues/6277#issuecomment-5881894485">Proposed prototype scope</a>.</td>
</tr>
</table>

### Open pull requests

[SGLang GPU-rank recovery](https://github.com/sgl-project/sglang/pull/42780) ·
[Cohere2 Vision processing](https://github.com/vllm-project/vllm/pull/76606) ·
[Semantic Router response consistency](https://github.com/vllm-project/semantic-router/pull/9756)

## Selected upstream engineering

<table>
<tr>
<td><strong>Multimodal serving</strong></td>
<td>Cut OpenVLA’s host-to-GPU image payload by <strong>87.5%</strong> (24 → 3 bytes per pixel), with identical perplexity on NVIDIA H200. Added replayable synthetic inputs across FlashDreams modes.<br>
<strong>Merged</strong> · <a href="https://github.com/vllm-project/vllm/pull/75899">OpenVLA GPU normalization</a> · <a href="https://github.com/NVIDIA/flashdreams/pull/684">FlashDreams input replay</a></td>
</tr>
<tr>
<td><strong><a href="https://github.com/llm-d/llm-d-async/issues/564">Distributed inference reliability</a></strong></td>
<td>Tested scaling and recovery across Redis and Valkey replicas, covered PostgreSQL handoff and crash recovery, and fixed dashboard double-counting.<br>
<strong>Merged</strong> · <a href="https://github.com/llm-d/llm-d-async/pull/574">Multi-replica testing</a> · <a href="https://github.com/llm-d/llm-d-async/pull/593">Lifecycle disruptions</a> · <a href="https://github.com/llm-d/llm-d-async/pull/609">SQL lifecycle</a> · <a href="https://github.com/llm-d/llm-d/pull/3300">llm-d dashboard aggregation</a></td>
</tr>
<tr>
<td><strong>Runtime resilience</strong></td>
<td>Added epoch-based guards for batch takeover, tested Dynamo SnapshotJob recovery across restarts, and added upgrade and rollback checks.<br>
<strong>Merged</strong> · <a href="https://github.com/llm-d/llm-d-batch-gateway/pull/685">Batch takeover</a> · <a href="https://github.com/ai-dynamo/snapshot/pull/518">Dynamo Snapshot recovery</a> · <a href="https://github.com/agent-substrate/substrate/pull/3493">Release transitions</a></td>
</tr>
<tr>
<td><strong>Agentic serving</strong></td>
<td>Enabled ReMoM to stream its final response directly to clients while preserving its multi-round reasoning workflow.<br>
<strong>Merged</strong> · <a href="https://github.com/vllm-project/semantic-router/pull/8943">ReMoM native streaming</a></td>
</tr>
</table>
