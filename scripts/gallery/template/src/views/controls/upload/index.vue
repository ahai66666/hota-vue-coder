<template>
  <section class="gallery-box gallery-stack" data-component="upload">
    <section class="gallery-stack" aria-labelledby="upload-button">
      <h2 id="upload-button">按钮上传</h2>
      <el-upload v-model:file-list="fileList" :auto-upload="false" :limit="3">
        <el-button size="large">选择本地文件</el-button>
      </el-upload>
    </section>
    <section class="gallery-stack" aria-labelledby="upload-dropzone">
      <h2 id="upload-dropzone">拖拽上传</h2>
      <el-upload
        v-model:file-list="dropFiles"
        class="hota-upload-dropzone"
        drag
        multiple
        accept=".pdf,.png,.jpg,.jpeg"
        :auto-upload="false"
        :on-change="validateDropFile"
      >
        <div class="hota-upload-illustration" aria-hidden="true">
          <Icon name="file-up" size="var(--size_level14)" />
        </div>
        <p class="hota-upload-title">将文件拖入此处或点击导入</p>
        <p class="hota-upload-description">支持 PDF、PNG、JPG 和 JPEG，可一次导入多个文件。</p>
      </el-upload>
      <p v-if="dropError" class="hota-upload-error" role="alert">{{ dropError }}</p>
    </section>
    <p class="gallery-note">预览仅显示本地文件名。</p>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";
import { Icon } from "../../../../assets/shared/icon.js";

export default {
  name: "GalleryUploadSample",
  components: { Icon },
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
