<template>
  <section class="gallery-box gallery-stack" data-component="tabs">
    <section aria-labelledby="tabs-standard-demo">
      <h2 id="tabs-standard-demo">基础标签页</h2>
      <el-tabs v-model="tab">
        <el-tab-pane label="概览" name="overview">设备运行概况</el-tab-pane>
        <el-tab-pane label="详情" name="detail">查看设备连接状态和设置。</el-tab-pane>
      </el-tabs>
    </section>

    <section aria-labelledby="tabs-card-demo">
      <h2 id="tabs-card-demo">卡片页签</h2>
      <div class="gallery-card-tabs-stage">
        <el-tabs v-model="cardTab" class="hota-card-tabs" stretch>
          <el-tab-pane v-for="item in cardTabs" :key="item.id" :name="item.id" :label="item.label" lazy>
            <template #label>
              <SectionCard class="hota-section--flat hota-card-tabs__label">{{ item.label }}</SectionCard>
            </template>
            <TitledCard class="gallery-card-tabs-panel" :title="item.title">
              <p>{{ item.content }}</p>
            </TitledCard>
          </el-tab-pane>
        </el-tabs>
      </div>
    </section>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";
import SectionCard from "../../../components/section-card/index.vue";
import TitledCard from "../../../components/card-block/titled-card.vue";

export default {
  name: "GalleryTabsSample",
  components: { SectionCard, TitledCard },
  setup() {
    const tab = ref("overview");
    const cardTab = ref("devices");
    const cardTabs = [
      { id: "devices", label: "设备", title: "设备概览", content: "共接入 128 台设备，其中 116 台在线。" },
      { id: "alerts", label: "告警", title: "告警概览", content: "当前有 3 条待处理告警。" },
      { id: "maintenance", label: "维护", title: "维护计划", content: "下一次例行维护安排在周五 22:00。" },
    ];
    return { tab, cardTab, cardTabs };
  },
};
</script>

<style>
.gallery-card-tabs-panel {
  min-block-size: 8rem;
  align-content: start;
}
</style>
