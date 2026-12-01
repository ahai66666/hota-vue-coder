<template>
  <section class="gallery-box gallery-stack" data-component="timeline">
    <el-timeline class="hota-task-timeline">
      <el-timeline-item timestamp="09:30" data-task-state="completed">
        <strong>设备接入</strong> · 已完成
      </el-timeline-item>
      <el-timeline-item timestamp="10:00" data-task-state="current" aria-current="step">
        <strong>首次状态检查</strong> · 进行中
      </el-timeline-item>
      <el-timeline-item data-task-state="pending" hollow hide-timestamp>
        <strong>发布检查结果</strong> · 未开始
      </el-timeline-item>
    </el-timeline>
  </section>
</template>

<script lang="ts">
export default {
  name: "GalleryTimelineSample",
  setup() {
    return {  };
  },
};
</script>
