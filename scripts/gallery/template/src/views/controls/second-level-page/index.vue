<template>
  <section class="gallery-stack" data-pattern="second-level-page">
    <SecondLevelPage v-model:collapsed="collapsed" title="设备详情" class="gallery-first-level-page"
      @account-click="showAccount = !showAccount">
      <template #navigation="{ collapsed: isCollapsed }">
        <el-menu :collapse="isCollapsed" :collapse-transition="false" default-active="devices" aria-label="二级页面导航">
          <el-menu-item index="devices" @click="openOverview">
            <Icon name="server" class="hota-menu-leading-icon" size="var(--size_level8)" />
            <template #title>设备概览</template>
          </el-menu-item>
        </el-menu>
      </template>
      <template #breadcrumb>
        <el-breadcrumb separator="/">
          <el-breadcrumb-item><a href="#patterns/first-level-page">设备概览</a></el-breadcrumb-item>
          <el-breadcrumb-item>设备详情</el-breadcrumb-item>
        </el-breadcrumb>
      </template>

      <el-alert v-if="showAccount" title="当前账号：管理员" type="info" :closable="false" />
      <SectionCard class="hota-section--flat"><DeviceStatistic /></SectionCard>
      <TitledCard title="设备信息">
        <FormBlock :fields="deviceFields" readonly />
      </TitledCard>
    </SecondLevelPage>
  </section>
</template>

<script lang="ts">
import { ref } from "vue";
import { Icon } from "../../../../assets/shared/icon.js";
import SecondLevelPage from "../../second-level-page/index.vue";
import SectionCard from "../../../components/section-card/index.vue";
import TitledCard from "../../../components/card-block/titled-card.vue";
import DeviceStatistic from "../../../components/card-block/device-statistic.vue";
import FormBlock from "../../../components/form-block/index.vue";

export default {
  name: "GallerySecondLevelPageSample",
  components: { Icon, SecondLevelPage, SectionCard, TitledCard, DeviceStatistic, FormBlock },
  setup() {
    const collapsed = ref(false);
    const showAccount = ref(false);
    const deviceFields = [
      { id: "name", label: "设备名称", value: "核心交换机 01" },
      { id: "location", label: "区域", value: "台北机房" },
      { id: "owner", label: "负责人", value: "网络运维组" },
      { id: "version", label: "固件版本", value: "V2.1.0" },
    ];
    function openOverview() {
      window.location.hash = "#patterns/first-level-page";
    }
    return { collapsed, showAccount, deviceFields, openOverview };
  },
};
</script>
