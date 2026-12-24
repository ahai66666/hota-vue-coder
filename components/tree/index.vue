<script setup lang="ts">
import { computed, inject, ref, useId } from 'vue'
import { ElButton, ElDropdown, ElDropdownItem, ElDropdownMenu, ElRadio, ElTree } from 'element-plus'
import { Icon } from '../../../assets/shared/icon.js'

defineOptions({ name: 'HotaTree' })

interface Props {
  data?: object[]
  nodeKey?: string
  modelValue?: string | number
  selectionMode?: 'single' | 'multiple' | 'radio'
  editable?: boolean
  showIcon?: boolean
  showLine?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  data: () => [],
  nodeKey: 'id',
  selectionMode: 'single',
  editable: false,
  showIcon: true,
  showLine: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number | undefined]
  edit: [node: Record<string, unknown>]
  delete: [node: Record<string, unknown>]
}>()

interface HotaLabels {
  delete?: string
  edit?: string
  moreActions?: string
}

const hotaLabels = inject<HotaLabels>('hotaLabels', {})
const treeView = ref<InstanceType<typeof ElTree> | null>(null)
const radioName = useId()
const current = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

function handleCommand(command: string, nodeData: Record<string, unknown>) {
  if (command === 'edit') emit('edit', nodeData)
  else if (command === 'delete') emit('delete', nodeData)
}

defineExpose({
  remove: (row: Parameters<InstanceType<typeof ElTree>['remove']>[0]) => treeView.value?.remove(row),
  setCurrentKey: (key: string | number) => treeView.value?.setCurrentKey(key),
  getCheckedKeys: () => treeView.value?.getCheckedKeys(),
  setCheckedKeys: (keys: (string | number)[]) => treeView.value?.setCheckedKeys(keys),
})
</script>

<template>
  <ElTree
    ref="treeView"
    :data="data"
    :node-key="nodeKey"
    :indent="24"
    :show-checkbox="selectionMode === 'multiple'"
    :highlight-current="selectionMode === 'single'"
    :current-node-key="current"
    @node-click="current = $event[nodeKey]"
    :expand-on-click-node="selectionMode === 'multiple'"
    class="hota-selectable-tree"
    :class="{ 'hota-tree-with-lines': showLine }"
  >
    <template #default="{ node }">
      <span
        v-if="showLine"
        class="hota-tree-node-lines"
        aria-hidden="true"
        :style="{ '--hota-tree-level': node.level }"
      >
        <span v-if="node.level > 1" class="hota-tree-node-lines__branch"></span>
        <span v-if="node.expanded && !node.isLeaf" class="hota-tree-node-lines__stem"></span>
      </span>
      <ElRadio
        v-if="selectionMode === 'radio'"
        v-model="current"
        class="hota-tree-node-radio"
        :name="radioName"
        :value="node.key"
        :label="node.label"
        @click.stop
        @keydown.stop
      />
      <span class="hota-tree-node-label">
        <Icon v-if="showIcon" class="hota-tree-node-label__icon" name="folder" size="var(--size_level8)" />
        <span class="hota-tree-node-name" :title="node.data.description || node.label">{{ node.label }}</span>
      </span>
      <span v-if="editable && selectionMode === 'single'" class="hota-tree-more" @click.stop @keydown.stop>
        <ElDropdown trigger="click" placement="bottom-end" @command="handleCommand($event, node.data)">
          <ElButton
            text
            size="small"
            class="hota-icon-button"
            :aria-label="node.label + (hotaLabels.moreActions ?? '更多操作')"
            :title="hotaLabels.moreActions ?? '更多操作'"
          >
            <Icon name="ellipsis" size="1rem" />
          </ElButton>
          <template #dropdown>
            <ElDropdownMenu>
              <ElDropdownItem command="edit">{{ hotaLabels.edit ?? '编辑' }}</ElDropdownItem>
              <ElDropdownItem command="delete">{{ hotaLabels.delete ?? '删除' }}</ElDropdownItem>
            </ElDropdownMenu>
          </template>
        </ElDropdown>
      </span>
    </template>
  </ElTree>
</template>
