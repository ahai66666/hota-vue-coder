<template>
  <SecondLevelPage v-bind="$attrs">
    <template v-for="name in Object.keys($slots).filter(name => name !== 'default' && name !== 'completed' && name !== 'main-footer')" :key="name" #[name]="scope">
      <slot :name="name" v-bind="scope || {}" />
    </template>
    <template #default>
      <StepsCard :steps="steps" :active="active" :label="hotaLabels.taskProgress ?? '任务进度'" />
      <slot v-if="steps[active]" :step="steps[active]" :index="active" />
      <SectionCard v-else-if="active === steps.length" class="hota-section--flat">
        <slot name="completed">{{ hotaLabels.taskCompleted ?? '任务已完成' }}</slot>
      </SectionCard>
    </template>
    <template v-if="steps[active]" #main-footer>
      <div class="hota-step-task__actions">
        <ButtonActions size="large" :aria-label="hotaLabels.taskActions ?? '任务操作'"
          :primary-action="{ id: 'next', label: active === steps.length - 1 ? (submitLabel ?? hotaLabels.submit ?? '提交') : (hotaLabels.nextStep ?? '下一步'), disabled: nextDisabled }"
          :secondary-actions="[{ id: 'back', label: hotaLabels.prevStep ?? '上一步', disabled: active === 0 }]"
          @action="navigateStep" />
      </div>
    </template>
  </SecondLevelPage>
</template>

<script lang="ts">
import { inject } from "vue";
import type { PropType } from "vue";
import ButtonActions from "../../components/button-actions/index.vue";
import StepsCard from "../../components/card-block/steps-card.vue";
import SectionCard from "../../components/section-card/index.vue";
import SecondLevelPage from "../second-level-page/index.vue";

type TaskStep = { id: string; title: string };

export default {
  name: "StepTask",
  components: { ButtonActions, SecondLevelPage, StepsCard, SectionCard },
  inheritAttrs: false,
  props: {
    steps: {
      type: Array as PropType<readonly TaskStep[]>,
      required: true,
      validator: (steps: readonly TaskStep[]) => steps.length >= 2,
    },
    active: { type: Number, default: 0 },
    nextDisabled: Boolean,
    submitLabel: { type: String, default: undefined },
  },
  emits: ["update:active", "submit"],
  setup(props, { emit }) {
    const hotaLabels = inject<Record<string, any>>("hotaLabels", {});
    function navigateStep(action: string) {
      if (action === "back" && props.active > 0) {
        emit("update:active", props.active - 1);
        return;
      }
      if (action !== "next" || props.nextDisabled) return;
      if (props.active === props.steps.length - 1) emit("submit");
      else emit("update:active", props.active + 1);
    }
    return { hotaLabels, navigateStep };
  },
};
</script>

<style>
.hota-step-task__actions {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  block-size: var(--size_level30);
  padding-inline: var(--spacing-6);
  background: var(--surface-container);
  border-block-start: 0.5px solid var(--divider);
}

.hota-step-task__actions > .hota-button-actions {
  flex-wrap: nowrap;
}
</style>
