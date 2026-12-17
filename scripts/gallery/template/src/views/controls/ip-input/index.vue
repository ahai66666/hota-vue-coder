<template>
  <section data-component="ip-input" class="gallery-box"><HotaSegmented v-model="addressType" :options="addresses" /><div class="gallery-scroll"><IpInput v-model="address" :type="addressType" /></div></section>
</template>

<script lang="ts">

import HotaSegmented from "../../../components/segmented/index.ts";
import { ref, watch } from "vue";
import IpInput from "../../../../assets/shared/ip-input.js";

export default {
  name: "GalleryIpInputSample",
  components: { HotaSegmented, IpInput },
  setup() {
    const addressType = ref("ipv4");
    const address = ref("192.168.1.1");
    const addresses = [{label:"IPv4",value:"ipv4"},{label:"IPv6",value:"ipv6"},{label:"MAC",value:"mac"}];
    watch(addressType, type => { address.value = {ipv4:"192.168.1.1",ipv6:"2001:db8::1",mac:"00-1A-2B-3C-4D-5E"}[type]; });
    return { addressType, address, addresses };
  },
};
</script>
