<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import { ElButton } from 'element-plus'
import TableSkeleton from '../../../components/table-skeleton/index.vue'
import DeviceTableCard from '../../../components/card-block/device-table-card.vue'

const loading = ref(false)
const columns = [
  { key: 'name', title: '设备名称' },
  { key: 'location', title: '区域' },
]
const rows = Array.from({ length: 10 }, (_, i) => ({
  id: String(i + 1), name: '测试设备 ' + (i + 1), location: ['深圳', '上海', '北京'][i % 3],
}))
let timer: ReturnType<typeof setTimeout>
function replay() {
  clearTimeout(timer)
  loading.value = true
  timer = setTimeout(() => { loading.value = false }, 900)
}
onUnmounted(() => clearTimeout(timer))
replay()
</script>

<template>
  <section class="gallery-stack" data-block="table-skeleton">
    <div><ElButton @click="replay">重新加载</ElButton></div>
    <TableSkeleton :loading="loading" :page-size="10" v-slot="{ placeholders, pending }">
      <DeviceTableCard :records="pending ? placeholders : rows" :columns="columns"
        :inert="pending || undefined" :total="rows.length" :show-toolbar="false"
        :initial-query="{ pageSize: 10 }" :selectable="false" />
    </TableSkeleton>
  </section>
</template>
