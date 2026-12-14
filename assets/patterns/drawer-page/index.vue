<template>
  <SecondLevelPage v-bind="$attrs">
    <template v-for="name in Object.keys($slots).filter(name => name !== 'drawer')" :key="name" #[name]="scope">
      <slot :name="name" v-bind="scope || {}" />
    </template>
  </SecondLevelPage>
  <slot name="drawer" />
</template>

<script lang="ts">
import SecondLevelPage from "../second-level-page/index.vue";

export default {
  name: "DrawerPage",
  components: { SecondLevelPage },
  inheritAttrs: false,
};
</script>
