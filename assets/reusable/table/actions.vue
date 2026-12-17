<template>
  <div v-if="actions.length" class="hota-table-actions" @click.stop>
    <HotaButton v-for="action in visibleActions" :key="action.id" size="small" class="hota-icon-button" text
      :aria-label="action.label" :title="action.label" @click.stop="$emit('action', action.id)">
      <Icon :name="action.icon" size="1rem" aria-hidden="true" />
    </HotaButton>
    <HotaDropdown v-if="overflowActions.length" trigger="click" placement="bottom-start" :popper-options="{ modifiers: [{ name: 'flip', options: { fallbackPlacements: ['bottom-end', 'top-start', 'top-end'] } }] }" @command="$emit('action', $event)">
      <HotaButton size="small" class="hota-icon-button" text aria-label="更多操作" title="更多操作">
        <Icon name="ellipsis" size="1rem" aria-hidden="true" />
      </HotaButton>
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item v-for="action in overflowActions" :key="action.id" :command="action.id">
            {{ action.label }}
          </el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </HotaDropdown>
  </div>
</template>

<script lang="ts">

import HotaButton from "../button/index.ts";
import HotaDropdown from "../dropdown/index.ts";
import { Icon } from "../../../assets/shared/icon.js";

export default {
  name: "TableActions",
  components: { HotaButton, HotaDropdown, Icon },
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
