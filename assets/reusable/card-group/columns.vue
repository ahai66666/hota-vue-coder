<template>
  <div class="hota-card-group-columns">
    <div class="hota-card-group-columns__column hota-card-group-columns__column--left">
      <slot name="left" />
    </div>
    <div class="hota-card-group-columns__column">
      <slot name="right-top" />
      <slot name="right-bottom" />
    </div>
  </div>
</template>

<script lang="ts">
export default { name: "CardGroupColumns" };
</script>

<style>
.hota-card-group-columns {
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  gap: var(--spacing-gutter);
}

.hota-card-group-columns__column {
  display: grid;
  flex: 1 1 26rem;
  align-content: start;
  gap: var(--spacing-gutter);
  min-inline-size: 0;
}

.hota-card-group-columns__column--left {
  flex: 0 0 300px;
  max-inline-size: 100%;
  align-content: stretch;
}

.hota-card-group-columns__column--left > .hota-section {
  align-content: start;
}
</style>
