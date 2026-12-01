<template>
  <section class="gallery-box gallery-stack" data-component="drawer">
    <el-button @click="drawer = true">打开抽屉</el-button>
    <el-drawer v-model="drawer" title="通知详情" size="min(360px, 90vw)">
      <p>设备已完成状态同步。</p>
      <template #footer>
        <ButtonActions
          :primary-action="{ id: 'confirm', label: '确认' }"
          :secondary-actions="[{ id: 'cancel', label: '取消' }]"
          @action="drawer = false"
        />
      </template>
    </el-drawer>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";
import ButtonActions from "../../../components/button-actions/index.vue";

export default {
  name: "GalleryDrawerSample",
  components: { ButtonActions },
  setup() {
    const drawer = ref(false);
    return { drawer };
  },
};
</script>
