<template>
  <section class="gallery-box gallery-stack" data-block="header">
    <HeaderBlock class="gallery-layout-block" account-name="管理员" @account-command="selectedCommand = $event" />
    <p v-if="selectedCommand" class="gallery-note" role="status">已选择{{ selectedCommand === "logout" ? "退出登录" : "密码管理" }}</p>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";
import HeaderBlock from "../../../components/header-block/index.vue";

export default {
  name: "GalleryHeaderBlockSample",
  components: { HeaderBlock },
  setup() {
    const selectedCommand = ref("");
    return { selectedCommand };
  },
};
</script>
