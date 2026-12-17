<template>
  <section class="gallery-box" data-block="device-detail-drawer">
    <HotaLink v-if="!removed" href="#blocks/device-detail-drawer" @click.prevent="drawerOpen = true">核心交换机 01</HotaLink>
    <HotaButton v-else @click="resetDevice">恢复示例设备</HotaButton>
    <DeviceDetailDrawer v-model="drawerOpen" device-name="核心交换机 01" serial-number="HOTA-SW-00241"
      system-version="V2.1.0" :status-fields="statusFields" :fields="deviceFields" :groups="groups"
      :upgrade-logs="upgradeLogs" :user-logs="userLogs" remark="负责台北机房的核心网络接入。"
      @action="openAction" />
    <HotaDialog v-model="actionOpen" append-to-body :title="pendingAction === 'delete' ? '删除设备' : '加入分组'" :status="pendingAction === 'delete' ? 'error' : undefined"
      :primary-action="{ id: 'confirm', type: pendingAction === 'delete' ? 'danger' : 'primary', label: pendingAction === 'delete' ? '删除' : '加入', disabled: pendingAction !== 'delete' && !selectedGroup }"
      @action="applyAction">
      <p v-if="pendingAction === 'delete'">确认从示例列表中删除「核心交换机 01」？</p>
      <HotaSelect v-else v-model="selectedGroup" placeholder="请选择分组" aria-label="选择分组">
        <el-option v-for="group in availableGroups" :key="group.name" :label="group.name" :value="group.name"
          :disabled="groups.some(entry => entry.name === group.name)" />
      </HotaSelect>
    </HotaDialog>
  </section>
</template>

<script lang="ts">

import HotaSelect from "../../../components/select/index.vue";
import HotaButton from "../../../components/button/index.ts";
import HotaLink from "../../../components/link/index.ts";
import HotaDialog from "../../../components/dialog/index.vue";
import { ref } from "vue";
import DeviceDetailDrawer from "../../../components/device-detail-drawer/index.vue";

export default {
  name: "GalleryDeviceDetailDrawerSample",
  components: { HotaSelect, HotaButton, HotaLink, HotaDialog, DeviceDetailDrawer },
  setup() {
    const drawerOpen = ref(false);
    const actionOpen = ref(false);
    const removed = ref(false);
    const pendingAction = ref("");
    const selectedGroup = ref("");
    const statusFields = [
      { id: "upgrade-status", label: "系统升级状态", value: "升级成功" },
      { id: "upgrade-time", label: "更新升级时间", value: "2026-12-02 16:20" },
      { id: "registered-at", label: "设备注册时间", value: "2026-11-21 10:15" },
      { id: "last-active", label: "最新活跃时间", value: "2026-12-03 09:42" },
    ];
    const deviceFields = [
      { id: "model", label: "型号代码", value: "HOTA SW-48" },
      { id: "mac", label: "MAC地址", value: "02:00:00:00:00:48" },
      { id: "ip", label: "IP地址", value: "192.168.1.10" },
      { id: "login-user", label: "登录用户", value: "管理员" },
    ];
    const availableGroups = [
      { name: "核心网络", type: "static", level: "一级" },
      { name: "台北机房", type: "dynamic", level: "二级" },
      { name: "重点巡检", type: "static", level: "二级" },
    ] as const;
    const initialGroups = [
      { ...availableGroups[0], joinedAt: "2026-11-21 10:30" },
      { ...availableGroups[1], joinedAt: "2026-11-21 10:32" },
    ];
    const groups = ref<Array<(typeof availableGroups)[number] & { joinedAt: string }>>([...initialGroups]);
    const upgradeLogs = [
      { time: "2026-12-02 16:20", action: "V2.1.0", result: "成功" },
      { time: "2026-11-25 14:05", action: "V2.0.0", result: "成功" },
    ];
    const userLogs = [
      { time: "2026-12-03 09:42", user: "管理员", action: "同步设备状态", result: "成功" },
    ];
    function openAction(action: string) {
      pendingAction.value = action;
      selectedGroup.value = "";
      actionOpen.value = true;
    }
    function applyAction(action: string) {
      if (action === "confirm") {
        if (pendingAction.value === "delete") {
          drawerOpen.value = false;
          removed.value = true;
        } else {
          const group = availableGroups.find(item => item.name === selectedGroup.value);
          if (group && !groups.value.some(item => item.name === group.name)) {
            const joinedAt = new Date().toLocaleString("sv-SE", { timeZone: "Asia/Taipei" }).slice(0, 16);
            groups.value.push({ ...group, joinedAt });
          }
        }
      }
      actionOpen.value = false;
    }
    function resetDevice() {
      groups.value = [...initialGroups];
      removed.value = false;
    }
    return {
      drawerOpen, actionOpen, removed, pendingAction, selectedGroup, statusFields, deviceFields,
      groups, availableGroups, upgradeLogs, userLogs, openAction, applyAction, resetDevice,
    };
  },
};
</script>
