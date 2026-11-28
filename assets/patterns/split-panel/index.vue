<template><div class="hota-split"><aside class="hota-split__aside" :aria-label="asideLabel"><slot name="aside" /></aside><main class="hota-split__main"><slot /></main></div></template>
<script lang="ts">
export default { name: "SplitPanel", props: { asideLabel: { type: String, default: "辅助信息" } } };
</script>
<style>
.hota-split { display: grid; grid-template-columns: minmax(12rem, 16rem) minmax(0, 1fr); gap: var(--spacing-gutter); align-items: start; min-width: 0; }
.hota-split__aside, .hota-split__main { min-width: 0; }
@media (max-width: 991px) { .hota-split { grid-template-columns: minmax(0, 1fr); } }
</style>
