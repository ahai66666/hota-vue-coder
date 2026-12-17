<template>
  <StepTask v-model:active="active" v-model:collapsed="collapsed" :steps="steps"
    title="创建升级任务" account-name="管理员" submit-label="确认创建"
    :next-disabled="busy || !name.trim() || (active > 0 && !version)" @submit="submit">
    <template #navigation="{ collapsed: rail }">
      <HotaMenu :collapsed="rail" model-value="groups">
        <el-menu-item index="groups" @click="back">
          <Icon name="server" class="hota-menu-leading-icon" size="var(--size_level8)" />
          <template #title>设备分组</template>
        </el-menu-item>
      </HotaMenu>
    </template>
    <template #breadcrumb>
      <HotaBreadcrumb separator="/">
        <el-breadcrumb-item><a href="#blocks/card-group" @click.prevent="back">设备分组</a></el-breadcrumb-item>
        <el-breadcrumb-item>创建升级任务</el-breadcrumb-item>
      </HotaBreadcrumb>
    </template>
    <template #default="{ step }">
      <TitledCard :title="step.title">
        <HotaForm v-if="active < 2" label-position="left" label-width="auto" class="hota-form--wide-label-gap" @submit.prevent>
          <template v-if="active === 0">
            <el-form-item label="任务名称" required>
              <HotaInput v-model="name" maxlength="64" style="width: min(100%, 360px)" />
            </el-form-item>
            <el-form-item label="所属分组">{{ group }}</el-form-item>
            <el-form-item label="升级设备">{{ device }}</el-form-item>
          </template>
          <template v-else>
            <el-form-item label="目标版本" required>
              <HotaSelect v-model="version" placeholder="请选择目标版本" class="gallery-field-control">
                <el-option v-for="v in versions" :key="v" :value="v" :label="v" />
              </HotaSelect>
            </el-form-item>
            <el-form-item label="执行时间">创建后立即执行</el-form-item>
          </template>
        </HotaForm>
        <ReadOnlyForm v-else :fields="fields" />
        <HotaAlert v-if="error" type="error" :title="error" :closable="false" />
      </TitledCard>
    </template>
    <template #completed>
      <div class="gallery-stack">
        <HotaAlert type="success" title="升级任务已创建" :description="device + ' 正在升级至 ' + version" show-icon :closable="false" />
        <div><HotaButton type="primary" @click="back">返回设备分组</HotaButton></div>
      </div>
    </template>
  </StepTask>
</template>

<script lang="ts">

import HotaForm from "../../../components/form/index.ts";
import HotaSelect from "../../../components/select/index.vue";
import HotaButton from "../../../components/button/index.ts";
import HotaMenu from "../../../components/menu/index.vue";
import HotaInput from "../../../components/input/index.ts";
import HotaBreadcrumb from "../../../components/breadcrumb/index.ts";
import HotaAlert from "../../../components/alert/index.ts";
import { computed, ref, onUnmounted } from "vue";
import { Icon } from "../../../../assets/shared/icon.js";
import StepTask from "../../step-task/index.vue";
import TitledCard from "../../../components/card-block/titled-card.vue";
import ReadOnlyForm from "../../../components/read-only-form/index.vue";

export default {
  name: "UpgradeTask",
  components: { HotaForm, HotaSelect, HotaButton, HotaMenu, HotaInput, HotaBreadcrumb, HotaAlert, Icon, StepTask, TitledCard, ReadOnlyForm },
  setup() {
    document.title = "创建升级任务 · HOTA Server";
    const params = new URLSearchParams(window.location.search);
    const device = params.get("device") || "";
    const group = params.get("group") || "";
    const steps = [{ id: "task", title: "任务信息" }, { id: "version", title: "升级配置" }, { id: "review", title: "确认任务" }];
    const active = ref(0);
    const collapsed = ref(false);
    const name = ref(device + " 升级任务");
    const versions = ["V2.2.0", "V2.1.1"];
    const version = ref("");
    const busy = ref(false);
    const error = ref("");
    const fields = computed(() => [
      { id: "name", label: "任务名称", value: name.value.trim() },
      { id: "group", label: "所属分组", value: group },
      { id: "device", label: "升级设备", value: device },
      { id: "version", label: "目标版本", value: version.value },
      { id: "time", label: "执行时间", value: "创建后立即执行" },
    ]);
    let timer: number;
    function submit() {
      if (busy.value || !version.value || !name.value.trim()) return;
      error.value = "";
      busy.value = true;
      timer = window.setTimeout(() => {
        busy.value = false;
        error.value = "原分组页面未响应，请返回设备分组重新创建。";
      }, 3000);
      window.opener?.postMessage({ type: "upgrade-submit", name: name.value.trim(), version: version.value }, window.location.origin);
    }
    function receive(event: MessageEvent) {
      if (event.origin !== window.location.origin || event.source !== window.opener || event.data?.type !== "upgrade-result") return;
      window.clearTimeout(timer);
      busy.value = false;
      if (event.data.exists) active.value = steps.length;
      else error.value = "设备已删除，请返回设备分组。";
    }
    window.addEventListener("message", receive);
    onUnmounted(() => {
      window.clearTimeout(timer);
      window.removeEventListener("message", receive);
    });
    function back() {
      if (window.opener && !window.opener.closed) {
        window.opener.focus();
        window.close();
      } else window.location.href = window.location.pathname + "#blocks/card-group";
    }
    return { steps, active, collapsed, device, group, name, versions, version, busy, error, fields, submit, back };
  },
};
</script>
