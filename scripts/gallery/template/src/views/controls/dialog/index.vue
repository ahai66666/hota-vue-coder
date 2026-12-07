<template>
  <section class="gallery-box gallery-stack" data-component="dialog">
    <section class="gallery-stack" aria-labelledby="dialog-basic">
      <h2 id="dialog-basic">基础功能对话框</h2>
      <div class="gallery-row">
        <el-button v-for="example in dialogExamples" :key="example.type" @click="openDialog(example)">
          {{ example.label }}
        </el-button>
      </div>
    </section>
    <section class="gallery-stack" aria-labelledby="dialog-custom">
      <h2 id="dialog-custom">自定义内容对话框</h2>
      <div class="gallery-row">
        <el-button v-for="size in customSizes" :key="size.id" @click="openCustomDialog(size.id)">
          {{ size.label }}
        </el-button>
      </div>
    </section>
    <el-dialog v-model="dialog">
      <template #header="{ titleId, titleClass }">
        <span :id="titleId" :class="[titleClass, 'hota-dialog-title']" role="heading" aria-level="2">
          <svg
            :class="['hota-dialog-status', 'hota-dialog-status--' + dialogExample.type]"
            viewBox="0 0 24 24" aria-hidden="true"
          >
            <path v-if="dialogExample.type === 'warning'" class="hota-dialog-status__fill" d="M10.3 3.1a2 2 0 0 1 3.4 0l9 15.4a2 2 0 0 1-1.7 3H3a2 2 0 0 1-1.7-3z" />
            <circle v-else class="hota-dialog-status__fill" cx="12" cy="12" r="11" />
            <path :d="dialogExample.symbol" class="hota-dialog-status__symbol" />
          </svg>
          <span>{{ dialogExample.title }}</span>
        </span>
      </template>
      <p>{{ dialogExample.message }}</p>
      <template #footer>
        <ButtonActions
          size="large"
          :primary-action="{ id: 'confirm', label: '确认' }"
          :secondary-actions="[{ id: 'cancel', label: '取消' }]"
          @action="dialog = false"
        />
      </template>
    </el-dialog>
    <el-dialog v-model="customDialog" class="hota-dialog-custom-content" title="编辑设备"
      :class="'hota-dialog--' + customSize">
      <el-form label-position="top" @submit.prevent="handleCustomDialogAction('save')">
        <el-form-item label="设备名称" style="margin-bottom: 0">
          <el-input v-model="draftDeviceName" />
        </el-form-item>
      </el-form>
      <template #footer>
        <ButtonActions
          size="large"
          :primary-action="{ id: 'save', label: '保存', disabled: !draftDeviceName.trim() }"
          :secondary-actions="[{ id: 'cancel', label: '取消' }]"
          @action="handleCustomDialogAction"
        />
      </template>
    </el-dialog>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";
import ButtonActions from "../../../components/button-actions/index.vue";

export default {
  name: "GalleryDialogSample",
  components: { ButtonActions },
  setup() {
    const dialog = ref(false);
    const dialogExamples = [
      { type: "info", symbol: "M12 11v5m0-8h.01", label: "消息对话框", title: "维护通知", message: "设备将在今晚 22:00 开始维护。" },
      { type: "success", symbol: "m8 12 2.5 2.5L16 9", label: "成功对话框", title: "配置已保存", message: "设备将在下一次同步时应用新配置。" },
      { type: "warning", symbol: "M12 9v5m0 3h.01", label: "告警对话框", title: "设备即将离线", message: "重启会暂时中断设备连接，请确认当前没有运行中的任务。" },
      { type: "error", symbol: "m9 9 6 6m0-6-6 6", label: "错误对话框", title: "同步失败", message: "设备未响应。请检查连接后重试。" },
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
