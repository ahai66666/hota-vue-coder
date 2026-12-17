<template>
  <section class="gallery-box gallery-stack" data-block="form-block">
    <HotaSegmented v-model="mode" :options="modes" aria-label="表单组合布局" />
    <section v-for="sample in samples" :key="sample.id" :aria-labelledby="sample.id">
      <h2 :id="sample.id">{{ sample.label }}</h2>
      <FormBlock v-model="sample.values" :fields="sample.fields"
        :readonly="mode.startsWith('read-')" :label-position="mode.endsWith('-left') ? 'left' : 'top'" />
    </section>
  </section>
</template>

<script lang="ts">

import HotaSegmented from "../../../components/segmented/index.ts";
import { reactive, ref } from "vue";
import FormBlock from "../../../components/form-block/index.vue";

export default {
  name: "GalleryFormBlockSample",
  components: { HotaSegmented, FormBlock },
  setup() {
    const mode = ref("edit-top");
    const modes = [
      { label: "可编辑 · 上下", value: "edit-top" },
      { label: "可编辑 · 左右", value: "edit-left" },
      { label: "只读 · 上下", value: "read-top" },
      { label: "只读 · 左右", value: "read-left" },
    ];
    const fields = [
      { id: "name", label: "设备名称", value: "核心交换机 01" },
      { id: "address", label: "管理地址", value: "192.168.1.10" },
      { id: "location", label: "区域", value: "台北机房" },
      { id: "owner", label: "负责人", value: "网络运维组" },
      { id: "version", label: "固件版本", value: "V2.1.0" },
      { id: "remark", label: "备注", value: "核心网络接入设备" },
    ];
    const samples = reactive([2, 3, 4, 6].map(count => {
      const selected = fields.slice(0, count);
      return {
        id: "form-block-" + count,
        label: count > 4 ? "4 个以上字段" : count + " 个字段",
        fields: selected,
        values: Object.fromEntries(selected.map(({ id, value }) => [id, value])),
      };
    }));
    return { mode, modes, samples };
  },
};
</script>
