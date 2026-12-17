<template>
  <SecondLevelPage v-bind="$attrs" :device-overview="deviceOverview">
    <template v-for="(_, name) in $slots" :key="name" #[name]="scope">
      <slot :name="name" v-bind="scope || {}" />
    </template>
  </SecondLevelPage>
</template>

<script lang="ts">
import SecondLevelPage from "../second-level-page/index.vue";

export default {
  name: "ThirdLevelPage",
  components: { SecondLevelPage },
  inheritAttrs: false,
  props: {
    deviceOverview: { ...SecondLevelPage.props.deviceOverview, required: true },
  },
};
</script>
