<template>
  <section class="gallery-box gallery-stack" data-component="avatar">
    <div class="gallery-row"><HotaAvatar>林</HotaAvatar><el-avatar-group><HotaAvatar>周</HotaAvatar><HotaAvatar>陈</HotaAvatar></el-avatar-group></div>
  </section>
</template>

<script lang="ts">

import HotaAvatar from "../../../components/avatar/index.ts";
export default {
  components: { HotaAvatar }, name: "GalleryAvatarSample" };
</script>
