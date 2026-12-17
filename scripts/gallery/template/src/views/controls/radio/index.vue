<template>
  <section class="gallery-box gallery-stack" data-component="radio">
    <el-radio-group v-model="radio" aria-label="普通单选"><HotaRadio value="标准">标准</HotaRadio><HotaRadio value="紧凑">紧凑</HotaRadio><HotaRadio value="禁用" disabled>禁用</HotaRadio></el-radio-group>
  </section>
</template>

<script lang="ts">

import HotaRadio from "../../../components/radio/index.ts";
import { ref } from "vue";

export default {
  components: { HotaRadio },
  name: "GalleryRadioSample",
  setup() {
    const radio = ref("标准");
    return { radio };
  },
};
</script>
