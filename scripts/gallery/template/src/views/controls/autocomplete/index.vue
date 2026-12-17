<template>
  <section class="gallery-box gallery-stack" data-component="autocomplete">
    <HotaAutocomplete v-model="form.name" :fetch-suggestions="suggest" placeholder="输入「网关」试试" clearable /><p class="gallery-note">当前内容：{{ form.name }}</p>
  </section>
</template>

<script lang="ts">

import HotaAutocomplete from "../../../components/autocomplete/index.ts";
import { reactive } from "vue";

export default {
  components: { HotaAutocomplete },
  name: "GalleryAutocompleteSample",
  setup() {
    const form = reactive({name:""});
    const candidates = [{value:"网关 A"},{value:"交换机 B"},{value:"接入点 C"}];
    function suggest(query: string, callback: (options: object[]) => void) {
      callback(candidates.filter(item => item.value.includes(query)));
    }
    return { form, suggest };
  },
};
</script>
