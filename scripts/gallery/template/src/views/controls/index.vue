<template>
  <div class="gallery-controls gallery-stack">
    <section v-if="component === 'button'" class="gallery-box gallery-stack" data-component="button">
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
    <section v-if="component === 'scrollbar'" class="gallery-box gallery-stack" data-component="scrollbar">
      <el-scrollbar height="140px"><p v-for="item in deviceOptions.slice(0,12)" :key="item.value">{{ item.label }}</p></el-scrollbar>
    </section>
    <section v-if="component === 'cascader'" class="gallery-box gallery-stack" data-component="cascader">
      <el-cascader v-model="region" :options="regions" placeholder="选择区域和机房" clearable /><code>{{ (region || []).join(' / ') }}</code>
    </section>
    <section v-if="component === 'checkbox'" class="gallery-box gallery-stack" data-component="checkbox">
      <el-checkbox v-model="checked">显示详情</el-checkbox>
      <el-checkbox disabled>禁用</el-checkbox>
      <el-checkbox :indeterminate="true">部分选中</el-checkbox>
      <el-checkbox-group v-model="checkedGroup" aria-label="设备类型">
        <el-checkbox value="网关">网关</el-checkbox>
        <el-checkbox value="交换机">交换机</el-checkbox>
      </el-checkbox-group>
    </section>
    <section v-if="component === 'date-picker'" class="gallery-box gallery-stack" data-component="date-picker">
      <div class="gallery-row"><el-date-picker v-model="date" type="date" placement="bottom-start" :fallback-placements="['top-start']" aria-label="日期" placeholder="选择日期" /><el-date-picker v-model="datesOnly" type="daterange" placement="bottom-start" :fallback-placements="['top-start']" start-placeholder="开始日期" end-placeholder="结束日期" style="width:100%; min-width:0" /></div>
    </section>
    <section v-if="component === 'datetime-picker'" class="gallery-box gallery-stack" data-component="datetime-picker">
      <el-date-picker v-model="dateTime" type="datetime" placement="bottom-start" :fallback-placements="['top-start']" placeholder="选择日期时间" /><el-date-picker v-model="dateRange" type="datetimerange" placement="bottom-start" :fallback-placements="['top-start']" start-placeholder="开始日期时间" end-placeholder="结束日期时间" style="width:100%; min-width:0" />
    </section>
    <section v-if="component === 'input'" class="gallery-box gallery-stack" data-component="input">
      <section aria-labelledby="input-single-line">
        <h2 id="input-single-line">单行文本输入框</h2>
        <div class="gallery-input-examples">
          <el-input v-model="keyword" class="gallery-field-control" aria-label="单行输入" placeholder="输入关键词" clearable />
          <el-input class="gallery-field-control" model-value="设备编号" aria-label="单行输入（禁用）" disabled />
        </div>
      </section>
      <section aria-labelledby="input-multi-line">
        <h2 id="input-multi-line">多行文本输入框</h2>
        <div class="gallery-input-examples">
          <el-input v-model="memo" aria-label="多行输入" type="textarea" :rows="3" placeholder="填写备注" />
          <el-input aria-label="多行输入（禁用）" type="textarea" :rows="3" model-value="这条备注暂不可编辑。" disabled />
        </div>
      </section>
    </section>
    <section v-if="component === 'input-number'" class="gallery-box gallery-stack" data-component="input-number">
      <div class="gallery-row"><el-input-number v-model="quantity" aria-label="设备数量" :min="1" :max="20" /><el-input-number :model-value="2" aria-label="禁用设备数量" disabled /></div>
    </section>
    <section v-if="component === 'input-tag'" class="gallery-box gallery-stack" data-component="input-tag">
      <el-input-tag v-model="inputTags" aria-label="标签输入" placeholder="输入标签后按 Enter" />
    </section>
    <section v-if="component === 'radio'" class="gallery-box gallery-stack" data-component="radio">
      <el-radio-group v-model="radio" aria-label="普通单选"><el-radio value="标准">标准</el-radio><el-radio value="紧凑">紧凑</el-radio><el-radio value="禁用" disabled>禁用</el-radio></el-radio-group>
    </section>
    <section v-if="component === 'select'" class="gallery-box gallery-stack" data-component="select">
      <section>
        <h2>单选</h2>
        <el-select v-model="select" class="gallery-field-control" aria-label="设备分类" placeholder="设备分类"><el-option-group :label="'设备'"><el-option label="网关" value="gateway" /><el-option label="交换机" value="switch" /><el-option label="已下线" value="offline" disabled /></el-option-group></el-select>
      </section>
      <section>
        <h2>多选</h2>
        <el-select
          v-model="selectedDevices"
          class="gallery-field-control"
          multiple
          popper-class="hota-select-checklist"
          aria-label="多选设备分类"
          placeholder="请选择设备分类"
        >
          <template #header>
            <el-checkbox
              :model-value="allDevicesSelected"
              :indeterminate="someDevicesSelected"
              @change="setAllDevices"
            >全部</el-checkbox>
          </template>
          <el-option
            v-for="option in multiSelectOptions"
            :key="option.value"
            :label="option.label"
            :value="option.value"
          >
            <span class="el-checkbox" aria-hidden="true">
              <span class="el-checkbox__input" :class="{ 'is-checked': selectedDevices.includes(option.value) }">
                <span class="el-checkbox__inner"></span>
              </span>
            </span>
            <span>{{ option.label }}</span>
          </el-option>
        </el-select>
      </section>
    </section>
    <section v-if="component === 'select-v2'" class="gallery-box gallery-stack" data-component="select-v2">
      <el-select-v2 v-model="virtual" class="gallery-field-control" :options="deviceOptions" placeholder="虚拟列表选择" filterable />
    </section>
    <section v-if="component === 'slider'" class="gallery-box gallery-stack" data-component="slider">
      <div class="gallery-field-control"><el-slider v-model="slider" aria-label="完成比例" /><p class="gallery-note">{{ slider }}%</p></div>
    </section>
    <section v-if="component === 'switch'" class="gallery-box gallery-stack" data-component="switch">
      <div class="gallery-stack">
        <div class="gallery-switch-row"><strong>基础用法</strong><el-switch v-model="enabled" aria-label="显示在线设备" /><span class="gallery-note" aria-live="polite">{{ enabled ? '已开启' : '已关闭' }}</span></div>
        <div class="gallery-switch-row"><strong>文字描述</strong><el-switch v-model="switchText" active-text="开启" inactive-text="关闭" aria-label="带文字的开关" /></div>
        <div class="gallery-switch-row"><strong>禁用</strong><el-switch :model-value="true" disabled aria-label="禁用且开启" /><el-switch :model-value="false" disabled aria-label="禁用且关闭" /></div>
        <div class="gallery-switch-row"><strong>加载中</strong><el-switch :model-value="true" loading aria-label="加载中的开关" /></div>
      </div>
    </section>
    <section v-if="component === 'time-picker'" class="gallery-box gallery-stack" data-component="time-picker">
      <el-time-picker v-model="time" aria-label="时间" placeholder="选择时间" />
    </section>
    <section v-if="component === 'tree-select'" class="gallery-box gallery-stack" data-component="tree-select">
      <el-tree-select v-model="team" :data="regions" placeholder="从树中选择机房" clearable />
    </section>
    <section v-if="component === 'badge'" class="gallery-box gallery-stack" data-component="badge">
      <div class="gallery-row"><el-badge :value="3"><el-button @click="badgeCount++">通知</el-button></el-badge><el-badge :value="badgeCount" :max="9"><el-button @click="badgeCount = 0">未处理</el-button></el-badge><el-badge is-dot><span>在线状态</span></el-badge></div>
    </section>
    <section v-if="component === 'carousel'" class="gallery-box gallery-stack" data-component="carousel">
      <el-carousel class="gallery-motion" height="110px" :autoplay="false" arrow="hover"><el-carousel-item v-for="item in ['运行概览','设备信息','历史记录']" :key="item"><div class="gallery-carousel-slide">{{ item }}</div></el-carousel-item></el-carousel>
    </section>
    <section v-if="component === 'collapse'" class="gallery-box gallery-stack" data-component="collapse">
      <el-collapse><el-collapse-item title="服务信息" name="service">当前为离线演示。</el-collapse-item><el-collapse-item title="配置记录" name="config">暂无配置变更。</el-collapse-item></el-collapse>
    </section>
    <section v-if="component === 'empty'" class="gallery-box gallery-stack" data-component="empty">
      <el-empty description="暂无设备记录" :image-size="70" />
    </section>
    <section v-if="component === 'pagination'" class="gallery-box gallery-stack" data-component="pagination">
      <el-pagination v-model:current-page="page" :page-size="3" :total="rows.length" layout="prev, pager, next" /><p class="gallery-note" aria-live="polite">当前第 {{ page }} 页</p>
    </section>
    <section v-if="component === 'progress'" class="gallery-box gallery-stack" data-component="progress">
      <Chart :option="progressOption" style="height: 6rem" />
    </section>
    <section v-if="component === 'segmented'" class="gallery-box gallery-stack" data-component="segmented">
      <section class="gallery-stack" aria-labelledby="segmented-basic">
        <h2 id="segmented-basic">常规</h2>
        <div class="gallery-row">
          <el-segmented v-model="segment" :options="['列表', '卡片', '详情']" aria-label="常规分段控件" />
        </div>
      </section>
      <section class="gallery-stack" aria-labelledby="segmented-disabled">
        <h2 id="segmented-disabled">整组禁用</h2>
        <div class="gallery-row">
          <el-segmented model-value="卡片" :options="['列表', '卡片', '详情']" disabled aria-label="整组禁用的分段控件" />
        </div>
      </section>
      <section class="gallery-stack" aria-labelledby="segmented-partial">
        <h2 id="segmented-partial">单项禁用</h2>
        <div class="gallery-row">
          <el-segmented
            v-model="partialSegment"
            :options="['列表', '卡片', { label: '详情', value: '详情', disabled: true }]"
            aria-label="部分选项禁用的分段控件"
          />
        </div>
      </section>
    </section>
    <section v-if="component === 'table'" class="gallery-box gallery-stack" data-component="table">
      <section v-for="example in tableExamples" :key="example.id" class="gallery-stack" :aria-labelledby="'table-' + example.id">
        <h2 :id="'table-' + example.id">{{ example.label }}</h2>
        <el-table :data="example.id === 'index' ? wideTableRows : tableRows" row-key="id" style="width:100%">
          <el-table-column v-if="example.id === 'index'" type="index" label="序号" :width="example.auxWidth ?? 64" align="center" />
          <el-table-column v-else-if="example.id === 'selection'" type="selection" :width="example.auxWidth ?? 56" align="center" />
          <el-table-column v-for="(column, index) in visibleDataColumns(example)" :key="column.key + '-' + index"
            :prop="column.key" :label="column.title" :min-width="column.minWidth" :width="column.width"
            :sortable="column.key === 'name'" :class-name="example.id === 'plain' && index === 0 ? 'hota-table-leading-data' : ''">
            <template #header>
              {{ column.title }}
              <TableColumnResize v-if="index === 0 && example.id !== 'plain'" previous :min-width="48"
                :title="example.id === 'index' ? '序号' : '复选框'" @resize="example.auxWidth = $event" />
              <TableColumnResize :title="column.title" @resize="column.width = $event" />
            </template>
          </el-table-column>
          <el-table-column label="操作" width="112" fixed="right">
            <template #header>
              <TableColumnSettings :columns="example.columns" :hidden="example.hidden"
                @toggle="(key, visible) => setColumnVisibility(example.hidden, key, visible)"
                @move="(key, index) => moveTableColumn(example.columns, key, index)" />
            </template>
            <template #default="{ row }">
              <TableActions :actions="tableActions.slice(0, example.actionCount)" @action="showTableAction(row, $event)" />
            </template>
          </el-table-column>
        </el-table>
      </section>
    </section>
    <section v-if="component === 'tag'" class="gallery-box gallery-stack" data-component="tag">
      <section v-for="size in ['small', 'mini']" :key="size" class="gallery-stack">
        <h2>{{ size === 'small' ? 'Small · 24px' : 'Mini · 20px' }}</h2>
        <div class="gallery-row">
          <el-tag v-for="tag in tags" :key="tag.color" class="hota-tag"
            :data-hota-tag-size="size" :data-hota-tag-color="tag.color">{{ tag.label }}</el-tag>
        </div>
      </section>
      <section class="gallery-stack">
        <h2>可选标签</h2>
        <div v-for="example in checkTagExamples" :key="example.size" class="gallery-row">
          <span>{{ example.label }}</span>
          <el-check-tag v-for="option in example.options" :key="option.label" class="hota-tag"
            :data-hota-tag-size="example.size" v-model:checked="option.checked"
            role="button" tabindex="0" :aria-pressed="option.checked"
            @keydown.enter.prevent="option.checked = !option.checked"
            @keydown.space.prevent="option.checked = !option.checked">
            {{ option.label }}
          </el-check-tag>
        </div>
      </section>
    </section>
    <section v-if="component === 'timeline'" class="gallery-box gallery-stack" data-component="timeline">
      <el-timeline class="hota-task-timeline">
        <el-timeline-item timestamp="09:30" data-task-state="completed">
          <strong>设备接入</strong> · 已完成
        </el-timeline-item>
        <el-timeline-item timestamp="10:00" data-task-state="current" aria-current="step">
          <strong>首次状态检查</strong> · 进行中
        </el-timeline-item>
        <el-timeline-item data-task-state="pending" hollow hide-timestamp>
          <strong>发布检查结果</strong> · 未开始
        </el-timeline-item>
      </el-timeline>
    </section>
    <section v-if="component === 'tree'" class="gallery-box gallery-stack" data-component="tree">
      <div class="gallery-row">
        <el-radio-group v-model="treeSelectionMode" aria-label="树节点选择方式">
          <el-radio value="single">直接点击单选</el-radio>
          <el-radio value="radio">带单选框</el-radio>
          <el-radio value="multiple">多选</el-radio>
        </el-radio-group>
        <el-switch v-model="showTreeIcons" aria-label="显示节点图标" />
        <span>显示节点图标</span>
        <el-switch v-model="showTreeLines" aria-label="显示层级连线" />
        <span>显示层级连线</span>
      </div>
      <el-tree :data="tree" node-key="id" :default-expanded-keys="expandedTreeKeys" :indent="24"
        :show-checkbox="treeSelectionMode === 'multiple'" :highlight-current="treeSelectionMode === 'single'"
        :current-node-key="treeCurrentKey" @node-click="treeCurrentKey = $event.id"
        :expand-on-click-node="treeSelectionMode === 'multiple'"
        class="hota-selectable-tree" :class="{ 'hota-tree-with-lines': showTreeLines }">
        <template #default="{ node }">
          <span v-if="showTreeLines" class="hota-tree-node-lines" aria-hidden="true" :style="{ '--hota-tree-level': node.level }">
            <span v-if="node.level > 1" class="hota-tree-node-lines__branch"></span>
            <span v-if="node.expanded && !node.isLeaf" class="hota-tree-node-lines__stem"></span>
          </span>
          <el-radio
            v-if="treeSelectionMode === 'radio'"
            v-model="treeCurrentKey"
            class="hota-tree-node-radio"
            name="hota-gallery-tree-node"
            :value="node.key"
            :label="node.label"
            @click.stop
            @keydown.stop
          />
          <span class="hota-tree-node-label">
            <Icon v-if="showTreeIcons" class="hota-tree-node-label__icon" name="folder" size="var(--size_level8)" />
            <span>{{ node.label }}</span>
          </span>
        </template>
      </el-tree>
    </section>
    <section v-if="component === 'breadcrumb'" class="gallery-box gallery-stack" data-component="breadcrumb">
      <el-breadcrumb separator="/"><el-breadcrumb-item>设备管理</el-breadcrumb-item><el-breadcrumb-item>设备列表</el-breadcrumb-item></el-breadcrumb>
    </section>
    <section v-if="component === 'dropdown'" class="gallery-box gallery-stack" data-component="dropdown">
      <el-dropdown @command="menu = $event"><el-button>下拉菜单</el-button><template #dropdown><el-dropdown-menu><el-dropdown-item command="导出">导出</el-dropdown-item><el-dropdown-item command="复制">复制</el-dropdown-item></el-dropdown-menu></template></el-dropdown><p class="gallery-note" aria-live="polite">{{ menu }}</p>
    </section>
    <section v-if="component === 'menu'" class="gallery-box gallery-stack" data-component="menu">
      <div class="gallery-row">
        <el-switch v-model="showPrimaryMenuIcons"
          aria-label="显示一级菜单图标" />
        <span>显示一级菜单图标</span>
      </div>
      <el-menu aria-label="设备菜单" :default-openeds="['devices', 'inventory']" @select="menu = $event">
        <el-sub-menu index="devices">
          <template #title>
            <Icon v-if="showPrimaryMenuIcons" class="hota-menu-leading-icon" name="server" size="1rem" />
            <span>设备管理</span>
          </template>
          <el-sub-menu index="inventory">
            <template #title>设备资源</template>
            <el-menu-item index="设备列表">设备列表</el-menu-item>
            <el-menu-item index="设备分组">设备分组</el-menu-item>
          </el-sub-menu>
          <el-menu-item index="设备告警">设备告警</el-menu-item>
        </el-sub-menu>
        <el-sub-menu index="reports">
          <template #title>
            <Icon v-if="showPrimaryMenuIcons" class="hota-menu-leading-icon" name="file-chart-column" size="1rem" />
            <span>运维报表</span>
          </template>
          <el-menu-item index="运行报告">运行报告</el-menu-item>
        </el-sub-menu>
        <el-menu-item index="系统设置">
          <Icon v-if="showPrimaryMenuIcons" class="hota-menu-leading-icon" name="settings" size="1rem" />
          <span>系统设置</span>
        </el-menu-item>
      </el-menu>
      <p class="gallery-note" aria-live="polite">{{ menu }}</p>
    </section>
    <section v-if="component === 'steps'" class="gallery-box gallery-stack" data-component="steps">
      <el-steps :active="step" finish-status="success"><el-step title="创建" /><el-step title="审核" /><el-step title="完成" /></el-steps><el-button @click="step = (step + 1) % 4">更新步骤</el-button>
    </section>
    <section v-if="component === 'tabs'" class="gallery-box gallery-stack" data-component="tabs">
      <el-tabs v-model="tab"><el-tab-pane label="概览" name="overview">设备运行概况</el-tab-pane><el-tab-pane label="详情" name="detail">查看设备连接状态和设置。</el-tab-pane></el-tabs>
    </section>
    <section v-if="component === 'dialog'" class="gallery-box gallery-stack" data-component="dialog">
      <div class="gallery-row">
        <el-button v-for="example in dialogExamples" :key="example.type" @click="openDialog(example)">
          {{ example.label }}
        </el-button>
      </div>
      <el-dialog v-model="dialog" width="min(400px, 90vw)">
        <template #header="{ titleId, titleClass }">
          <span :id="titleId" :class="[titleClass, 'hota-dialog-title']" role="heading" aria-level="2">
            <svg
              :class="['hota-dialog-status', 'hota-dialog-status--' + dialogExample.type]"
              viewBox="0 0 24 24" aria-hidden="true"
            >
              <path v-if="dialogExample.type === 'warning'" class="hota-dialog-status__fill" d="M10.3 3.1a2 2 0 0 1 3.4 0l9 15.4a2 2 0 0 1-1.7 3H3a2 2 0 0 1-1.7-3z" />
              <circle v-else class="hota-dialog-status__fill" cx="12" cy="12" r="11" />
              <path :d="dialogExample.symbol" class="hota-dialog-status__symbol" />
            </svg>
            <span>{{ dialogExample.title }}</span>
          </span>
        </template>
        <p>{{ dialogExample.message }}</p>
        <template #footer>
          <ButtonActions
            :primary-action="{ id: 'confirm', label: '确认' }"
            :secondary-actions="[{ id: 'cancel', label: '取消' }]"
            @action="dialog = false"
          />
        </template>
      </el-dialog>
    </section>
    <section v-if="component === 'drawer'" class="gallery-box gallery-stack" data-component="drawer">
      <el-button @click="drawer = true">打开抽屉</el-button>
      <el-drawer v-model="drawer" title="通知详情" size="min(360px, 90vw)">
        <p>设备已完成状态同步。</p>
        <template #footer>
          <ButtonActions
            :primary-action="{ id: 'confirm', label: '确认' }"
            :secondary-actions="[{ id: 'cancel', label: '取消' }]"
            @action="drawer = false"
          />
        </template>
      </el-drawer>
    </section>
    <section v-if="component === 'message'" class="gallery-box gallery-stack" data-component="message">
      <el-button @click="showMessage">消息提示</el-button>
    </section>
    <section v-if="component === 'notification'" class="gallery-box gallery-stack" data-component="notification">
      <el-button @click="showNotification">通知提示</el-button>
    </section>
    <section v-if="component === 'divider'" class="gallery-box gallery-stack" data-component="divider">
      <p>设备详情</p><el-divider content-position="left">运行记录</el-divider><p>09:30 · 设备接入</p>
    </section>
    <section v-if="component === 'index'" class="gallery-box gallery-stack" data-component="index">
      <div class="gallery-row">
        <span class="gallery-note">Vue {{ officialCatalog.vue }} · Element Plus {{ officialCatalog.elementPlus }} · {{ officialCatalog.inventory.length }} 个可注册导出</span>
        <el-input v-model="libraryQuery" class="gallery-field-control" aria-label="搜索官方组件" placeholder="搜索组件名，如 ElUpload" clearable />
      </div><div class="gallery-scroll"><table class="gallery-table"><thead><tr><th>官方导出</th><th>展台</th></tr></thead><tbody><tr v-for="item in matchingOfficial" :key="item.name"><td><code>{{ item.name }}</code></td><td>{{ item.status }}</td></tr></tbody></table></div>
      <p v-if="matchingOfficial.length === 0" class="gallery-note">没有匹配的组件。</p>
    </section>
    <OfficialSamples v-if="isOfficialSample" :component="component" :table-actions="tableActions" @table-action="showTableAction" />
    <el-dialog v-if="component === 'table' || component === 'table-v2'"
      v-model="tableActionDialog.open" :title="tableActionDialog.title" width="min(400px, 90vw)">
      <p>{{ tableActionDialog.message }}</p>
      <template #footer>
        <el-button type="primary" @click="tableActionDialog.open = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>
