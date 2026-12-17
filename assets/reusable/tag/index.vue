<template>
  <el-tag class="hota-tag" :data-hota-tag-color="colorName" :data-hota-tag-size="scale"><slot /></el-tag>
</template>
<script lang="ts">
export default { name: "HotaTag", props: { colorName: String, scale: { type: String, default: "small" } } };
</script>
