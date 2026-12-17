<template>
  <el-check-tag class="hota-tag" role="button" tabindex="0" :checked="checked" :aria-pressed="checked"
    :disabled="disabled" @update:checked="$emit('update:checked', $event)"
    @keydown.enter.prevent="toggle" @keydown.space.prevent="toggle"><slot /></el-check-tag>
</template>
<script lang="ts">
export default {
  name: "HotaCheckTag",
  props: { checked: Boolean, disabled: Boolean },
  emits: ["update:checked"],
  methods: { toggle() { if (!this.disabled) this.$emit("update:checked", !this.checked); } },
};
</script>
