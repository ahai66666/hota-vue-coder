<template>
  <section class="gallery-box gallery-stack" data-block="header">
    <HeaderBlock class="gallery-layout-block">
      <template #actions>
        <el-button size="large" text class="hota-icon-button" aria-label="通知" @click="headerAction = '通知'">
          <Icon name="bell" size="var(--size_level8)" :stroke-width="1.5" />
        </el-button>
        <el-button size="large" text class="hota-icon-button" aria-label="设置" @click="headerAction = '设置'">
          <Icon name="settings" size="var(--size_level8)" :stroke-width="1.5" />
        </el-button>
      </template>
    </HeaderBlock>
    <p v-if="headerAction" class="gallery-note" role="status">已点击「{{ headerAction }}」</p>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";
import { Icon } from "../../../../assets/shared/icon.js";
import HeaderBlock from "../../../components/header-block/index.vue";

export default {
  name: "GalleryHeaderBlockSample",
  components: { HeaderBlock, Icon },
  setup() {
    const headerAction = ref("");
    return { headerAction };
  },
};
</script>
