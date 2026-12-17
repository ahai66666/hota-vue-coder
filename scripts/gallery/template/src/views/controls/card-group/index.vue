<template>
  <section class="gallery-stack" data-block="card-group">
    <h2 v-if="!example || example === 'device-statistic-tabs'">卡片页签 · 切换表格数据</h2>
    <div v-if="!example || example === 'device-statistic-tabs'" class="gallery-card-tabs-stage">
      <CardGroup v-model="activeTab" :tabs="tabs">
        <template #tab="{ tab }">
          <SectionCard class="hota-section--flat hota-card-tabs__label">
            <DeviceStatistic :title="tab.label" :value="tab.records.length" :icon-tone="tab.iconTone" />
          </SectionCard>
        </template>
        <template #default="{ tab }">
          <DeviceTableCard :records="tab.records" @status-change="updateStatus" />
        </template>
      </CardGroup>
    </div>
    <div v-if="!example || example === 'device-group-columns'" class="gallery-row">
      <h2 id="card-group-columns-title">设备分组</h2>
      <HotaSwitch v-model="fillGroupHeight" active-text="固定高度" aria-label="固定高度" />
    </div>
    <div v-if="!example || example === 'device-group-columns'" class="gallery-card-tabs-stage"
      :class="fillGroupHeight ? 'gallery-group-fixed' : 'gallery-group-auto'">
      <CardGroupColumns :fill-height="fillGroupHeight" aria-labelledby="card-group-columns-title">
        <template #left>
          <DeviceGroupExample ref="groupEditor" @static-groups="staticGroups = $event" :selected-id="selectedGroup.id" @select="selectedGroup = $event" />
        </template>
        <template #right-top>
          <DeviceInfoCard v-if="featured" :name="featured.name"
            :description="`部署于${featured.location}，当前分组为「${selectedGroup.label}」。${selectedGroup.description || ''}`"
            :fields="featuredFields" :collapsible="false">
            <template #actions>
              <ButtonActions size="large" role="group" :aria-label="`${featured.name} 操作`"
                :secondary-actions="featuredActions" @action="handleFeaturedAction" />
            </template>
          </DeviceInfoCard>
          <SectionCard v-else :title="selectedGroup.label" class="hota-section--flat">
            <HotaEmpty description="该分组暂无设备" />
          </SectionCard>
        </template>
        <template #right-bottom>
          <div class="gallery-group-table" tabindex="-1" :aria-label="`分组设备列表：${selectedGroup.label}`">
            <DeviceTableCard :key="selectedGroup.id" :aria-label="`${selectedGroup.label}设备表格`" class="gallery-card-table--compact-search"
              :records="regionalRecords" :columns="regionalColumns">
              <template #toolbar-actions="{ selected }">
                <div class="gallery-card-table-actions">
                  <ButtonActions size="large" role="group" aria-label="设备操作"
                    :secondary-actions="[
                      { id: 'move', label: '批量移动', disabled: !selected.length },
                      { id: 'delete', label: '批量删除', disabled: !selected.length },
                      { id: 'import', label: '导入设备' },
                    ]" :primary-action="{ id: 'add', label: '添加设备' }"
                    @action="handleToolbar(selected, $event)" />
                </div>
              </template>
              <template #cell="{ row, field }">
                <StatusTag v-if="field.key === 'upgradeStatus'" :text="row.upgradeStatus" :tone="row.upgradeTone" />
                <StatusTag v-else-if="field.key === 'onlineStatus'" :text="row.onlineStatus"
                  :tone="row.status === '离线' ? 'neutral' : 'success'" />
                <span v-else class="hota-table-cell-text">{{ row[field.key] }}</span>
              </template>
              <template #row-actions="{ row }">
                <TableActions :actions="regionalRowActions" @action="handleRowAction(row, $event)" />
              </template>
            </DeviceTableCard>
          </div>
        </template>
      </CardGroupColumns>
    </div>
  </section>
  <HotaDialog v-model="editorOpen" :title="editorTitle"
    :primary-action="{ id: 'save', label: editorMode === 'import' ? '导入' : '添加', disabled: reading || !inputText.trim() || !!inputError }"
    @action="saveEditor">
    <HotaForm label-position="top" @submit.prevent>
      <el-form-item v-if="editorMode === 'import'" label="您可以通过导入本地分组文件快速实现线上建立组" style="margin-bottom: 0">
        <HotaUpload v-model:file-list="files" drag accept=".txt,.csv" style="width: 100%"
          :on-change="readNames" :on-remove="clearFile" :error="fileError || inputError"
          description="支持单列 CSV 或 TXT，每行一个设备名称" />
      </el-form-item>
      <template v-else>
        <el-form-item label="设备名称" :error="inputError">
          <HotaInput v-model="inputText" />
        </el-form-item>
        <p v-if="selectedGroup.id.startsWith('dynamic-')">设备将添加到{{ selectedGroup.region }}，符合规则后显示在当前动态分组。</p>
        <p v-else>目标分组「{{ selectedGroup.label }}」</p>
      </template>
    </HotaForm>
  </HotaDialog>
  <HotaDialog v-model="actionOpen" :title="batch ? (deleting ? '批量删除' : '批量移动') : (deleting ? '删除设备' : '移动分组')"
    :status="deleting ? 'error' : undefined"
    :primary-action="deleting ? { id: 'delete', label: '删除', type: 'danger' } : { id: 'move', label: '移动', disabled: !destination }"
    @action="confirmRowAction">
    <p v-if="deleting">确定删除{{ subject }}？删除后无法恢复。</p>
    <HotaForm v-else label-position="top" @submit.prevent>
      <el-form-item :label="'将' + subject + '移动至'" style="margin-bottom: 0">
        <HotaTreeSelect v-model="targetId" :data="targets" node-key="id" check-strictly default-expand-all
          aria-label="目标静态分组" placeholder="请选择其他静态分组" style="width: 100%" />
      </el-form-item>
    </HotaForm>
  </HotaDialog>
  <DeviceRecordDrawer v-model="drawerOpen" :record="detailDevice" :groups="detailGroups" />
