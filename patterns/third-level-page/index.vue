<template>
  <SecondLevelPage v-bind="$attrs" :device-overview="deviceOverview">
    <template v-for="(_, name) in $slots" :key="name" #[name]="scope">
      <slot :name="name" v-bind="scope || {}" />
    </template>
  </SecondLevelPage>
</template>

<script setup lang="ts">
import SecondLevelPage from "../second-level-page/index.vue";

defineOptions({ name: "ThirdLevelPage", inheritAttrs: false });

interface DeviceOverview {
  name: string;
  description: string;
  tags?: readonly { id: string; label: string; color: string }[];
  fields?: readonly { id: string; label: string; value?: string | number | null }[];
}

interface Props {
  deviceOverview: DeviceOverview;
}

defineProps<Props>();
</script>
