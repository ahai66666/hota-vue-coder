<template>
  <section class="gallery-box gallery-guide" aria-label="组件使用说明">
    <h2>使用说明</h2>
    <p>{{ info.when }}</p>
    <p class="gallery-note">{{ info.use }}</p>

    <div class="gallery-guide-fields">
      <div v-if="variants?.length">
        <h3>卡片变体</h3>
        <ul><li v-for="variant in variants" :key="variant.id"><a :href="variant.preview">{{ variant.name }}</a></li></ul>
      </div>
      <div v-if="info.scenarios">
        <h3>常见场景</h3>
        <ul><li v-for="scenario in info.scenarios" :key="scenario">{{ scenario }}</li></ul>
      </div>
      <div>
        <h3>常用 API</h3>
        <p>{{ info.api }}</p>
      </div>
      <div v-if="info.methods">
        <h3>常用方法</h3>
        <ul><li v-for="method in info.methods" :key="method">{{ method }}</li></ul>
      </div>
      <div v-if="info.parts">
        <h3>可定制部位</h3>
        <ul><li v-for="part in info.parts" :key="part">{{ part }}</li></ul>
      </div>
      <div v-if="info.tokens">
        <h3>HOTA Token</h3>
        <dl>
          <template v-for="[token, meaning] in info.tokens" :key="token">
            <dt><code>{{ token }}</code></dt><dd>{{ meaning }}</dd>
          </template>
        </dl>
      </div>
    </div>

    <details>
      <summary>{{ info.language === 'ts' ? 'TypeScript 用法' : 'Vue 模板用法' }}</summary>
      <template v-if="info.contract">
        <p v-if="info.contract.variants?.length">变体　{{ info.contract.variants.join('、') }}</p>
        <p v-if="info.contract.events?.length">事件　{{ info.contract.events.join('、') }}</p>
        <p v-if="info.contract.slots?.length">插槽　{{ info.contract.slots.join('、') }}</p>
        <p v-if="info.contract.dependencies?.length">装配依赖　{{ info.contract.dependencies.join('、') }}</p>
      </template>
      <div class="gallery-guide-example">
        <pre><code>{{ info.example }}</code></pre>
        <HotaButton size="small" @click="copyExample(info.example)">复制示例</HotaButton>
        <span class="gallery-note" role="status">{{ copyStatus }}</span>
      </div>
      <details v-if="info.fullExample">
        <summary>完整示例</summary>
        <div class="gallery-guide-example">
          <pre><code>{{ info.fullExample }}</code></pre>
          <HotaButton size="small" @click="copyExample(info.fullExample)">复制完整示例</HotaButton>
        </div>
      </details>
      <p v-if="info.setup" class="gallery-note">{{ info.setup }}</p>
      <p v-else-if="info.language === 'vue'" class="gallery-note">示例中引用的数据和回调由调用方提供，完整接线见下方示例源码。</p>
      <p class="gallery-note">示例源码 <code>{{ info.source }}</code></p>
      <template v-if="info.implementation">
        <p v-if="info.implementation.runtime" class="gallery-note">运行组件 <code>{{ info.implementation.runtime }}</code></p>
        <p v-if="info.implementation.source" class="gallery-note">实现源码 <code>{{ info.implementation.source }}</code></p>
        <p v-if="info.implementation.style" class="gallery-note">HOTA 样式 <code>{{ info.implementation.style }}</code></p>
      </template>
    </details>
  </section>
</template>

<script lang="ts">

import HotaButton from "../../components/button/index.ts";
import { ref } from "vue";

export default {
  components: { HotaButton },
  props: { info: { type: Object, required: true }, variants: Array },
  setup() {
    const copyStatus = ref("");
    async function copyExample(example: string) {
      try {
        await navigator.clipboard.writeText(example);
        copyStatus.value = "已复制示例";
      } catch {
        copyStatus.value = "请选中示例代码后复制";
      }
    }
    return { copyExample, copyStatus };
  },
};
</script>

<style>
.gallery-guide { margin-top:var(--spacing-gutter); }
.gallery-guide > p + p { margin-top:var(--spacing-1); }
.gallery-guide-fields { display:grid; gap:var(--spacing-gutter); margin-block:var(--spacing-gutter); }
.gallery-guide h3 { font:var(--font-headline-3); margin-bottom:var(--spacing-1); }
.gallery-guide li + li { margin-top:var(--spacing-1); }
.gallery-guide dl { display:grid; grid-template-columns:minmax(0,max-content) minmax(0,1fr); gap:var(--spacing-1) var(--spacing-stack); }
.gallery-guide dd { margin:0; }
.gallery-guide summary { cursor:pointer; font:var(--font-headline-2); }
.gallery-guide-example { margin-block:var(--spacing-2); }
.gallery-guide-example pre { box-sizing:border-box; max-width:100%; overflow:auto; margin:0 0 var(--spacing-2); padding:var(--spacing-stack); background:var(--surface-variant); border-radius:var(--radius-action); }
.gallery-guide details > p { white-space:pre-line; overflow-wrap:anywhere; }
</style>