<script lang="ts">
import { computed, reactive, ref } from "vue";
import { ElMessage, ElNotification } from "element-plus";
import { Icon } from "../../../assets/shared/icon.js";
import Chart from "../../../assets/shared/chart.js";
import TableColumnResize from "./table-column-resize.vue";
import ButtonActions from "../../components/button-actions/index.vue";
import TableActions from "./table-actions.vue";
import TableColumnSettings from "./table-column-settings.vue";
import OfficialSamples from "./official/index.vue";
import { extensionIds } from "./catalog.ts";
import { officialCatalog } from "../foundations/data.ts";
import { sampleRecords } from "../../api/preview.ts";
export default {
  components: { Icon, Chart, ButtonActions, OfficialSamples, TableActions, TableColumnSettings, TableColumnResize },
  props: { component:{type:String,required:true} },
  setup(props) {
    const buttonSizes = [
      { size: "large", label: "大尺寸 · 32px" },
      { size: "default", label: "中尺寸 · 28px" },
      { size: "small", label: "小尺寸 · 24px" },
    ];
    const isOfficialSample = computed(() => extensionIds.includes(props.component));
    const libraryQuery = ref("");
    const matchingOfficial = computed(() => officialCatalog.inventory.filter(item => item.name.toLowerCase().includes(libraryQuery.value.trim().toLowerCase())));
    const switchText = ref(false), datesOnly = ref(null), badgeCount = ref(12);
    const segment = ref("列表"), partialSegment = ref("列表"), radio = ref("标准"), checked = ref(true), enabled = ref(true);
    const keyword = ref(""), memo = ref(""), select = ref(""), quantity = ref(2), date = ref(null), time = ref(null), slider = ref(65);
    const tab = ref("overview"), step = ref(1), page = ref(1), dialog = ref(false), drawer = ref(false), menu = ref("");
    const multiSelectOptions = [
      { value: "gateway", label: "网关" },
      { value: "switch", label: "交换机" },
      { value: "access-point", label: "接入点" },
    ];
    const selectedDevices = ref<string[]>([]);
    const allDevicesSelected = computed(() => selectedDevices.value.length === multiSelectOptions.length);
    const someDevicesSelected = computed(() => selectedDevices.value.length > 0 && !allDevicesSelected.value);
    function setAllDevices(checked: boolean) {
      selectedDevices.value = checked ? multiSelectOptions.map(option => option.value) : [];
    }
    const dialogExamples = [
      { type: "info", symbol: "M12 11v5m0-8h.01", label: "消息对话框", title: "维护通知", message: "设备将在今晚 22:00 开始维护。" },
      { type: "success", symbol: "m8 12 2.5 2.5L16 9", label: "成功对话框", title: "配置已保存", message: "设备将在下一次同步时应用新配置。" },
      { type: "warning", symbol: "M12 9v5m0 3h.01", label: "告警对话框", title: "设备即将离线", message: "重启会暂时中断设备连接，请确认当前没有运行中的任务。" },
      { type: "error", symbol: "m9 9 6 6m0-6-6 6", label: "错误对话框", title: "同步失败", message: "设备未响应。请检查连接后重试。" },
    ];
    const dialogExample = ref(dialogExamples[0]);
    function openDialog(example: typeof dialogExamples[number]) {
      dialogExample.value = example;
      dialog.value = true;
    }
    const showPrimaryMenuIcons = ref(true);
    const treeSites = [
      { id: "north", label: "北区", rooms: ["台北机房", "新竹机房"] },
      { id: "central", label: "中区", rooms: ["台中机房", "彰化机房"] },
      { id: "south", label: "南区", rooms: ["台南机房", "高雄机房"] },
    ];
    const tree = treeSites.map(site => ({
      id: site.id,
      label: site.label,
      children: site.rooms.map((room, roomIndex) => {
        const roomId = site.id + "-" + (roomIndex + 1);
        return {
          id: roomId,
          label: room,
          children: ["核心网络", "接入网络", "环境监控"].map((group, groupIndex) => {
            const groupId = roomId + "-" + (groupIndex + 1);
            const deviceNames = [
              ["核心交换机 01", "边界网关 01", "防火墙 01"],
              ["接入交换机 01", "无线接入点 01"],
              ["温湿度传感器 01", "电源监控器 01"],
            ][groupIndex];
            return {
              id: groupId,
              label: group,
              children: deviceNames.map((label, deviceIndex) => ({
                id: groupId + "-" + (deviceIndex + 1),
                label,
              })),
            };
          }),
        };
      }),
    }));
    const treeSelectionMode = ref("multiple");
    const treeCurrentKey = ref<string>();
    const showTreeIcons = ref(true);
    const showTreeLines = ref(true);
    const expandedTreeKeys = ["north", "north-1", "north-1-1", "north-1-2", "south"];
    const tags = [
      { color: "gray", label: "灰色" },
      { color: "red", label: "红色" },
      { color: "rose", label: "玫红" },
      { color: "orange", label: "橙色" },
      { color: "yellow", label: "黄色" },
      { color: "green", label: "绿色" },
      { color: "mint", label: "薄荷绿" },
      { color: "cyan", label: "青色" },
      { color: "blue", label: "蓝色" },
      { color: "indigo", label: "靛蓝" },
      { color: "purple", label: "紫色" },
      { color: "pink", label: "粉色" },
    ];
    const region = ref([]), team = ref(""), virtual = ref(""), dateTime = ref(null), dateRange = ref(null);
    const checkedGroup = ref(["网关"]), inputTags = ref(["运行中"]);
    const checkTagExamples = reactive([
      { size: "medium", label: "Medium · 32px" },
      { size: "small", label: "Small · 24px" },
      { size: "mini", label: "Mini · 20px" },
    ].map(example => ({
      ...example,
      options: [{ label: "仅在线设备", checked: false }, { label: "仅网关", checked: true }],
    })));
    const regions = [{value:"north",label:"北区",children:[{value:"taipei",label:"台北机房"},{value:"hsinchu",label:"新竹机房"}]},{value:"south",label:"南区",children:[{value:"kaohsiung",label:"高雄机房"}]}];
    const deviceOptions = Array.from({length:100},(_,index) => ({value:"device-"+(index+1),label:"设备 "+(index+1)}));
    const rows = sampleRecords.slice(0,9);
    const tableRows = rows.slice(0,5);
    const wideTableRows = tableRows.map(row => ({
      ...row,
      deviceType: row.id % 2 ? "工业网关" : "核心交换机",
      ip: "192.168.10." + (100 + row.id),
      model: row.id % 2 ? "GW-2400" : "SW-4800",
      firmware: row.id % 2 ? "v2.8.1" : "v3.1.0",
      owner: ["运维一组", "网络平台主管组", "现场支持组"][(row.id - 1) % 3],
      lastSeen: `2026-11-28 09:${String(row.id * 7).padStart(2, "0")}`,
      assetCode: "NET-" + String(row.id).padStart(4, "0"),
    }));
    const wideTableColumns = [
      { key: "deviceType", title: "设备类型", minWidth: 128 },
      { key: "ip", title: "IP 地址", minWidth: 156 },
      { key: "model", title: "型号", minWidth: 120 },
      { key: "firmware", title: "固件版本", minWidth: 128 },
      { key: "owner", title: "负责团队", minWidth: 148 },
      { key: "lastSeen", title: "最后在线时间", minWidth: 184 },
      { key: "assetCode", title: "资产编号", minWidth: 136 },
    ];
    const tableActions = [
      { id: "details", label: "查看详情", icon: "eye" },
      { id: "location", label: "查看区域", icon: "map-pin" },
      { id: "status", label: "查看状态", icon: "activity" },
      { id: "id", label: "查看编号", icon: "hash" },
    ];
    const tableActionDialog = reactive({ open: false, title: "", message: "" });
    function showTableAction(row: (typeof tableRows)[number], action: string) {
      const messages: Record<string, string> = {
        details: `区域 ${row.location} · 状态 ${row.status}`,
        location: `区域 ${row.location}`,
        status: `状态 ${row.status}`,
        id: `编号 ${row.id}`,
      };
      const message = messages[action];
      if (!message) return;
      Object.assign(tableActionDialog, { open: true, title: row.name, message });
    }
    const tableExamples = [
      { id: "plain", label: "无辅助列", actionCount: 1 },
      { id: "index", label: "序号", actionCount: 3 },
      { id: "selection", label: "复选框多选", actionCount: 4 },
    ].map(example => reactive({
      ...example,
      auxWidth: undefined as number | undefined,
      hidden: reactive(new Set<string>()),
      columns: reactive([
        { key: "name", title: "设备名称", minWidth: 135 },
        { key: "location", title: "区域", minWidth: 130 },
        { key: "status", title: "状态", minWidth: 110 },
        ...(example.id === "index" ? wideTableColumns.map(column => ({ ...column })) : []),
      ] as Array<{ key: string; title: string; minWidth?: number; width?: number }>),
    }));
    function visibleDataColumns(example: (typeof tableExamples)[number]) {
      return example.columns.filter(column => !example.hidden.has(column.key));
    }
    function moveTableColumn(columns: (typeof tableExamples)[number]["columns"], key: string, index: number) {
      const from = columns.findIndex(column => column.key === key);
      if (from !== index) columns.splice(index, 0, ...columns.splice(from, 1));
    }
    function setColumnVisibility(hidden: Set<string>, key: string, visible: boolean) {
      if (visible) hidden.delete(key);
      else hidden.add(key);
    }
    function showMessage() { ElMessage.success("已触发消息提示"); }
    function showNotification() { ElNotification({ title:"设备通知", message:"设备已完成本地状态同步。" }); }
    const progressOption = computed(() => ({
      aria: { enabled: true },
      grid: { left: 58, right: 44, top: 0, bottom: 0 },
      xAxis: { type: "value", min: 0, max: 100, show: false },
      yAxis: {
        type: "category", inverse: true, data: ["进行中", "已完成", "异常"],
        axisLine: { show: false }, axisTick: { show: false },
      },
      series: [{
        type: "bar",
        barWidth: 8,
        showBackground: true,
        backgroundStyle: { color: "var(--color-border-separator-sbutle)", borderRadius: 4 },
        itemStyle: { borderRadius: 4 },
        label: { show: true, position: "right", formatter: "{c}%" },
        data: [
          { value: slider.value, itemStyle: { color: "var(--color-action)" } },
          { value: 100, itemStyle: { color: "var(--color-success)" } },
          { value: 45, itemStyle: { color: "var(--color-error)" } },
        ],
      }],
    }));
    return { progressOption, buttonSizes, isOfficialSample, switchText, datesOnly, badgeCount, officialCatalog, libraryQuery, matchingOfficial, region, team, virtual, dateTime, dateRange, checkedGroup, inputTags, checkTagExamples, regions, deviceOptions, showNotification, segment, partialSegment, radio, checked, enabled, keyword, memo, select, multiSelectOptions, selectedDevices, allDevicesSelected, someDevicesSelected, setAllDevices, quantity, date, time, slider, tab, step, page, dialog, dialogExamples, dialogExample, openDialog, drawer, menu, showPrimaryMenuIcons, tree, expandedTreeKeys, treeSelectionMode, treeCurrentKey, showTreeIcons, showTreeLines, tags, rows, tableRows, wideTableRows, tableExamples, tableActions, tableActionDialog, showTableAction, setColumnVisibility, visibleDataColumns, moveTableColumn, showMessage };
  }
};
</script>
