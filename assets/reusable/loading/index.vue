<template>
  <div v-loading="active" :element-loading-text="text"><slot /></div>
</template>
<script lang="ts">
export default { name: "HotaLoading", props: { active: Boolean, text: String } };
</script>
