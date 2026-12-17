<template>
  <HotaSelect v-model="status" :options="options" />
  <HotaSelect v-model="status" :options="options" borderless />
  <HotaSelect v-model="selected" :options="options" multiple />
</template>
