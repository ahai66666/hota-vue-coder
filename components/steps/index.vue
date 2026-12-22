<template>
  <el-steps align-center finish-status="success">
    <slot><el-step v-for="step in items" :key="step.id" :title="step.title" :description="step.description" /></slot>
  </el-steps>
</template>
<script lang="ts">
export default { name: "HotaSteps", props: { items: Array } };
</script>
