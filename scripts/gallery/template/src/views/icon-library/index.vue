<template>
  <section class="gallery-stack" aria-label="HOTA 图标库">
    <div class="gallery-row gallery-icon-library__toolbar">
      <el-input v-model="query" clearable aria-label="搜索名称、场景或 ID" placeholder="搜索名称、场景或 ID">
        <template #prefix><Icon name="search" size="1rem" aria-hidden="true" /></template>
      </el-input>
      <el-select v-model="category" aria-label="筛选图标分类">
        <el-option label="全部分类" value="" />
        <el-option v-for="item in categories" :key="item" :label="item" :value="item" />
      </el-select>
      <span class="gallery-note" role="status">{{ visibleIcons.length }} 个图标</span>
    </div>
    <div v-if="visibleIcons.length" class="gallery-icon-library__grid">
      <SectionCard v-for="icon in visibleIcons" :key="icon.id" :title="icon.label" class="hota-section--flat">
        <div class="gallery-icon-library__details">
          <span :class="['gallery-icon-library__sample', 'gallery-icon-library__sample--' + icon.id]" aria-hidden="true">
            <Icon :name="icon.id" size="var(--size_level12)" />
          </span>
          <span class="gallery-note">{{ icon.category }}</span>
          <code>{{ icon.id }}</code>
          <p v-if="icon.usage" class="gallery-note">{{ icon.usage }}</p>
        </div>
        <template #footer>
          <div class="gallery-row">
            <el-button size="small" :aria-label="'复制 ' + icon.id" @click="copyId(icon.id)">复制 ID</el-button>
            <el-button tag="a" size="small" :href="icon.downloadUrl" :download="icon.id + icon.ext">
              下载{{ icon.ext.slice(1).toUpperCase() }}
            </el-button>
          </div>
        </template>
      </SectionCard>
    </div>
    <el-empty v-else description="没有匹配的图标" />
  </section>
</template>

<script lang="ts">
import { computed, ref } from "vue";
import { ElMessage } from "element-plus";
import { Icon } from "../../../assets/shared/icon.js";
import SectionCard from "../../components/section-card/index.vue";
import { icons } from "./data.ts";

export default {
  components: { Icon, SectionCard },
  setup() {
    const query = ref("");
    const category = ref("");
    const categories = [...new Set(icons.map(icon => icon.category))];
    const visibleIcons = computed(() => {
      const keyword = query.value.trim().toLowerCase();
      return icons.filter(icon =>
        (!category.value || icon.category === category.value) &&
        [icon.id, icon.label, icon.category, icon.usage, ...(icon.aliases ?? [])].join(" ").toLowerCase().includes(keyword)
      );
    });
    async function copyId(id: string) {
      try {
        await navigator.clipboard.writeText(id);
        ElMessage.success("已复制 " + id);
      } catch {
        ElMessage.warning("复制失败，可选中图标 ID 手动复制");
      }
    }
    return { query, category, categories, visibleIcons, copyId };
  },
};
</script>

<style>
.gallery-icon-library__toolbar > .el-input { flex: 1 1 14rem; width: auto; }
.gallery-icon-library__toolbar > .el-select { width: min(100%, 10rem); }
.gallery-icon-library__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
  gap: var(--spacing-4);
}
.gallery-icon-library__grid > .hota-section { grid-template-rows: auto 1fr auto; }
.gallery-icon-library__details { display: grid; gap: var(--spacing-2); min-width: 0; }
.gallery-icon-library__details > code { overflow-wrap: anywhere; }
.gallery-icon-library__details > p { margin: 0; }
.gallery-icon-library__sample {
  display: grid;
  place-items: center;
  width: var(--size_level20);
  height: var(--size_level20);
  border-radius: var(--radius-lg);
  color: var(--color-icon-primary);
  background: var(--surface-variant);
}
.gallery-icon-library__sample--dialog-info { --dialog-status-fill: var(--info); }
.gallery-icon-library__sample--dialog-success { --dialog-status-fill: var(--success); }
.gallery-icon-library__sample--dialog-warning { --dialog-status-fill: var(--warning); }
.gallery-icon-library__sample--dialog-error { --dialog-status-fill: var(--error); }
</style>