</template>

<script lang="ts">

import HotaForm from "../../../components/form/index.ts";
import HotaSwitch from "../../../components/switch/index.ts";
import HotaInput from "../../../components/input/index.ts";
import HotaTreeSelect from "../../../components/tree-select/index.ts";
import HotaEmpty from "../../../components/empty/index.ts";
import { computed, ref, onUnmounted } from "vue";
import HotaMessage from "../../../components/message/index.ts";
import ButtonActions from "../../../components/button-actions/index.vue";
import { devicesInGroup, groupDeviceRecords } from "../../../api/group-devices.ts";
import type { GroupRule } from "../../../api/group-devices.ts";
import CardGroup from "../../../components/card-group/index.vue";
import CardGroupColumns from "../../../components/card-group/columns.vue";
import DeviceGroupExample from "../card-block/device-group-example.vue";
import DeviceInfoCard from "../../../components/card-block/device-info-card.vue";
import SectionCard from "../../../components/section-card/index.vue";
import DeviceStatistic from "../../../components/card-block/device-statistic.vue";
import DeviceTableCard from "../../../components/card-block/device-table-card.vue";
import StatusTag from "../../../components/status-tag/index.vue";
import TableActions from "../../../components/table/actions.vue";
import HotaUpload from "../../../components/upload/index.vue";
import HotaDialog from "../../../components/dialog/index.vue";
import DeviceRecordDrawer from "../device-record-drawer.vue";

