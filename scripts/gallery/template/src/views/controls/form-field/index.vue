<template>
  <section data-component="form-field" class="gallery-box"><form class="gallery-stack" @submit.prevent="validateField"><FormField for-id="gallery-name" label="设备名称" required :error="fieldError" help="输入名称后提交"><template #default="{inputId,errorId,invalid}"><el-input :id="inputId" v-model="field" :aria-describedby="errorId" :aria-invalid="invalid" /></template></FormField><div class="gallery-row"><el-button native-type="submit">验证字段</el-button><span aria-live="polite">{{ fieldStatus }}</span></div></form></section>
</template>

<script lang="ts">
import { nextTick, ref } from "vue";
import FormField from "../../../components/form-field/index.vue";

export default {
  name: "GalleryFormFieldSample",
  components: { FormField },
  setup() {
    const field = ref("");
    const fieldError = ref("");
    const fieldStatus = ref("");
    async function validateField() {
      fieldError.value = field.value.trim() ? "" : "请输入设备名称";
      fieldStatus.value = fieldError.value ? "" : "字段验证通过";
      if (fieldError.value) { await nextTick(); document.getElementById("gallery-name")?.focus(); }
    }
    return { field, fieldError, fieldStatus, validateField };
  },
};
</script>
