<template>
  <aside class="hota-aside-block" :class="{ 'hota-aside-block--collapsed': collapsed }">
    <div class="hota-aside-block__content">
      <slot :collapsed="collapsed">
        <HotaMenu :items="items" :collapsed="collapsed" :model-value="active" :opened="opened" @select="emit('select', $event)" />
      </slot>
    </div>
    <footer class="hota-aside-block__footer">
      <ElButton
        text
        size="large"
        class="hota-icon-button hota-aside-block__toggle"
        :aria-label="collapsed ? (hotaLabels.expandNav ?? '展开导航') : (hotaLabels.collapseNav ?? '收起导航')"
        :title="collapsed ? (hotaLabels.expandNav ?? '展开导航') : (hotaLabels.collapseNav ?? '收起导航')"
        :aria-expanded="!collapsed"
        @click="emit('update:collapsed', !collapsed)"
      >
        <Icon :name="collapsed ? 'panel-left-open' : 'panel-left-close'" size="var(--size_level8)" :stroke-width="1.5" />
      </ElButton>
    </footer>
  </aside>
</template>

<script setup lang="ts">
import { inject } from "vue";
import { ElButton } from "element-plus";
import HotaMenu from "../menu/index.vue";
import { Icon } from "../../../assets/shared/icon.js";

defineOptions({ name: "AsideBlock" });

interface MenuItem {
  id: string;
  label: string;
  icon?: string;
  disabled?: boolean;
  children?: readonly MenuItem[];
}

interface Props {
  collapsed?: boolean;
  items?: readonly MenuItem[];
  active?: string;
  opened?: readonly string[];
}

withDefaults(defineProps<Props>(), {
  collapsed: false,
  items: () => [],
  opened: () => [],
});

const emit = defineEmits<{
  "update:collapsed": [value: boolean];
  select: [id: string];
}>();

const hotaLabels = inject<Record<string, any>>("hotaLabels", {});
</script>

<style>
.hota-aside-block {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  background: linear-gradient(var(--divider), var(--divider)) right / 0.5px 100% no-repeat
    var(--surface-container);
}

.hota-aside-block__content {
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
  padding: var(--spacing-4) var(--spacing-4) 0;
}

.hota-aside-block__footer {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex: 0 0 var(--size_level32);
  margin-block-start: auto;
  padding-inline: var(--spacing-4);
}
.hota-aside-block--collapsed > :is(.hota-aside-block__content, .hota-aside-block__footer) {
  padding-inline: var(--spacing-2);
}

.hota-aside-block--collapsed > .hota-aside-block__footer {
  justify-content: center;
}

.el-button.hota-aside-block__toggle {
  --el-button-size: var(--size_level24);
  border-radius: var(--radius-lg);
}
</style>
