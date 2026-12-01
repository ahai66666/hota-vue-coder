<template>
  <section class="gallery-box gallery-stack" data-component="button">
    <section v-for="example in buttonSizes" :key="example.size" :aria-labelledby="'button-size-' + example.size">
      <h2 :id="'button-size-' + example.size">{{ example.label }}</h2>
      <div class="gallery-row">
        <el-button :size="example.size" type="primary">主要按钮</el-button>
        <el-button :size="example.size">次要按钮</el-button>
        <el-button :size="example.size" class="hota-icon-button" text aria-label="搜索（无底图标按钮）">
          <Icon name="search" size="1rem" />
        </el-button>
        <el-button :size="example.size" class="hota-icon-button" aria-label="搜索（有边框图标按钮）">
          <Icon name="search" size="1rem" />
        </el-button>
        <el-button :size="example.size" class="hota-icon-text-button" text>
          <Icon name="image" size="1rem" aria-hidden="true" />
          <span>查看图片</span>
        </el-button>
        <el-button :size="example.size" type="danger" plain>危险</el-button>
        <el-button :size="example.size" disabled>禁用</el-button>
        <el-button :size="example.size" loading>加载中</el-button>
      </div>
    </section>
  </section>
</template>

<script lang="ts">
import { Icon } from "../../../../assets/shared/icon.js";

export default {
  name: "GalleryButtonSample",
  components: { Icon },
  setup() {
    const buttonSizes = [
      { size: "large", label: "大尺寸 · 32px" },
      { size: "default", label: "中尺寸 · 28px" },
      { size: "small", label: "小尺寸 · 24px" },
    ];
    return { buttonSizes };
  },
};
</script>
