<template>
  <section data-component="read-only-form" class="gallery-box gallery-stack">
    <section>
      <h2>上下布局（默认）</h2>
      <ReadOnlyForm :fields="readOnlyFields" @edit="editName" />
    </section>
    <section>
      <h2>左右布局</h2>
      <ReadOnlyForm :fields="readOnlyFields" label-position="left" @edit="editName" />
    </section>
    <HotaDialog v-model="editing" title="编辑设备名称"
      :primary-action="{ id: 'save', label: '保存', disabled: !draftName.trim() }"
      @action="handleEditAction">
      <HotaInput v-model="draftName" aria-label="设备名称" @keydown.enter="saveName" />
    </HotaDialog>
  </section>
</template>

<script lang="ts">

import HotaInput from "../../../components/input/index.ts";
import HotaDialog from "../../../components/dialog/index.vue";
import { ref } from "vue";
import ReadOnlyForm from "../../../components/read-only-form/index.vue";

export default {
  name: "GalleryReadOnlyFormSample",
  components: { HotaInput, HotaDialog, ReadOnlyForm },
  setup() {
    const readOnlyFields = ref([
      { id: "name", label: "设备名称", value: "核心交换机 01", editable: true },
      { id: "address", label: "设备地址", value: "192.168.1.10" },
      { id: "warnings", label: "告警数量", value: 0 },
      { id: "remark", label: "备注", value: null },
    ]);
    const editing = ref(false);
    const draftName = ref("");
    function editName() {
      draftName.value = String(readOnlyFields.value[0].value);
      editing.value = true;
    }
    function saveName() {
      const name = draftName.value.trim();
      if (!name) return;
      readOnlyFields.value[0].value = name;
      editing.value = false;
    }
    function handleEditAction(action: string) {
      if (action === "save") saveName();
      else if (action === "cancel") editing.value = false;
    }
    return { readOnlyFields, editing, draftName, editName, saveName, handleEditAction };
  },
};
</script>
