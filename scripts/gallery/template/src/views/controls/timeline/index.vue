<template>
  <section class="gallery-box gallery-stack" data-component="timeline">
    <section v-for="sample in samples" :key="sample.id" :aria-labelledby="sample.id">
      <h2 :id="sample.id">{{ sample.label }}</h2>
      <HotaTimeline class="hota-task-timeline" :class="{ 'hota-task-timeline--small': sample.small }">
        <el-timeline-item timestamp="09:30" data-task-state="completed">
          <strong>设备接入</strong> · 已完成
        </el-timeline-item>
        <el-timeline-item timestamp="正在检测设备连通性" data-task-state="current" aria-current="step">
          <strong>首次状态检查</strong> · 进行中
        </el-timeline-item>
        <el-timeline-item timestamp="检查完成后发布结果" data-task-state="pending" hollow>
          <strong>发布检查结果</strong> · 未开始
        </el-timeline-item>
      </HotaTimeline>
    </section>
  </section>
</template>

<script lang="ts">

import HotaTimeline from "../../../components/timeline/index.ts";
export default {
  components: { HotaTimeline },
  name: "GalleryTimelineSample",
  setup() {
    const samples = [
      { id: "timeline-large", label: "大尺寸", small: false },
      { id: "timeline-small", label: "小尺寸", small: true },
    ];
    return { samples };
  },
};
</script>
