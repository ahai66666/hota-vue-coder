<template>
  <section class="gallery-box gallery-stack" data-component="dialog">
    <section class="gallery-stack" aria-labelledby="dialog-basic">
      <h2 id="dialog-basic">基础功能对话框</h2>
      <div class="gallery-row">
        <HotaButton v-for="example in dialogExamples" :key="example.type" @click="openDialog(example)">
          {{ example.label }}
        </HotaButton>
      </div>
    </section>
    <section class="gallery-stack" aria-labelledby="dialog-custom">
      <h2 id="dialog-custom">自定义内容对话框</h2>
      <div class="gallery-row">
        <HotaButton v-for="size in customSizes" :key="size.id" @click="openCustomDialog(size.id)">
          {{ size.label }}
        </HotaButton>
      </div>
    </section>
    <HotaDialog v-model="dialog" :title="dialogExample.title" :status="dialogExample.type"
      :primary-action="{ id: 'confirm', label: '确认' }"
      @action="dialog = false">
      <p>{{ dialogExample.message }}</p>
    </HotaDialog>
    <HotaDialog v-model="customDialog" title="编辑设备" :size="customSize"
      :primary-action="{ id: 'save', label: '保存', disabled: !draftDeviceName.trim() }"
      @action="handleCustomDialogAction">
      <HotaForm label-position="top" @submit.prevent="handleCustomDialogAction('save')">
        <el-form-item label="设备名称" style="margin-bottom: 0">
          <HotaInput v-model="draftDeviceName" />
        </el-form-item>
      </HotaForm>
    </HotaDialog>
  </section>
</template>

<script lang="ts">

import HotaForm from "../../../components/form/index.ts";
import HotaButton from "../../../components/button/index.ts";
import HotaInput from "../../../components/input/index.ts";
import HotaDialog from "../../../components/dialog/index.vue";
import { ref } from "vue";

export default {
  name: "GalleryDialogSample",
  components: { HotaForm, HotaButton, HotaInput, HotaDialog },
  setup() {
    const dialog = ref(false);
    const dialogExamples = [
      { type: "info", label: "消息对话框", title: "维护通知", message: "设备将在今晚 22:00 开始维护。" },
      { type: "success", label: "成功对话框", title: "配置已保存", message: "设备将在下一次同步时应用新配置。" },
      { type: "warning", label: "告警对话框", title: "设备即将离线", message: "重启会暂时中断设备连接，请确认当前没有运行中的任务。" },
      { type: "error", label: "错误对话框", title: "同步失败", message: "设备未响应。请检查连接后重试。" },
    ];
    const dialogExample = ref(dialogExamples[0]);
    function openDialog(example: typeof dialogExamples[number]) {
      dialogExample.value = example;
      dialog.value = true;
    }
    const customDialog = ref(false);
    const customSizes = [
      { id: "small", label: "小 · 380px" },
      { id: "medium", label: "中 · 540px" },
      { id: "large", label: "大 · 1200px" },
    ] as const;
    const customSize = ref<(typeof customSizes)[number]["id"]>("small");
    const savedDeviceName = ref("网关 01");
    const draftDeviceName = ref("");
    function openCustomDialog(size: (typeof customSizes)[number]["id"]) {
      customSize.value = size;
      draftDeviceName.value = savedDeviceName.value;
      customDialog.value = true;
    }
    function handleCustomDialogAction(action: string) {
      if (action === "save") {
        const deviceName = draftDeviceName.value.trim();
        if (!deviceName) return;
        savedDeviceName.value = deviceName;
      }
      customDialog.value = false;
    }
    return { dialog, dialogExamples, dialogExample, openDialog, customDialog, customSizes, customSize, draftDeviceName, openCustomDialog, handleCustomDialogAction };
  },
};
</script>
