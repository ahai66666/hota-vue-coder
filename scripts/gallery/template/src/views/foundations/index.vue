<template>
  <div v-if="section === 'type'" class="gallery-box gallery-stack">
    <div><h2>HarmonyOS Sans SC</h2><p class="gallery-note">本地 WOFF2 · 使用当前技能内置的字形</p></div>
    <section v-for="group in fontGroups" :key="group.label">
      <h3>{{ group.label }}</h3>
      <div v-for="role in group.roles" :key="role.name" class="gallery-type-row">
        <span :style="{font:'var(' + role.name + ')'}">{{ group.sample }}</span>
        <div><code>{{ role.name }}</code><small class="gallery-note">{{ role.details }}</small></div>
      </div>
    </section>
  </div>
  <div v-else-if="section === 'spacing'" class="gallery-stack">
    <section class="gallery-box gallery-scroll">
      <h2>间距</h2>
      <table class="gallery-table">
        <thead><tr><th>Token</th><th>长度</th><th>根字号 16px</th><th>示意</th></tr></thead>
        <tbody><tr v-for="item in spaces" :key="item.name"><td><code>{{ item.name }}</code></td><td>{{ item.value }}</td><td>{{ parseFloat(item.value) * 16 }}px</td><td><span v-if="item.value !== '0'" class="gallery-bar" :style="{width:'var(' + item.name + ')'}"></span><span v-else class="gallery-note">0</span></td></tr></tbody>
      </table>
    </section>
    <div class="gallery-grid">
      <section class="gallery-box"><h2>圆角</h2><table class="gallery-table"><tbody><tr v-for="item in radii" :key="item.name"><td><code>{{ item.name }}</code></td><td>{{ item.value }}</td><td><div class="gallery-radius" :style="{borderRadius:'var(' + item.name + ')'}"></div></td></tr></tbody></table></section>
      <section class="gallery-box"><h2>边框与焦点</h2><table class="gallery-table"><tbody><tr v-for="item in focus" :key="item.name"><td><code>{{ item.name }}</code></td><td>{{ item.value }}</td></tr></tbody></table><el-button>按 Tab 查看焦点</el-button></section>
    </div>
  </div>
  <section v-else class="gallery-box">
    <div class="gallery-row"><el-input v-model="query" class="gallery-field-control" aria-label="搜索 Token" placeholder="搜索名称或值" clearable /><el-select v-model="layer" class="gallery-field-control" aria-label="Token 层"><el-option v-for="item in layers" :key="item.id" :label="item.label" :value="item.id" /></el-select><span class="gallery-note">{{ filtered.length }} 项 · {{ dark ? '深色' : '浅色' }}</span></div>
    <div class="gallery-scroll">
      <table class="gallery-table">
        <thead><tr><th>Token</th><th>声明值</th><th>当前预览</th></tr></thead>
        <tbody><tr v-for="item in filtered" :key="item.name"><td><code>{{ item.name }}</code></td><td><code>{{ item.value }}</code></td><td><span v-if="item.color" class="gallery-swatch" :style="{backgroundColor:'var(' + item.name + ')'}"></span><span v-else-if="item.name.startsWith('--shadow-')" class="gallery-swatch" :style="{boxShadow:'var(' + item.name + ')'}"></span><span v-else-if="item.name.startsWith('--size_level')" class="gallery-bar" :style="{width:'var(' + item.name + ')'}"></span><span v-else class="gallery-note">—</span></td></tr></tbody>
      </table>
      <p v-if="!filtered.length" class="gallery-note">没有匹配的 Token。</p>
    </div>
  </section>
</template>
<script lang="ts">
import { computed, ref } from "vue";
import { tokenLayers, typeSamples } from "./data.ts";
export default {
  props: { section:String, dark:Boolean },
  setup(props) {
    const query = ref("");
    const layer = ref("all");
    const layers = [{id:"all",label:"全部 Token"},{id:"base",label:"基础 Token"},{id:"size",label:"尺寸 Token"},{id:"mode",label:"深浅主题 Token"},{id:"theme",label:"页面 Token"}];
    const fontGroups = [
      {label:"Display · 展示",sample:"设计一致性",roles:typeSamples.filter(role => role.name.includes("display"))},
      {label:"Headline · 标题",sample:"设备管理与运行概览",roles:typeSamples.filter(role => role.name.includes("headline"))},
      {label:"Body · 正文",sample:"通过名称或状态筛选设备，查看运行详情。",roles:typeSamples.filter(role => role.name.includes("body"))},
      {label:"Caption · 注释",sample:"更新于 09:30 · 本地演示数据",roles:typeSamples.filter(role => role.name.includes("caption"))}
    ];
    const spaces = tokenLayers.base.filter(item => item.name.startsWith("--spacing-"));
    const radii = tokenLayers.base.filter(item => item.name.startsWith("--radius-"));
    const focus = tokenLayers.theme.filter(item => /--(border-width|outline-width|outline-offset)/.test(item.name));
    const filtered = computed(() => {
      const key = layer.value;
      const modeRows = props.dark ? tokenLayers.dark : tokenLayers.light;
      const rowsByLayer = {
        all: [...tokenLayers.base, ...modeRows, ...tokenLayers.theme],
        base: tokenLayers.base,
        size: tokenLayers.base.filter(item => item.name.startsWith("--size_level")),
        mode: modeRows,
        theme: tokenLayers.theme,
      };
      const text = query.value.trim().toLowerCase();
      const rows = rowsByLayer[key];
      return rows.filter(item => (item.name + " " + item.value).toLowerCase().includes(text));
    });
    return { query, layer, layers, fontGroups, spaces, radii, focus, filtered };
  }
};
</script>
