<template>
  <section class="gallery-box gallery-stack" data-component="advanced-filter">
    <div class="gallery-row">
      <label for="advanced-filter-field-count">字段数量</label>
      <HotaSelect id="advanced-filter-field-count" v-model="fieldCount" style="width: 96px">
        <el-option v-for="count in fieldCounts" :key="count" :label="count + ' 个'" :value="count" />
      </HotaSelect>
    </div>
    <AdvancedFilter v-model="applied" :fields="fields" @save="saveConditions" />
    <div aria-live="polite">
      <p v-if="appliedSummary">已应用：{{ appliedSummary }}</p>
      <p v-if="savedSummary">已保存：{{ savedSummary }}</p>
    </div>
  </section>
</template>

<script lang="ts">

import HotaSelect from "../../../components/select/index.vue";
import { computed, ref } from "vue";
import AdvancedFilter from "../../../components/advanced-filter/index.vue";

type FilterValues = Record<string, string | number | (string | number)[] | null>;

export default {
  name: "GalleryAdvancedFilterSample",
  components: { HotaSelect, AdvancedFilter },
  setup() {
    const selectFields = [
      { id: "deviceType", label: "设备类型", values: ["网关", "交换机", "接入点"] },
      { id: "region", label: "区域", values: ["台北机房", "新竹机房", "高雄机房"] },
      { id: "status", label: "在线状态", values: ["在线", "离线"] },
      { id: "version", label: "固件版本", values: ["V2.1.0", "V2.0.0", "V1.9.0"] },
      { id: "owner", label: "负责人", values: ["网络运维组", "机房维护组", "现场支持组"] },
      { id: "rack", label: "机柜", values: ["A01", "A02", "B01"] },
    ];
    const selects = selectFields.map(({ id, label, values }) => ({
      id, label, type: "select",
      options: values.map(value => ({ label: value, value })),
    }));
    const sampleFields = [
      ...selects.slice(0, 3),
      { id: "onlineDate", label: "上线日期", type: "date" },
      ...selects.slice(3),
      { id: "inspectionTime", label: "巡检时间", type: "time" },
    ];
    const fieldCounts = [2, 3, 4, 5, 6, 7, 8];
    const fieldCount = ref(4);
    const fields = computed(() => sampleFields.slice(0, fieldCount.value));
    const applied = ref<FilterValues | null>(null);
    const saved = ref<FilterValues | null>(null);

    function describe(values: FilterValues | null) {
      if (!values) return "";
      const conditions = sampleFields
        .flatMap(field => {
          const value = values[field.id];
          if (value == null || value === "" || (Array.isArray(value) && !value.length)) return [];
          return [field.label + " " + (Array.isArray(value) ? value.join("、") : value)];
        });
      return conditions.join("，") || "全部设备";
    }

    function saveConditions(values: FilterValues) {
      saved.value = values;
    }

    return {
      fieldCount, fieldCounts, fields, applied, saveConditions,
      appliedSummary: computed(() => describe(applied.value)),
      savedSummary: computed(() => describe(saved.value)),
    };
  },
};
</script>
