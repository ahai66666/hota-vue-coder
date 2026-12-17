<template>
  <section class="gallery-stack" data-pattern="step-task">
    <StepTask v-model:active="active" v-model:collapsed="collapsed" :steps="steps" :next-disabled="nextDisabled"
      title="设备配置" account-name="管理员" class="gallery-first-level-page" submit-label="提交配置"
      @submit="active = steps.length">
      <template #navigation="{ collapsed: isCollapsed }">
        <HotaMenu :collapsed="isCollapsed" model-value="devices" aria-label="设备管理导航">
          <el-menu-item index="devices" @click="openOverview">
            <Icon name="server" class="hota-menu-leading-icon" size="var(--size_level8)" />
            <template #title>设备概览</template>
          </el-menu-item>
        </HotaMenu>
      </template>
      <template #breadcrumb>
        <HotaBreadcrumb separator="/">
          <el-breadcrumb-item><a href="#patterns/first-level-page">设备概览</a></el-breadcrumb-item>
          <el-breadcrumb-item>设备配置</el-breadcrumb-item>
        </HotaBreadcrumb>
      </template>
      <template #default="{ step }">
        <TitledCard :title="step.title">
          <HotaForm v-if="step.id === 'device'" label-position="left" label-width="auto" class="hota-form--wide-label-gap" @submit.prevent>
            <el-form-item label="设备名称" required>
              <HotaInput v-model="deviceName" class="gallery-field-control" placeholder="请输入设备名称" />
            </el-form-item>
            <el-form-item label="部署区域" required>
              <HotaSelect v-model="region" class="gallery-field-control" placeholder="请选择部署区域">
                <el-option label="台北机房" value="台北机房" />
                <el-option label="新竹机房" value="新竹机房" />
              </HotaSelect>
            </el-form-item>
          </HotaForm>
          <HotaForm v-else-if="step.id === 'network'" label-position="left" label-width="auto" class="hota-form--wide-label-gap" @submit.prevent>
            <el-form-item label="网络模式" required>
              <HotaSelect v-model="networkMode" class="gallery-field-control" placeholder="请选择网络模式">
                <el-option label="自动分配" value="自动分配" />
                <el-option label="手动配置" value="手动配置" />
              </HotaSelect>
            </el-form-item>
            <el-form-item v-if="networkMode === '手动配置'" label="管理地址" required :error="addressError">
              <HotaInput v-model="address" class="gallery-field-control" placeholder="例如 192.168.1.10" />
            </el-form-item>
          </HotaForm>
          <ReadOnlyForm v-else :fields="reviewFields" />
        </TitledCard>
      </template>
      <template #completed>
        <div class="gallery-stack">
          <HotaAlert title="示例配置已提交" type="success" show-icon :closable="false" />
          <div class="gallery-row"><HotaButton @click="restart">重新配置</HotaButton></div>
        </div>
      </template>
    </StepTask>
  </section>
</template>

<script lang="ts">

import HotaForm from "../../../components/form/index.ts";
import HotaSelect from "../../../components/select/index.vue";
import HotaButton from "../../../components/button/index.ts";
import HotaMenu from "../../../components/menu/index.vue";
import HotaInput from "../../../components/input/index.ts";
import HotaBreadcrumb from "../../../components/breadcrumb/index.ts";
import HotaAlert from "../../../components/alert/index.ts";
import { computed, ref } from "vue";
import { Icon } from "../../../../assets/shared/icon.js";
import TitledCard from "../../../components/card-block/titled-card.vue";
import ReadOnlyForm from "../../../components/read-only-form/index.vue";
import StepTask from "../../step-task/index.vue";

export default {
  name: "GalleryStepTaskSample",
  components: { HotaForm, HotaSelect, HotaButton, HotaMenu, HotaInput, HotaBreadcrumb, HotaAlert, Icon, ReadOnlyForm, StepTask, TitledCard },
  setup() {
    const steps = [
      { id: "device", title: "设备信息" },
      { id: "network", title: "网络配置" },
      { id: "review", title: "确认配置" },
    ];
    const active = ref(0);
    const collapsed = ref(false);
    const deviceName = ref("核心交换机 03");
    const region = ref("台北机房");
    const networkMode = ref("自动分配");
    const address = ref("");
    const addressValid = computed(() => {
      const octets = address.value.trim().split(".");
      return octets.length === 4 && octets.every(octet => /^\d{1,3}$/.test(octet) && Number(octet) <= 255);
    });
    const addressError = computed(() => address.value.trim() && !addressValid.value ? "请输入有效的 IPv4 地址" : "");
    const nextDisabled = computed(() => {
      if (active.value === 0) return !deviceName.value.trim() || !region.value;
      return active.value === 1 && networkMode.value === "手动配置" && !addressValid.value;
    });
    const reviewFields = computed(() => [
      { id: "name", label: "设备名称", value: deviceName.value.trim() },
      { id: "region", label: "部署区域", value: region.value },
      { id: "network", label: "网络模式", value: networkMode.value },
      { id: "address", label: "管理地址", value: networkMode.value === "手动配置" ? address.value.trim() : "自动分配" },
    ]);
    function restart() {
      active.value = 0;
    }
    function openOverview() {
      window.location.hash = "#patterns/first-level-page";
    }
    return { steps, active, collapsed, deviceName, region, networkMode, address, addressError, nextDisabled, reviewFields, restart, openOverview };
  },
};
</script>