export default {
  name: "GalleryCardGroupSample",
  props: { example: String },
  components: { HotaForm, HotaSwitch, HotaInput, HotaTreeSelect, HotaEmpty, HotaUpload, HotaDialog, ButtonActions, CardGroup, CardGroupColumns, DeviceGroupExample, DeviceInfoCard, SectionCard, DeviceStatistic, DeviceTableCard,
    StatusTag, TableActions, DeviceRecordDrawer },
  setup() {
    const fillGroupHeight = ref(false);
    const activeTab = ref("online");
    const groups = [
      { id: "online", label: "在线设备", iconTone: "green", status: "在线" },
      { id: "maintenance", label: "维护中设备", iconTone: "orange", status: "维护中" },
      { id: "offline", label: "离线设备", iconTone: "red", status: "离线" },
      { id: "all", label: "全部设备", iconTone: "blue" },
    ];
    const records = ref(groupDeviceRecords);
    const selectedGroup = ref<{ id: string; label: string; description?: string; region: string; children?: unknown[]; rule?: GroupRule }>({
      id: "static-0", label: groupDeviceRecords[0].location, region: groupDeviceRecords[0].location, children: [],
    });
    const featured = computed(() => regionalRecords.value[0]);
    const managementAddress = computed(() => featured.value?.address ?? "");
    const featuredActions = [
      { id: "edit", label: "编辑分组" },
      { id: "details", label: "查看详情" },
      { id: "upgrade", label: "创建升级任务" },
    ];
    const featuredFields = computed(() => {
      const device = featured.value;
      if (!device) return [];
      return [
        { id: "address", label: "管理地址", value: managementAddress.value },
        ...(device.upgradeTask ? [{ id: "task", label: "升级任务", value: device.upgradeTask }] : []),
        { id: "location", label: "区域", value: device.location },
        { id: "owner", label: "负责人", value: "网络运维组" },
        { id: "firmware", label: "固件版本", value: "V2.1.0" },
        { id: "status", label: "状态", value: device.status },
        { id: "rack", label: "机柜", value: "A" + String(device.id + 1).padStart(2, "0") },
        { id: "ports", label: "端口数量", value: "48" },
      ];
    });
    const regionalRecords = computed(() => devicesInGroup(records.value, selectedGroup.value));

    const drawerOpen = ref(false);
    const detailDevice = ref<typeof groupDeviceRecords[number]>();
    const detailGroups = ref<{ name: string; type: "static" | "dynamic"; level: string; joinedAt: string }[]>([]);

    function openDeviceDetails(row: typeof groupDeviceRecords[number]) {
      const group = selectedGroup.value;
      detailDevice.value = row;
      detailGroups.value = [{
        name: group.label, type: group.id.startsWith("dynamic-") ? "dynamic" : "static",
        level: group.children ? "一级" : "二级", joinedAt: "—",
      }];
      drawerOpen.value = true;
    }

    const regionalColumns = ref([
      { key: "name", title: "设备名称", minWidth: 100 },
      { key: "upgradeStatus", title: "升级状态", minWidth: 104 },
      { key: "onlineStatus", title: "在线状态", minWidth: 100 },
      { key: "location", title: "区域", minWidth: 100 },
      { key: "status", title: "状态", minWidth: 80 },
    ]);
    const regionalRowActions = [
      { id: "details", label: "查看详情", icon: "file-text" },
      { id: "move", label: "移动分组", icon: "folder-input" },
      { id: "delete", label: "删除", icon: "trash-2" },
    ];
    type StaticGroup = { id: string; label: string; region: string; children?: StaticGroup[] };
    const staticGroups = ref<StaticGroup[]>([]);
    type Device = typeof groupDeviceRecords[number];
    const pending = ref<Device[]>([]);
    const batch = ref(false);
    const subject = computed(() => batch.value ? "选中的 " + pending.value.length + " 台设备" : "「" + pending.value[0]?.name + "」");
    const actionOpen = ref(false);
    const deleting = ref(false);
    const targetId = ref<string>();
    const targets = computed(() => {
      const row = pending.value[0];
      const current = row?.staticGroupId ?? staticGroups.value.find(root => root.region === row?.location)?.id;
      const disabled = (id: string) => (pending.value.length === 1 && id === current) || id === selectedGroup.value.id;
      return staticGroups.value.map(root => ({
        id: root.id, label: root.label, disabled: disabled(root.id),
        children: root.children?.filter(child => !disabled(child.id)),
      })).filter(root => !root.disabled || root.children?.length);
    });
    const destination = computed(() => targets.value.flatMap(root => [
      ...(root.disabled ? [] : [root]), ...(root.children ?? []),
    ]).find(group => group.id === targetId.value));
    function handleRowAction(row: typeof groupDeviceRecords[number], action: string) {
      if (action === "details") return openDeviceDetails(row);
      openAction([row], action, false);
    }
    function openAction(rows: Device[], action: string, multiple: boolean) {
      batch.value = multiple;
      pending.value = [...rows];
      deleting.value = action === "delete";
      targetId.value = undefined;
      if (!deleting.value && !targets.value.length) return HotaMessage.info("请先创建其他静态分组");
      actionOpen.value = true;
    }
    function confirmRowAction(action: string) {
      const ids = new Set(pending.value.map(row => row.id));
      if (!ids.size || action === "cancel") {
        actionOpen.value = false;
        return;
      }
      if (action === "delete") {
        records.value = records.value.filter(row => !ids.has(row.id));
        HotaMessage.success("已删除" + subject.value);
      } else if (action === "move") {
        const group = destination.value;
        if (!group) return;
        records.value = records.value.map(row => ids.has(row.id) ? { ...row, staticGroupId: group.id } : row);
        HotaMessage.success("已移动至「" + group.label + "」");
      }
      actionOpen.value = false;
    }

    const tabs = computed(() => groups.map(group => ({
      id: group.id,
      label: group.label,
      iconTone: group.iconTone,
      records: group.status ? records.value.filter(row => row.status === group.status) : records.value,
    })));

    function updateStatus({ ids, status }: { ids: (string | number)[]; status: string }) {
      const changed = new Set(ids);
      records.value = records.value.map(row => changed.has(row.id) ? { ...row, status } : row);
    }

    const groupEditor = ref();
    const editorOpen = ref(false);
    const editorMode = ref("");
    const inputText = ref("");
    const editorTitle = computed(() => editorMode.value === "import" ? "导入设备" : "添加设备");
    const names = computed(() => inputText.value.split(/\r?\n/).map(name => name.trim()).filter(Boolean));
    const inputError = computed(() => {
      const list = names.value;
      if (new Set(list).size !== list.length || records.value.some(row => list.includes(row.name))) return "设备名称重复，请修改";
      return list.some(name => name.includes(",")) ? "请使用单列名单，每行一个设备名称" : "";
    });
    type ImportFile = { uid: number; name: string; raw?: File };
    const files = ref<ImportFile[]>([]);
    const fileError = ref("");
    const reading = ref(false);
    function clearFile() {
      files.value = [];
      fileError.value = "";
      inputText.value = "";
      reading.value = false;
    }
    async function readNames(file: ImportFile) {
      clearFile();
      if (!file.raw || !/\.(txt|csv)$/i.test(file.name)) {
        fileError.value = "请选择 CSV 或 TXT 文件";
        return;
      }
      files.value = [file];
      reading.value = true;
      try {
        const text = (await file.raw.text()).replace(/^设备名称(?:\r?\n|$)/, "");
        if (files.value[0]?.uid !== file.uid) return;
        inputText.value = text;
        if (!text.trim()) fileError.value = "名单为空，请重新选择文件";
      } catch {
        if (files.value[0]?.uid === file.uid) fileError.value = "文件读取失败，请重新选择";
      } finally {
        if (files.value[0]?.uid === file.uid) reading.value = false;
      }
    }
    function handleToolbar(rows: Device[], action: string) {
      if (action === "move" || action === "delete") return openAction(rows, action, true);
      editorMode.value = action;
      clearFile();
      editorOpen.value = true;
    }
    function handleFeaturedAction(action: string) {
      const group = selectedGroup.value;
      if (action === "edit") return groupEditor.value.editGroup(group.id, group.id.startsWith("dynamic-") ? "dynamic" : "static");
      if (!featured.value) return;
      if (action === "details") return openDeviceDetails(featured.value);
      const device = featured.value;
      const url = new URL(window.location.href);
      url.searchParams.set("upgrade", String(device.id));
      url.searchParams.set("device", device.name);
      url.searchParams.set("group", group.label);
      const page = window.open(url.href, "_blank");
      if (!page) return HotaMessage.error("请允许打开新标签页后重试");
      upgradePages.set(page, device.id);
    }
    const upgradePages = new Map<Window, number>();
    function receiveUpgrade(event: MessageEvent) {
      if (event.origin !== window.location.origin || event.data?.type !== "upgrade-submit") return;
      const page = event.source as Window;
      const id = upgradePages.get(page);
      if (!id || typeof event.data.name !== "string" || !event.data.name.trim()) return;
      const exists = records.value.some(row => row.id === id);
      if (exists) {
        records.value = records.value.map(row => row.id === id ? {
          ...row, upgradeTask: event.data.name + " · " + event.data.version,
          upgradeStatus: "升级中", upgradeTone: "info",
        } : row);
      }
      page.postMessage({ type: "upgrade-result", exists }, event.origin);
      upgradePages.delete(page);
    }
    window.addEventListener("message", receiveUpgrade);
    onUnmounted(() => window.removeEventListener("message", receiveUpgrade));
    let nextId = Math.max(...records.value.map(row => row.id)) + 1;
    function saveEditor(action: string) {
      if (action === "cancel") {
        editorOpen.value = false;
        return;
      }
      if (!inputText.value.trim() || inputError.value) return;
      const group = selectedGroup.value;
      const added = names.value.map(name => ({
        id: nextId++, name, location: group.region, address: "—", status: "离线",
        staticGroupId: group.id.startsWith("static-") ? group.id : undefined,
        upgradeTask: undefined, upgradeStatus: "待升级", upgradeTone: "neutral", lastActiveAt: "",
      }));
      records.value = [...added, ...records.value];
      HotaMessage.success("已添加 " + added.length + " 台设备");
      editorOpen.value = false;
    }

    return {
      activeTab, tabs, fillGroupHeight, selectedGroup, featured, featuredFields, featuredActions, regionalRecords, updateStatus, handleFeaturedAction,
      regionalColumns,
      staticGroups, actionOpen, deleting, targetId, targets, destination, handleRowAction, confirmRowAction,
      groupEditor, batch, subject, editorOpen, editorMode, editorTitle, inputText, inputError, files, fileError, reading, clearFile, readNames, handleToolbar, saveEditor,
      regionalRowActions, drawerOpen, detailDevice, detailGroups, openDeviceDetails,
    };
  },
};
</script>

<style>
.gallery-group-fixed {
  block-size: calc(100dvh - 4rem);
}
.gallery-group-auto {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  min-block-size: calc(100dvh - 4rem);
}
.gallery-group-table {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
}
</style>
