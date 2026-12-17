<template>
  <section class="gallery-box gallery-stack" data-component="upload">
    <section class="gallery-stack" aria-labelledby="upload-button">
      <h2 id="upload-button">按钮上传</h2>
      <HotaUpload v-model:file-list="fileList" :limit="3" />
    </section>
    <section class="gallery-stack" aria-labelledby="upload-dropzone">
      <h2 id="upload-dropzone">拖拽上传</h2>
      <HotaUpload v-model:file-list="dropFiles" drag multiple accept=".pdf,.png,.jpg,.jpeg"
        :on-change="validateDropFile" :error="dropError" description="支持 PDF、PNG、JPG 和 JPEG，可一次导入多个文件。" />
    </section>
    <p class="gallery-note">预览仅显示本地文件名。</p>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";
import HotaUpload from "../../../components/upload/index.vue";

export default {
  name: "GalleryUploadSample",
  components: { HotaUpload },
  setup() {
    const fileList = ref([]);
    const dropFiles = ref([]);
    const dropError = ref("");
    function validateDropFile(file: { name: string; uid: number }) {
      if (/\.(pdf|png|jpe?g)$/i.test(file.name)) {
        dropError.value = "";
        return;
      }
      dropFiles.value = dropFiles.value.filter(item => item.uid !== file.uid);
      dropError.value = file.name + " 格式不受支持，请选择 PDF、PNG、JPG 或 JPEG 文件。";
    }
    return { fileList, dropFiles, dropError, validateDropFile };
  },
};
</script>
