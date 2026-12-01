<template>
  <section data-component="status-tag" class="gallery-box"><div class="gallery-row"><StatusTag v-for="item in statuses" :key="item.tone" :text="item.label" :tone="item.tone" /></div></section>
</template>

<script lang="ts">
import StatusTag from "../../../components/status-tag/index.vue";

export default {
  name: "GalleryStatusTagSample",
  components: { StatusTag },
  setup() {
    const statuses = [{tone:"success",label:"在线"},{tone:"warning",label:"待处理"},{tone:"error",label:"异常"},{tone:"info",label:"同步中"},{tone:"neutral",label:"未知"}];
    return { statuses };
  },
};
</script>
