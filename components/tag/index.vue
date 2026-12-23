<template>
  <ElTag class="hota-tag" :data-hota-tag-color="colorName" :data-hota-tag-size="scale"><slot /></ElTag>
</template>
<script setup lang="ts">
import { ElTag } from "element-plus";

defineOptions({ name: "HotaTag" });

interface Props {
  colorName?: string;
  scale?: string;
}

withDefaults(defineProps<Props>(), {
  scale: "small",
});
</script>
