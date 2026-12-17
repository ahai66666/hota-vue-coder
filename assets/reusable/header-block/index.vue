<template>
  <header class="hota-header-block">
    <div class="hota-header-block__logo">
      <slot name="logo">
        <div class="hota-header-block__brand">
          <Icon name="brand-hota-server" size="1.75rem" />
          <span>HOTA Server</span>
        </div>
      </slot>
    </div>
    <div class="hota-header-block__actions">
      <slot name="actions">
        <HotaDropdown trigger="click" placement="bottom-end" @command="$emit('account-command', $event)">
          <HotaButton text class="hota-icon-button hota-icon-button--xl hota-header-block__account"
            :aria-label="'账号管理：' + accountName" :title="accountName" @click="$emit('account-click')">
            <Icon name="circle-user-round" size="var(--size_level10)" :stroke-width="1.5" aria-hidden="true" />
          </HotaButton>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="password-management">密码管理</el-dropdown-item>
              <el-dropdown-item command="logout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </HotaDropdown>
      </slot>
    </div>
  </header>
</template>

<script lang="ts">

import HotaButton from "../button/index.ts";
import HotaDropdown from "../dropdown/index.ts";
import { Icon } from "../../../assets/shared/icon.js";

export default {
  name: "HeaderBlock",
  components: { HotaButton, HotaDropdown, Icon },
  props: { accountName: { type: String, default: "管理员" } },
  emits: ["account-click", "account-command"],
};
</script>

<style>
.hota-header-block {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-2);
  box-sizing: border-box;
  flex-shrink: 0;
  min-width: 0;
  height: var(--size_level22);
  padding-inline: var(--spacing-6) var(--spacing-4);
  border-block-end: 0.5px solid var(--divider);
  background: var(--surface-container);
}

.hota-header-block__logo { min-width: 0; }

.hota-header-block__brand {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  font: var(--font-headline-4);
}

.hota-header-block__brand > img {
  flex: none;
  width: var(--size_level14);
  height: var(--size_level14);
  object-fit: contain;
}

.hota-header-block__brand > span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hota-header-block__actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: var(--spacing-1);
}

.hota-header-block__actions > .el-button + .el-button { margin-inline-start: 0; }
</style>
