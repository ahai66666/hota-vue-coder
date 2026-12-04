<template>
  <section class="gallery-box gallery-stack" data-component="page-header">
    <section class="gallery-stack">
      <h2>一级页面</h2>
      <div class="gallery-row">
        <el-switch v-model="showDescription" active-text="显示描述" aria-label="显示描述" />
        <el-switch v-model="showAction" active-text="显示右侧按钮" aria-label="显示右侧按钮" />
      </div>
      <PageHeader title="设备概览" title-tag="h3">
        <template v-if="showDescription" #description>最近更新 10:30</template>
        <template v-if="showAction" #actions>
          <el-button size="large" @click="refreshCount++">刷新</el-button>
        </template>
      </PageHeader>
    </section>
    <section v-for="example in breadcrumbExamples" :key="example.label" class="gallery-stack">
      <h2>{{ example.label }}</h2>
      <PageHeader>
        <template #breadcrumb>
          <el-breadcrumb separator="/">
            <el-breadcrumb-item v-for="item in example.path" :key="item">{{ item }}</el-breadcrumb-item>
          </el-breadcrumb>
        </template>
      </PageHeader>
    </section>
    <p v-if="refreshCount" class="gallery-note" role="status">已刷新 {{ refreshCount }} 次</p>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";
import PageHeader from "../../../components/page-header/index.vue";

export default {
  name: "GalleryPageHeaderSample",
  components: { PageHeader },
  setup() {
    const showDescription = ref(true);
    const showAction = ref(true);
    const refreshCount = ref(0);
    const breadcrumbExamples = [
      { label: "二级页面", path: ["设备管理", "设备列表"] },
      { label: "三级及以上页面", path: ["设备管理", "设备列表", "设备详情"] },
    ];
    return { showDescription, showAction, refreshCount, breadcrumbExamples };
  },
};
</script>
