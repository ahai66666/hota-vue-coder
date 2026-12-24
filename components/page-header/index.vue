<script setup lang="ts">
import { ElText } from 'element-plus'

defineOptions({ name: 'PageHeader' })

interface Props {
  title?: string
  titleTag?: string
  titleId?: string
}

withDefaults(defineProps<Props>(), {
  titleTag: 'h1',
})
</script>

<template>
  <header class="hota-page-header" :class="{ 'hota-page-header--breadcrumb': $slots.breadcrumb }">
    <div v-if="$slots.breadcrumb" :id="titleId" class="hota-page-header__breadcrumb">
      <slot name="breadcrumb" />
    </div>
    <ElText v-else :id="titleId" :tag="titleTag" class="hota-text-page-title">{{ title }}</ElText>
    <div
      v-if="!$slots.breadcrumb && ($slots.description || $slots.actions)"
      class="hota-page-header__trailing"
    >
      <div v-if="$slots.description" class="hota-page-header__description"><slot name="description" /></div>
      <div v-if="$slots.actions" class="hota-page-header__actions"><slot name="actions" /></div>
    </div>
  </header>
</template>

<style>
.hota-page-header {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  block-size: var(--button-height-large);
}

.hota-page-header--breadcrumb {
  block-size: auto;
}

.hota-page-header > .hota-text-page-title {
  flex: 1 1 auto;
  min-inline-size: 0;
  color: var(--color-text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hota-page-header__breadcrumb {
  flex: 1 1 auto;
  min-inline-size: 0;
}

.hota-page-header__breadcrumb > .el-breadcrumb,
.hota-page-header__breadcrumb .el-breadcrumb__item {
  display: flex;
  align-items: center;
  min-inline-size: 0;
}

.hota-page-header__breadcrumb .el-breadcrumb__separator {
  flex: none;
}

.hota-page-header__trailing {
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
  min-inline-size: 0;
}

.hota-page-header__description {
  min-inline-size: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font: var(--font-body-1);
  color: var(--color-text-secondary);
}

.hota-page-header__actions {
  display: flex;
  flex: none;
  align-items: center;
  justify-content: flex-end;
  gap: var(--spacing-2);
}
</style>
