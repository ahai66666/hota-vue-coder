<template>
  <section data-component="content-state" class="gallery-box"><el-select v-model="state" aria-label="内容状态"><el-option v-for="item in states" :key="item.id" :label="item.label" :value="item.id" /></el-select><ContentState :state="state" :action-label="state === 'error' ? '重试' : ''" @action="state = 'empty'" /></section>
</template>

<script lang="ts">
import { ref } from "vue";
import ContentState from "../../../components/content-state/index.vue";

export default {
  name: "GalleryContentStateSample",
  components: { ContentState },
  setup() {
    const state = ref("empty");
    const states = [{id:"initial",label:"首次使用"},{id:"loading",label:"加载中"},{id:"empty",label:"无数据"},{id:"filtered",label:"筛选无结果"},{id:"error",label:"失败"},{id:"forbidden",label:"无权限"}];
    return { state, states };
  },
};
</script>
