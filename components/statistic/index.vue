<!-- Lucian UX/UI Prompt #098 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#098 -->
<script setup lang="ts">
import { inject, onBeforeUpdate, onUpdated, ref } from 'vue'
import { ElOption, ElStatistic } from 'element-plus'
import { DecorativeIcon, Icon } from '../../../assets/shared/icon.js'
import HotaSelect from '../select/index.vue'

defineOptions({ name: 'HotaStatistic' })

interface Props {
  title?: string
  value?: number
  animated?: boolean
  unit?: string
  period?: string
  periodOptions?: readonly string[]
  variant?: 'vertical' | 'inline' | 'vertical-icon' | 'vertical-filter'
  suffixText?: string
  icon?: string
  iconTone?: string
}

const props = withDefaults(defineProps<Props>(), {
  animated: true,
  variant: 'vertical',
  icon: 'server-filled',
  iconTone: 'blue',
})

const emit = defineEmits<{
  'update:period': [value: string]
}>()

interface HotaLabels {
  peak?: string
  periodSuffix?: string
}

const hotaLabels = inject<HotaLabels>('hotaLabels', {})
// Keep Element Plus formatting and only decorate the changed glyphs after its patch.
const statistic = ref<InstanceType<typeof ElStatistic>>()
const numberElement = () => (statistic.value?.$el as HTMLElement | undefined)
  ?.querySelector<HTMLElement>(':scope > .el-statistic__content > .el-statistic__number')
let previous = ''

onBeforeUpdate(() => {
  previous = numberElement()?.textContent ?? ''
})

onUpdated(() => {
  const number = numberElement()
  if (!number) return
  const next = number.textContent ?? ''
  if (!props.animated || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    if (number.childElementCount) number.textContent = next
    return
  }
  if (!previous || previous === next) return

  // Align from the units digit even when a thousands separator appears.
  const offset = previous.length - next.length
  const fragment = document.createDocumentFragment()
  for (let i = 0; i < next.length; i++) {
    const digit = next[i]
    const old = previous[i + offset]
    if (!/^[0-9]$/.test(digit) || digit === old) {
      fragment.append(digit)
      continue
    }
    const cell = document.createElement('span')
    const reel = document.createElement('span')
    cell.className = 'hota-rolling-digit'
    if (old && /^[0-9]$/.test(old)) reel.dataset.previous = old
    reel.textContent = digit
    reel.addEventListener('animationend', () => cell.replaceWith(digit), { once: true })
    cell.append(reel)
    fragment.append(cell)
  }
  number.replaceChildren(fragment)
})
</script>

<template>
  <ElStatistic
    ref="statistic"
    :title="title"
    :value="value"
    :suffix="unit"
    :class="{ 'hota-statistic-inline': variant === 'inline' }"
  >
    <template v-if="variant === 'vertical-icon' || variant === 'vertical-filter'" #prefix>
      <DecorativeIcon class="hota-statistic-icon" size="large" :tone="iconTone">
        <Icon :name="icon" size="100%" />
      </DecorativeIcon>
    </template>
    <template v-if="variant === 'vertical-filter'" #title>
      <span class="hota-statistic-filter">
        <span>{{ title }}（</span>
        <HotaSelect
          :model-value="period"
          borderless
          :aria-label="(title ?? '') + (hotaLabels.periodSuffix ?? '统计周期')"
          @update:model-value="emit('update:period', String($event ?? ''))"
        >
          <ElOption v-for="label in periodOptions" :key="label" :label="label" :value="label" />
        </HotaSelect>
        <span>{{ suffixText ?? hotaLabels.peak ?? '峰值' }}）</span>
      </span>
    </template>
    <template v-if="$slots.suffix" #suffix><slot name="suffix" /></template>
  </ElStatistic>
</template>
