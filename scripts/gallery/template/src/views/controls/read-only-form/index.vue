<template>
  <section data-component="read-only-form" class="gallery-box gallery-stack">
    <section>
      <h2>上下布局（默认）</h2>
      <ReadOnlyForm :fields="readOnlyFields" />
    </section>
    <section>
      <h2>左右布局</h2>
      <ReadOnlyForm :fields="readOnlyFields" label-position="left" />
    </section>
  </section>
</template>

<script lang="ts">
import {  } from "vue";
import ReadOnlyForm from "../../../components/read-only-form/index.vue";

export default {
  name: "GalleryReadOnlyFormSample",
  components: { ReadOnlyForm },
  setup() {
    const readOnlyFields = [
      { id: "name", label: "设备名称", value: "核心交换机 01" },
      { id: "address", label: "设备地址", value: "192.168.1.10" },
      { id: "warnings", label: "告警数量", value: 0 },
      { id: "remark", label: "备注", value: null },
    ];
    return { readOnlyFields };
  },
};
</script>
