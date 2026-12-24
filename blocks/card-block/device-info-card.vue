<script setup lang="ts">
import { inject, ref, useId, watch } from 'vue'
import { ElLink } from 'element-plus'
import HotaTag from '../tag/index.vue'
import { DecorativeIcon } from '../../../assets/shared/icon.js'
import CollapsibleMenu from '../collapsible-menu/index.vue'
import FormBlock from '../form-block/index.vue'
import ReadOnlyForm from '../read-only-form/index.vue'
import SectionCard from '../section-card/index.vue'

defineOptions({ name: 'DeviceInfoCard' })

interface DeviceTag {
  id: string
  label: string
  color: string
}

interface DeviceField {
  id: string
  label: string
  value?: string | number | null
}

interface Props {
  name: string
  titleHref?: string
  tags?: readonly DeviceTag[]
  fields?: readonly DeviceField[]
  description?: string
  collapsible?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  tags: () => [],
  fields: () => [],
  collapsible: true,
})

interface HotaLabels {
  collapse?: string
  expand?: string
}

const hotaLabels = inject<HotaLabels>('hotaLabels', {})
const titleId = useId()
const detailsId = useId()
const detailsExpanded = ref(true)

watch(
  () => props.collapsible,
  () => {
    detailsExpanded.value = true
  },
)
</script>

<template>
  <SectionCard class="hota-section--flat" :aria-labelledby="titleId">
    <div
      class="gallery-card-device-layout"
      :class="{ 'gallery-card-device-layout--actions': $slots.actions }"
    >
      <div
        class="gallery-card-device"
        :class="{ 'gallery-card-device--description': description !== undefined }"
      >
        <DecorativeIcon size="large" tone="blue" />
        <div class="gallery-card-device__content">
          <div class="gallery-card-device__heading">
            <h3 :id="titleId" class="gallery-card-device__title">
              <ElLink v-if="titleHref" class="hota-link-title" :href="titleHref">{{ name }}</ElLink>
              <template v-else>{{ name }}</template>
            </h3>
            <HotaTag
              v-for="tag in tags.slice(0, 3)"
              :key="tag.id"
              class="hota-tag"
              data-hota-tag-size="mini"
              :data-hota-tag-color="tag.color"
              >{{ tag.label }}</HotaTag
            >
          </div>
          <div v-if="description !== undefined" class="gallery-card-device__description-row">
            <p class="gallery-card-device__description" :title="description">{{ description }}</p>
            <CollapsibleMenu
              v-if="collapsible && fields.length"
              v-model="detailsExpanded"
              :label="detailsExpanded ? (hotaLabels.collapse ?? '收起') : (hotaLabels.expand ?? '展开')"
              :controls="detailsId"
            />
          </div>
          <FormBlock v-else :fields="fields" readonly label-position="left" />
        </div>
      </div>
      <div v-if="$slots.actions" class="gallery-card-device__actions">
        <slot name="actions" />
      </div>
    </div>
    <ReadOnlyForm
      v-if="description !== undefined && fields.length"
      v-show="!collapsible || detailsExpanded"
      :id="detailsId"
      class="gallery-card-device__details"
      :fields="fields"
      label-position="top"
    />
  </SectionCard>
</template>

<style>
.gallery-card-device-layout--actions {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--spacing-4);
}

.gallery-card-device-layout--actions > .gallery-card-device {
  flex: 1 1 14rem;
  min-inline-size: 0;
}

.gallery-card-device__actions {
  margin-inline-start: auto;
  min-inline-size: 0;
  max-inline-size: 100%;
}

.gallery-card-device {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  column-gap: var(--spacing-4);
}

.gallery-card-device__content {
  display: grid;
  min-inline-size: 0;
  gap: var(--spacing-1);
}

.gallery-card-device__heading {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--spacing-4);
}

.gallery-card-device .gallery-card-device__title {
  margin: 0;
  font: var(--font-headline-5);
  color: var(--blue-50);
}

.gallery-card-device--description .gallery-card-device__title {
  color: var(--color-text-primary);
}

.gallery-card-device__description-row {
  display: flex;
  align-items: baseline;
  gap: var(--spacing-2);
  min-width: 0;
}

.gallery-card-device__description {
  min-width: 0;
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font: var(--font-body-2);
  color: var(--color-text-secondary);
}

.hota-read-only-form.gallery-card-device__details {
  padding-inline-start: var(--size_level32);
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 6rem), 1fr));
  margin-block-start: var(--spacing-4);
}
</style>
