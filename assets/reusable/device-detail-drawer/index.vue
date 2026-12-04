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

    <el-tabs v-model="activeTab">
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
            <el-table :data="groups" empty-text="尚未加入分组">
              <el-table-column prop="name" label="归属分类" min-width="100" />
              <el-table-column label="分组类型" min-width="88">
                <template #default="{ row }">
                  <el-tag class="hota-tag" data-hota-tag-size="mini"
                    :data-hota-tag-color="row.type === 'static' ? 'blue' : 'purple'">
                    {{ row.type === "static" ? "静态组" : "动态组" }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column prop="level" label="分组等级" min-width="88" />
              <el-table-column prop="joinedAt" label="入组时间" min-width="152" />
            </el-table>
          </section>
          <section>
            <h3>备注</h3>
            <p class="hota-device-detail-drawer__remark">{{ remark || "—" }}</p>
          </section>
        </div>
      </el-tab-pane>
      <el-tab-pane label="升级日志" name="upgrade" lazy>
        <el-table :data="upgradeLogs" empty-text="暂无升级日志">
          <el-table-column prop="time" label="时间" min-width="152" />
          <el-table-column prop="action" label="版本" min-width="104" />
          <el-table-column prop="result" label="结果" min-width="84" />
        </el-table>
      </el-tab-pane>
      <el-tab-pane label="用户日志" name="user" lazy>
        <el-table :data="userLogs" empty-text="暂无用户日志">
          <el-table-column prop="time" label="时间" min-width="152" />
          <el-table-column prop="user" label="用户" min-width="80" />
          <el-table-column prop="action" label="操作" min-width="104" />
          <el-table-column prop="result" label="结果" min-width="68" />
        </el-table>
      </el-tab-pane>
    </el-tabs>
    <template #footer>
      <ButtonActions size="large"
        :primary-action="{ id: 'join-group', label: '加入分组' }"
        :secondary-actions="[{ id: 'delete', label: '删除' }]"
        @action="$emit('action', $event)" />
    </template>
  </HotaDrawer>
</template>

<script lang="ts">
import { ref } from "vue";
import type { PropType } from "vue";
import { DecorativeIcon, Icon } from "../../../assets/shared/icon.js";
import ButtonActions from "../button-actions/index.vue";
import HotaDrawer from "../drawer/index.vue";
import ReadOnlyForm from "../read-only-form/index.vue";

type DeviceField = { id: string; label: string; value?: string | number | null };
type DeviceGroup = { name: string; type: "static" | "dynamic"; level: string; joinedAt: string };
type DeviceLog = { time: string; action: string; result: string; user?: string };

export default {
  name: "DeviceDetailDrawer",
  components: { ButtonActions, DecorativeIcon, HotaDrawer, Icon, ReadOnlyForm },
  props: {
    modelValue: Boolean,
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
    return { activeTab: ref("basic") };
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
