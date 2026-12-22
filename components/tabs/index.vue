<template>
  <el-tabs :class="{ 'hota-card-tabs': variant === 'card' }" :stretch="variant === 'card'">
    <slot />
  </el-tabs>
</template>
<script lang="ts">
export default { name: "HotaTabs", props: { variant: { type: String, default: "text" } } };
</script>
