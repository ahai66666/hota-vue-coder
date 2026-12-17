<template>
  <section class="gallery-box gallery-stack" data-component="form">
    <section v-for="example in formExamples" :key="example.position" :aria-labelledby="'form-' + example.position">
      <h2 :id="'form-' + example.position">{{ example.title }}</h2>
      <HotaForm :ref="instance => setFormRef(example.position, instance)" :model="example.values"
        :rules="rules" :label-position="example.position"
        :label-width="example.position === 'left' ? 'auto' : undefined"
        :class="{ 'hota-form--wide-label-gap': example.position === 'left' }"
        @submit.prevent="submitForm(example)">
        <el-form-item label="设备名称" prop="name">
          <HotaInput v-model="example.values.name" placeholder="输入设备名称" clearable />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <HotaInput v-model="example.values.remark" placeholder="选填" clearable />
        </el-form-item>
        <el-form-item :label="example.position === 'left' ? ' ' : undefined">
          <HotaButton type="primary" native-type="submit">校验表单</HotaButton>
        </el-form-item>
      </HotaForm>
      <p v-if="example.passed" class="gallery-note" role="status">表单校验通过</p>
    </section>
  </section>
</template>

<script lang="ts">

import HotaForm from "../../../components/form/index.ts";
import HotaButton from "../../../components/button/index.ts";
import HotaInput from "../../../components/input/index.ts";
import { reactive } from "vue";

export default {
  components: { HotaForm, HotaButton, HotaInput },
  name: "GalleryFormSample",
  setup() {
    const form = reactive({name:""});
    const rules = {name:[{required:true,message:"请输入设备名称",trigger:"blur"}]};
    const formExamples = reactive([
      { position: "top", title: "上下布局（默认）", values: { name: "", remark: "" }, passed: false },
      { position: "left", title: "左右布局", values: { name: "", remark: "" }, passed: false },
    ]);
    const formRefs = new Map();
    function setFormRef(position: string, instance) {
      if (instance) formRefs.set(position, instance);
      else formRefs.delete(position);
    }
    async function submitForm(example: (typeof formExamples)[number]) {
      example.passed = false;
      const instance = formRefs.get(example.position);
      if (instance) example.passed = await instance.validate().catch(() => false);
    }
    return { form, rules, formExamples, setFormRef, submitForm };
  },
};
</script>
