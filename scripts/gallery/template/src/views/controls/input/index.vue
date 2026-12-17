<template>
  <section class="gallery-box gallery-stack" data-component="input">
    <section aria-labelledby="input-single-line">
      <h2 id="input-single-line">单行文本输入框</h2>
      <div class="gallery-input-examples">
        <HotaInput v-model="keyword" class="gallery-field-control" aria-label="单行输入" placeholder="输入关键词" clearable />
        <HotaInput class="gallery-field-control" model-value="设备编号" aria-label="单行输入（禁用）" disabled />
      </div>
    </section>
    <section aria-labelledby="input-with-unit">
      <h2 id="input-with-unit">单行文本输入框（带单位选择）</h2>
      <HotaInput v-model="sizeValue" class="gallery-field-control hota-input-with-unit"
        aria-label="容量" placeholder="输入容量" inputmode="decimal" clearable>
        <template #append>
          <HotaSelect v-model="sizeUnit" aria-label="容量单位">
            <el-option v-for="unit in units" :key="unit" :label="unit" :value="unit" />
          </HotaSelect>
        </template>
      </HotaInput>
    </section>
    <section aria-labelledby="input-multi-line">
      <h2 id="input-multi-line">多行文本输入框</h2>
      <div class="gallery-input-examples">
        <HotaInput v-model="memo" aria-label="多行输入" type="textarea" :rows="3" placeholder="填写备注" />
        <HotaInput aria-label="多行输入（禁用）" type="textarea" :rows="3" model-value="这条备注暂不可编辑。" disabled />
      </div>
    </section>
    <section aria-labelledby="input-password">
      <h2 id="input-password">密码框</h2>
      <HotaInput v-model="password" class="gallery-field-control" type="password" show-password
        aria-label="密码" placeholder="请输入密码" autocomplete="new-password" />
    </section>
  </section>
</template>

<script lang="ts">

import HotaSelect from "../../../components/select/index.vue";
import HotaInput from "../../../components/input/index.ts";
import { ref } from "vue";

export default {
  components: { HotaSelect, HotaInput },
  name: "GalleryInputSample",
  setup() {
    const keyword = ref("");
    const memo = ref("");
    const password = ref("");
    const units = ["MB", "GB", "TB"];
    const sizeValue = ref("");
    const sizeUnit = ref("GB");
    return { keyword, memo, password, units, sizeValue, sizeUnit };
  },
};
</script>
