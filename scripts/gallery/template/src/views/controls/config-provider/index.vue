<template>
  <section class="gallery-box gallery-stack" data-component="config-provider">
    <HotaConfigProvider size="small">
      <div class="gallery-row">
        <HotaButton type="primary">主要按钮</HotaButton>
        <HotaButton>次要按钮</HotaButton>
      </div>
    </HotaConfigProvider>
  </section>
</template>

<script lang="ts">

import HotaButton from "../../../components/button/index.ts";
import HotaConfigProvider from "../../../components/config-provider/index.ts";
export default {
  components: { HotaButton, HotaConfigProvider }, name: "GalleryConfigProviderSample" };
</script>
