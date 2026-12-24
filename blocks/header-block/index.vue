<script setup lang="ts">
import { computed, inject } from 'vue'
import { ElButton, ElDropdown, ElDropdownItem, ElDropdownMenu } from 'element-plus'
import { Icon } from '../../../assets/shared/icon.js'

defineOptions({ name: 'HeaderBlock' })

interface AccountMenuItem {
  command: string
  label: string
}

interface Props {
  accountName?: string
  accountItems?: readonly AccountMenuItem[]
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'account-click': []
  'account-command': [command: string]
}>()

interface HotaLabels {
  accountManagement?: string
  administrator?: string
  logout?: string
  passwordManagement?: string
}

const hotaLabels = inject<HotaLabels>('hotaLabels', {})

const resolvedAccountName = computed(() => props.accountName ?? hotaLabels.administrator ?? '管理员')

const resolvedAccountItems = computed<readonly AccountMenuItem[]>(() => {
  if (props.accountItems?.length) return props.accountItems
  return [
    { command: 'password-management', label: hotaLabels.passwordManagement ?? '密码管理' },
    { command: 'logout', label: hotaLabels.logout ?? '退出登录' },
  ]
})
</script>

<template>
  <header class="hota-header-block">
    <div class="hota-header-block__logo">
      <slot name="logo">
        <div class="hota-header-block__brand">
          <Icon name="brand-hota-server" size="1.75rem" />
          <span>HOTA Server</span>
        </div>
      </slot>
    </div>
    <div class="hota-header-block__actions">
      <slot name="actions">
        <ElDropdown trigger="click" placement="bottom-end" @command="emit('account-command', String($event))">
          <ElButton
            text
            class="hota-icon-button hota-icon-button--xl hota-header-block__account"
            :aria-label="(hotaLabels.accountManagement ?? '账号管理：') + resolvedAccountName"
            :title="resolvedAccountName"
            @click="emit('account-click')"
          >
            <Icon
              name="circle-user-round"
              size="var(--size_level10)"
              :stroke-width="1.5"
              aria-hidden="true"
            />
          </ElButton>
          <template #dropdown>
            <ElDropdownMenu>
              <ElDropdownItem
                v-for="item in resolvedAccountItems"
                :key="item.command"
                :command="item.command"
                >{{ item.label }}</ElDropdownItem
              >
            </ElDropdownMenu>
          </template>
        </ElDropdown>
      </slot>
    </div>
  </header>
</template>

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
  padding-inline: var(--spacing-6) var(--spacing-4);
  border-block-end: 0.5px solid var(--divider);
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
