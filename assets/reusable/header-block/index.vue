<template>
  <header class="hota-header-block">
    <div class="hota-header-block__logo">
      <slot name="logo">
        <div class="hota-header-block__brand">
          <img src="./assets/images/hota-server-logo.png" alt="" width="28" height="28" />
          <span>HOTA Server</span>
        </div>
      </slot>
    </div>
    <div v-if="$slots.actions" class="hota-header-block__actions"><slot name="actions" /></div>
  </header>
</template>

<script lang="ts">
export default { name: "HeaderBlock" };
</script>

<style>
.hota-header-block {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-2);
  box-sizing: border-box;
  flex-shrink: 0;
  min-width: 0;
  height: var(--size_level22);
  padding-inline: var(--spacing-6);
  background: var(--surface-container);
}

.hota-header-block__logo { min-width: 0; }

.hota-header-block__brand {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  font: var(--font-headline-4);
}

.hota-header-block__brand > img {
  flex: none;
  width: var(--size_level14);
  height: var(--size_level14);
  object-fit: contain;
}

.hota-header-block__brand > span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hota-header-block__actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: var(--spacing-1);
}

.hota-header-block__actions > .el-button + .el-button { margin-inline-start: 0; }
</style>
