<script setup lang="ts">
import { computed, inject, ref } from 'vue'
import { ElSkeleton, ElTabPane } from 'element-plus'
import CopyButton from '../copy-button/index.vue'
import HotaTabs from '../tabs/index.vue'
import HotaTag from '../tag/index.vue'
import { DecorativeIcon, Icon } from '../../../assets/shared/icon.js'
import ButtonActions from '../button-actions/index.vue'
import HotaDataTable from '../table/index.vue'
import HotaDrawer from '../drawer/index.vue'
import ReadOnlyForm from '../read-only-form/index.vue'

defineOptions({ name: 'DeviceDetailDrawer' })

interface DeviceField {
  id: string
  label: string
  value?: string | number | null
}

interface DeviceGroup {
  name: string
  type: 'static' | 'dynamic'
  level: string
  joinedAt: string
}

interface DeviceLog {
  time: string
  action: string
  result: string
  user?: string
}

interface Props {
  modelValue?: boolean
  title?: string
  showActions?: boolean
  deviceName: string
  serialNumber: string
  systemVersion: string
  statusFields: readonly DeviceField[]
  fields: readonly DeviceField[]
  groupsLoading?: boolean
  groups?: readonly DeviceGroup[]
  upgradeLogs?: readonly DeviceLog[]
  userLogs?: readonly DeviceLog[]
  remark?: string
}

