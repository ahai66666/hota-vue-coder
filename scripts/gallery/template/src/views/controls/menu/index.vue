<script setup lang="ts">
import { ref } from 'vue'
import { items } from './items.ts'
import HotaMenu from '../../../components/menu/index.vue'

defineOptions({ name: 'GalleryMenuSample' })

const menu = ref('')
const showPrimaryMenuIcons = ref(true)
const menuCollapsed = ref(false)
</script>

<template>
  <section class="gallery-box gallery-stack" data-component="menu">
    <div class="gallery-row">
      <el-switch v-model="showPrimaryMenuIcons" :disabled="menuCollapsed"
        aria-label="显示一级菜单图标" />
      <span>显示一级菜单图标</span>
      <el-switch v-model="menuCollapsed" aria-label="折叠菜单" />
      <span>折叠菜单</span>
    </div>
    <HotaMenu v-model="menu" :items="items" :opened="['devices', 'inventory']" :show-icon="showPrimaryMenuIcons"
      :collapsed="menuCollapsed" aria-label="设备菜单" />
    <p class="gallery-note" aria-live="polite">{{ menu }}</p>
  </section>
</template>
