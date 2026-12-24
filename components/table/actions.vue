<script setup lang="ts">
import { computed, inject } from 'vue'
import { ElButton, ElDropdown, ElDropdownItem, ElDropdownMenu } from 'element-plus'
import { Icon } from '../../../assets/shared/icon.js'

defineOptions({ name: 'TableActions' })

interface RowAction {
  id: string
  label: string
  icon: string
}

interface Props {
  actions: readonly RowAction[]
}

const props = defineProps<Props>()

const emit = defineEmits<{
  action: [id: string]
}>()

interface HotaLabels {
  moreActions?: string
}

const hotaLabels = inject<HotaLabels>('hotaLabels', {})
const visibleActions = computed(() => (props.actions.length > 3 ? props.actions.slice(0, 2) : props.actions))
const overflowActions = computed(() => (props.actions.length > 3 ? props.actions.slice(2) : []))
</script>

<template>
  <div v-if="actions.length" class="hota-table-actions" @click.stop>
    <ElButton
      v-for="action in visibleActions"
      :key="action.id"
      size="small"
      class="hota-icon-button"
      text
      :aria-label="action.label"
      :title="action.label"
      @click.stop="emit('action', action.id)"
    >
      <Icon :name="action.icon" size="1rem" aria-hidden="true" />
    </ElButton>
    <ElDropdown
      v-if="overflowActions.length"
      trigger="click"
      placement="bottom-start"
      :popper-options="{
        modifiers: [
          { name: 'flip', options: { fallbackPlacements: ['bottom-end', 'top-start', 'top-end'] } },
        ],
      }"
      @command="emit('action', String($event))"
    >
      <ElButton
        size="small"
        class="hota-icon-button"
        text
        :aria-label="hotaLabels.moreActions ?? '更多操作'"
        :title="hotaLabels.moreActions ?? '更多操作'"
      >
        <Icon name="ellipsis" size="1rem" aria-hidden="true" />
      </ElButton>
      <template #dropdown>
        <ElDropdownMenu>
          <ElDropdownItem v-for="action in overflowActions" :key="action.id" :command="action.id">
            {{ action.label }}
          </ElDropdownItem>
        </ElDropdownMenu>
      </template>
    </ElDropdown>
  </div>
</template>