withDefaults(defineProps<Props>(), {
  modelValue: false,
  showActions: true,
  groupsLoading: false,
  groups: () => [],
  upgradeLogs: () => [],
  userLogs: () => [],
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  action: [id: string]
}>()

interface HotaLabels {
  basicInfo?: string
  delete?: string
  deviceDetails?: string
  deviceInfo?: string
  deviceStatus?: string
  dynamicGroup?: string
  groupLevelCol?: string
  groupMembership?: string
  groupNameCol?: string
  groupTypeCol?: string
  joinGroup?: string
  joinedAtCol?: string
  noGroups?: string
  noUpgradeLogs?: string
  noUserLogs?: string
  operation?: string
  remarks?: string
  resultCol?: string
  serialNumberPrefix?: string
  staticGroup?: string
  systemVersionPrefix?: string
  timeCol?: string
  upgradeLogs?: string
  userCol?: string
  userLogs?: string
  versionCol?: string
}

const hotaLabels = inject<HotaLabels>('hotaLabels', {})
const activeTab = ref('basic')

const groupColumns = computed(() => [
  { key: 'name', title: hotaLabels.groupNameCol ?? '归属分类', minWidth: 100 },
  { key: 'type', title: hotaLabels.groupTypeCol ?? '分组类型', minWidth: 88 },
  { key: 'level', title: hotaLabels.groupLevelCol ?? '分组等级', minWidth: 88 },
  { key: 'joinedAt', title: hotaLabels.joinedAtCol ?? '入组时间', minWidth: 152 },
])
const upgradeColumns = computed(() => [
  { key: 'time', title: hotaLabels.timeCol ?? '时间', minWidth: 152 },
  { key: 'action', title: hotaLabels.versionCol ?? '版本', minWidth: 104 },
  { key: 'result', title: hotaLabels.resultCol ?? '结果', minWidth: 84 },
])
const userColumns = computed(() => [
  { key: 'time', title: hotaLabels.timeCol ?? '时间', minWidth: 152 },
  { key: 'user', title: hotaLabels.userCol ?? '用户', minWidth: 80 },
  { key: 'action', title: hotaLabels.operation ?? '操作', minWidth: 104 },
  { key: 'result', title: hotaLabels.resultCol ?? '结果', minWidth: 68 },
])
</script>

<template>
  <HotaDrawer
    :model-value="modelValue"
    :title="title ?? hotaLabels.deviceDetails ?? '设备详情'"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <header class="hota-device-detail-drawer__overview">
      <DecorativeIcon size="large" tone="blue">
        <Icon name="server" size="1.5rem" aria-hidden="true" />
      </DecorativeIcon>
      <div class="hota-device-detail-drawer__summary">
        <h2>{{ deviceName }}</h2>
        <p>
          {{ hotaLabels.serialNumberPrefix ?? '设备序列号：' }}{{ serialNumber }}
          <CopyButton v-if="serialNumber" :text="serialNumber" />
        </p>
        <p>{{ hotaLabels.systemVersionPrefix ?? '系统版本：' }}{{ systemVersion }}</p>
      </div>
    </header>

    <HotaTabs v-model="activeTab">
      <ElTabPane :label="hotaLabels.basicInfo ?? '基础信息'" name="basic">
        <div class="hota-device-detail-drawer__sections">
          <section>
            <h3>{{ hotaLabels.deviceStatus ?? '设备状态' }}</h3>
            <ReadOnlyForm class="hota-device-detail-drawer__fields" :fields="statusFields" />
          </section>
          <section>
            <h3>{{ hotaLabels.deviceInfo ?? '设备信息' }}</h3>
            <ReadOnlyForm class="hota-device-detail-drawer__fields" :fields="fields" />
          </section>
          <section>
            <h3>{{ hotaLabels.groupMembership ?? '归属分组信息' }}</h3>
            <ElSkeleton v-if="groupsLoading" :rows="2" animated />
            <HotaDataTable
              v-else
              :data="groups"
              :columns="groupColumns"
              :empty-text="hotaLabels.noGroups ?? '尚未加入分组'"
            >
              <template #cell="{ row, field }">
                <HotaTag
                  v-if="field.key === 'type'"
                  class="hota-tag"
                  data-hota-tag-size="mini"
                  :data-hota-tag-color="row.type === 'static' ? 'blue' : 'purple'"
                >
                  {{
                    row.type === 'static'
                      ? (hotaLabels.staticGroup ?? '静态组')
                      : (hotaLabels.dynamicGroup ?? '动态组')
                  }}
                </HotaTag>
                <span v-else class="hota-table-cell-text">{{ row[field.key] }}</span>
              </template>
            </HotaDataTable>
          </section>
          <section>
            <h3>{{ hotaLabels.remarks ?? '备注' }}</h3>
            <p class="hota-device-detail-drawer__remark">{{ remark || '—' }}</p>
          </section>
        </div>
      </ElTabPane>
      <ElTabPane :label="hotaLabels.upgradeLogs ?? '升级日志'" name="upgrade" lazy>
        <HotaDataTable
          :data="upgradeLogs"
          :columns="upgradeColumns"
          :empty-text="hotaLabels.noUpgradeLogs ?? '暂无升级日志'"
        />
      </ElTabPane>
      <ElTabPane :label="hotaLabels.userLogs ?? '用户日志'" name="user" lazy>
        <HotaDataTable
          :data="userLogs"
          :columns="userColumns"
          :empty-text="hotaLabels.noUserLogs ?? '暂无用户日志'"
        />
      </ElTabPane>
    </HotaTabs>
    <template v-if="showActions" #footer>
      <ButtonActions
        size="large"
        :primary-action="{ id: 'join-group', label: hotaLabels.joinGroup ?? '加入分组' }"
        :secondary-actions="[{ id: 'delete', label: hotaLabels.delete ?? '删除' }]"
        @action="emit('action', $event)"
      />
    </template>
  </HotaDrawer>
</template>

<style>
.hota-device-detail-drawer__overview {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-4);
  margin-block-end: var(--spacing-6);
}

.hota-device-detail-drawer__summary {
  display: grid;
  gap: var(--spacing-1);
  min-inline-size: 0;
  overflow-wrap: anywhere;
}

.hota-device-detail-drawer__summary h2 {
  margin: 0;
  font: var(--font-headline-5);
  color: var(--color-text-primary);
}

.hota-device-detail-drawer__summary p,
.hota-device-detail-drawer__remark {
  margin: 0;
  font: var(--font-body-2);
  color: var(--color-text-secondary);
}

.hota-device-detail-drawer__sections {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--spacing-6);
}

.hota-device-detail-drawer__sections h3 {
  margin: 0 0 var(--spacing-3);
  font: var(--font-headline-3);
  color: var(--color-text-primary);
}

.hota-read-only-form.hota-device-detail-drawer__fields {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
</style>
