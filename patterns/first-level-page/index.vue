<script setup lang="ts">
import { useId } from 'vue'
import HeaderBlock from '../../components/header-block/index.vue'
import AsideBlock from '../../components/aside-block/index.vue'
import PageHeader from '../../components/page-header/index.vue'

defineOptions({ name: 'FirstLevelPage' })

interface MenuItem {
  id: string
  label: string
  icon?: string
  disabled?: boolean
  children?: readonly MenuItem[]
}

interface AccountMenuItem {
  command: string
  label: string
}

interface Props {
  menuItems?: readonly MenuItem[]
  activeMenu?: string
  openedMenus?: readonly string[]
  title: string
  titleTag?: string
  collapsed?: boolean
  accountName?: string
  accountItems?: readonly AccountMenuItem[]
}

withDefaults(defineProps<Props>(), {
  menuItems: () => [],
  openedMenus: () => [],
  titleTag: 'h1',
  collapsed: false,
})

const emit = defineEmits<{
  'menu-select': [id: string]
  'update:collapsed': [value: boolean]
  'account-click': []
  'account-command': [command: string]
}>()

const titleId = useId()
</script>

<template>
  <div class="hota-first-level-page">
    <HeaderBlock
      :account-name="accountName"
      :account-items="accountItems"
      @account-click="emit('account-click')"
      @account-command="emit('account-command', $event)"
    >
      <template v-if="$slots.logo" #logo><slot name="logo" /></template>
      <template v-if="$slots['header-actions']" #actions><slot name="header-actions" /></template>
    </HeaderBlock>
    <div
      class="hota-first-level-page__body"
      :class="{
        'hota-first-level-page__body--collapsed': collapsed,
        'hota-first-level-page__body--with-footer': $slots['main-footer'],
      }"
    >
      <AsideBlock
        :items="menuItems"
        :active="activeMenu"
        :opened="openedMenus"
        @select="emit('menu-select', $event)"
        class="hota-first-level-page__aside"
        :collapsed="collapsed"
        @update:collapsed="emit('update:collapsed', $event)"
      >
        <template v-if="$slots.navigation" #default="scope"
          ><slot name="navigation" v-bind="scope"
        /></template>
      </AsideBlock>
      <section class="hota-first-level-page__main" :aria-labelledby="titleId">
        <PageHeader
          class="hota-first-level-page__heading"
          :title="title"
          :title-tag="titleTag"
          :title-id="titleId"
        >
          <template v-if="$slots.breadcrumb" #breadcrumb><slot name="breadcrumb" /></template>
          <template v-if="$slots['title-description']" #description
            ><slot name="title-description"
          /></template>
          <template v-if="$slots['title-actions'] || $slots['title-leading']" #actions>
            <slot name="title-actions"><slot name="title-leading" /></slot>
          </template>
        </PageHeader>
        <div class="hota-first-level-page__content"><slot /></div>
      </section>
      <div v-if="$slots['main-footer']" class="hota-first-level-page__footer">
        <slot name="main-footer" />
      </div>
    </div>
  </div>
</template>

<style>
:where(.hota-first-level-page) {
  block-size: 100dvh;
}

.hota-first-level-page {
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
  min-block-size: 0;
  background: var(--color-bg-1);
}

.hota-first-level-page__body {
  display: grid;
  grid-template-columns: min(15rem, 35%) minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr);
  flex: 1 1 0;
  min-block-size: 0;
}

@media (prefers-reduced-motion: no-preference) {
  .hota-first-level-page__body {
    transition: grid-template-columns var(--motion-duration-base) var(--motion-ease-standard);
  }
}

.hota-first-level-page__body--collapsed {
  grid-template-columns: calc(var(--size_level24) + 2 * var(--spacing-2)) minmax(0, 1fr);
}

.hota-first-level-page__body--with-footer {
  grid-template-rows: minmax(0, 1fr) auto;
}

.hota-first-level-page__body--with-footer > .hota-first-level-page__aside {
  grid-row: 1 / -1;
}

.hota-first-level-page__footer {
  grid-column: 2;
  min-inline-size: 0;
}

.hota-first-level-page__main {
  min-inline-size: 0;
  min-block-size: 0;
  overflow: auto;
  padding-block: var(--spacing-6);
  padding-inline: var(--spacing-6);
}

.hota-first-level-page__heading {
  margin-block-end: var(--spacing-gutter);
}

.hota-first-level-page__content {
  display: grid;
  gap: var(--spacing-gutter);
  min-inline-size: 0;
}
</style>
