<template>
  <div v-if="actions.length" class="hota-table-actions" @click.stop>
    <el-button v-for="action in visibleActions" :key="action.id" size="small" class="hota-icon-button" text
      :aria-label="action.label" :title="action.label" @click.stop="$emit('action', action.id)">
      <Icon :name="action.icon" size="1rem" aria-hidden="true" />
    </el-button>
    <el-dropdown v-if="overflowActions.length" trigger="click" placement="bottom-start" :popper-options="{ modifiers: [{ name: 'flip', options: { fallbackPlacements: ['bottom-end', 'top-start', 'top-end'] } }] }" @command="$emit('action', $event)">
      <el-button size="small" class="hota-icon-button" text :aria-label="hotaLabels.moreActions ?? '更多操作'" :title="hotaLabels.moreActions ?? '更多操作'">
        <Icon name="ellipsis" size="1rem" aria-hidden="true" />
      </el-button>
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item v-for="action in overflowActions" :key="action.id" :command="action.id">
            {{ action.label }}
          </el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
  </div>
</template>

<script lang="ts">

import { Icon } from "../../../assets/shared/icon.js";

export default {
  name: "TableActions",
  inject: { hotaLabels: { default: () => ({}) } },
  components: { Icon },
  props: { actions: { type: Array, required: true } },
  emits: ["action"],
  computed: {
    visibleActions() {
      return this.actions.length > 3 ? this.actions.slice(0, 2) : this.actions;
    },
    overflowActions() {
      return this.actions.length > 3 ? this.actions.slice(2) : [];
    },
  },
};
</script>
