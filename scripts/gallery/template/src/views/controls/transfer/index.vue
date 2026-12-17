<template>
  <section class="gallery-box gallery-stack" data-component="transfer">
    <section class="gallery-stack" aria-labelledby="transfer-basic">
      <h2 id="transfer-basic">基本用法</h2>
      <div class="official-scroll">
        <HotaTransfer v-model="transfer" :data="transferData" :titles="['可选设备', '已选设备']" />
      </div>
    </section>
    <section class="gallery-stack" aria-labelledby="transfer-filterable">
      <h2 id="transfer-filterable">带搜索的穿梭框</h2>
      <div class="official-scroll">
        <HotaTransfer
          v-model="filterableTransfer"
          :data="filterableTransferData"
          :titles="['可选设备', '已选设备']"
          filterable
          filter-placeholder="搜索设备名称"
        />
      </div>
    </section>
  </section>
</template>

<script lang="ts">

import HotaTransfer from "../../../components/transfer/index.ts";
import { ref } from "vue";

export default {
  components: { HotaTransfer },
  name: "GalleryTransferSample",
  setup() {
    const transfer = ref([2]);
    const transferData = ["网关 A","交换机 B","接入点 C","网关 D"].map((label,index) => ({key:index+1,label}));
    const filterableTransfer = ref(Array.from({ length: 12 }, (_, index) => index + 1));
    const filterableTransferData = Array.from({ length: 48 }, (_, index) => {
      const key = index + 1;
      return { key, label: "设备 " + String(key).padStart(2, "0") };
    });
    return { transfer, transferData, filterableTransfer, filterableTransferData };
  },
};
</script>
