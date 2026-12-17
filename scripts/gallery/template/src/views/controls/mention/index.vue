<template>
  <section class="gallery-box gallery-stack" data-component="mention">
    <HotaMention v-model="mention" :options="people" type="textarea" placeholder="输入 @ 选择成员" />
  </section>
</template>

<script lang="ts">

import HotaMention from "../../../components/mention/index.ts";
import { ref } from "vue";

export default {
  components: { HotaMention },
  name: "GalleryMentionSample",
  setup() {
    const mention = ref("");
    const people = [{label:"林工",value:"林工"},{label:"周工",value:"周工"}];
    return { mention, people };
  },
};
</script>
