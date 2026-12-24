<script setup lang="ts">
import { ElMenuItem, ElSubMenu } from 'element-plus'
import { Icon } from '../../../assets/shared/icon.js'

defineOptions({ name: 'MenuNodes' })

interface MenuItem {
  id: string
  label: string
  icon?: string
  disabled?: boolean
  children?: readonly MenuItem[]
}

interface Props {
  items?: readonly MenuItem[]
  showIcon?: boolean
}

withDefaults(defineProps<Props>(), {
  items: () => [],
  showIcon: false,
})

function activate(event: KeyboardEvent) {
  const item = event.currentTarget
  if (!(item instanceof HTMLElement) || item.classList.contains('is-disabled')) return
  const title = item.querySelector<HTMLElement>(':scope > .el-sub-menu__title')
  const target = title ?? item
  target.click()
}
</script>

<template>
  <template v-for="item in items" :key="item.id">
    <ElSubMenu
      v-if="item.children?.length"
      :index="item.id"
      :disabled="item.disabled"
      :tabindex="item.disabled ? -1 : 0"
      @keydown.enter.self.prevent="activate"
      @keydown.space.self.prevent="activate"
    >
      <template #title>
        <Icon
          v-if="showIcon && item.icon"
          class="hota-menu-leading-icon"
          :name="item.icon"
          size="var(--size_level8)"
        />
        <span class="hota-menu-motion__label">{{ item.label }}</span>
      </template>
      <MenuNodes :items="item.children" />
    </ElSubMenu>
    <ElMenuItem
      v-else
      :index="item.id"
      :disabled="item.disabled"
      :tabindex="item.disabled ? -1 : 0"
      @keydown.enter.self.prevent="activate"
      @keydown.space.self.prevent="activate"
    >
      <Icon
        v-if="showIcon && item.icon"
        class="hota-menu-leading-icon"
        :name="item.icon"
        size="var(--size_level8)"
      />
      <template #title
        ><span class="hota-menu-motion__label">{{ item.label }}</span></template
      >
    </ElMenuItem>
  </template>
</template>
