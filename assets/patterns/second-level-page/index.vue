<template>
  <FirstLevelPage v-bind="$attrs">
    <template v-for="(_, name) in $slots" :key="name" #[name]="scope">
      <slot :name="name" v-bind="scope || {}" />
    </template>
  </FirstLevelPage>
</template>

<script lang="ts">
import FirstLevelPage from "../first-level-page/index.vue";

export default {
  name: "SecondLevelPage",
  components: { FirstLevelPage },
  inheritAttrs: false,
};
</script>
