<template>
  <HotaDrawer :model-value="modelValue" title="设备详情"
    @update:model-value="$emit('update:modelValue', $event)">
    <header class="hota-device-detail-drawer__overview">
      <DecorativeIcon size="large" tone="blue">
        <Icon name="server" size="1.5rem" aria-hidden="true" />
      </DecorativeIcon>
      <div class="hota-device-detail-drawer__summary">
        <h2>{{ deviceName }}</h2>
        <p>设备序列号：{{ serialNumber }}</p>
        <p>系统版本：{{ systemVersion }}</p>
      </div>
    </header>

    <HotaTabs v-model="activeTab">
      <el-tab-pane label="基础信息" name="basic">
        <div class="hota-device-detail-drawer__sections">
          <section>
            <h3>设备状态</h3>
            <ReadOnlyForm class="hota-device-detail-drawer__fields" :fields="statusFields" />
          </section>
          <section>
            <h3>设备信息</h3>
            <ReadOnlyForm class="hota-device-detail-drawer__fields" :fields="fields" />
          </section>
          <section>
            <h3>归属分组信息</h3>
            <HotaDataTable :data="groups" :columns="groupColumns" empty-text="尚未加入分组">
              <template #cell="{ row, field }">
                <HotaTag v-if="field.key === 'type'" class="hota-tag" data-hota-tag-size="mini"
                  :data-hota-tag-color="row.type === 'static' ? 'blue' : 'purple'">
                  {{ row.type === "static" ? "静态组" : "动态组" }}
                </HotaTag>
                <span v-else class="hota-table-cell-text">{{ row[field.key] }}</span>
              </template>
            </HotaDataTable>
          </section>
          <section>
            <h3>备注</h3>
            <p class="hota-device-detail-drawer__remark">{{ remark || "—" }}</p>
          </section>
        </div>
      </el-tab-pane>
      <el-tab-pane label="升级日志" name="upgrade" lazy>
        <HotaDataTable :data="upgradeLogs" :columns="upgradeColumns" empty-text="暂无升级日志" />
      </el-tab-pane>
      <el-tab-pane label="用户日志" name="user" lazy>
        <HotaDataTable :data="userLogs" :columns="userColumns" empty-text="暂无用户日志" />
      </el-tab-pane>
    </HotaTabs>
    <template v-if="showActions" #footer>
      <ButtonActions size="large"
        :primary-action="{ id: 'join-group', label: '加入分组' }"
        :secondary-actions="[{ id: 'delete', label: '删除' }]"
        @action="$emit('action', $event)" />
    </template>
  </HotaDrawer>
</template>

<script lang="ts">

import HotaTabs from "../tabs/index.vue";
import HotaTag from "../tag/index.vue";
import { ref } from "vue";
import type { PropType } from "vue";
import { DecorativeIcon, Icon } from "../../../assets/shared/icon.js";
import ButtonActions from "../button-actions/index.vue";
import HotaDataTable from "../table/index.vue";
import HotaDrawer from "../drawer/index.vue";
import ReadOnlyForm from "../read-only-form/index.vue";

type DeviceField = { id: string; label: string; value?: string | number | null };
type DeviceGroup = { name: string; type: "static" | "dynamic"; level: string; joinedAt: string };
type DeviceLog = { time: string; action: string; result: string; user?: string };

export default {
  name: "DeviceDetailDrawer",
  components: { HotaTabs, HotaTag, ButtonActions, DecorativeIcon, HotaDataTable, HotaDrawer, Icon, ReadOnlyForm },
  props: {
    modelValue: Boolean,
    showActions: { type: Boolean, default: true },
    deviceName: { type: String, required: true },
    serialNumber: { type: String, required: true },
    systemVersion: { type: String, required: true },
    statusFields: { type: Array as PropType<readonly DeviceField[]>, required: true },
    fields: { type: Array as PropType<readonly DeviceField[]>, required: true },
    groups: { type: Array as PropType<readonly DeviceGroup[]>, default: () => [] },
    upgradeLogs: { type: Array as PropType<readonly DeviceLog[]>, default: () => [] },
    userLogs: { type: Array as PropType<readonly DeviceLog[]>, default: () => [] },
    remark: String,
  },
  emits: ["update:modelValue", "action"],
  setup() {
    const groupColumns = [
      { key: "name", title: "归属分类", minWidth: 100 },
      { key: "type", title: "分组类型", minWidth: 88 },
      { key: "level", title: "分组等级", minWidth: 88 },
      { key: "joinedAt", title: "入组时间", minWidth: 152 },
    ];
    const upgradeColumns = [
      { key: "time", title: "时间", minWidth: 152 },
      { key: "action", title: "版本", minWidth: 104 },
      { key: "result", title: "结果", minWidth: 84 },
    ];
    const userColumns = [
      { key: "time", title: "时间", minWidth: 152 },
      { key: "user", title: "用户", minWidth: 80 },
      { key: "action", title: "操作", minWidth: 104 },
      { key: "result", title: "结果", minWidth: 68 },
    ];
    return { activeTab: ref("basic"), groupColumns, upgradeColumns, userColumns };
  },
};
</script>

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
