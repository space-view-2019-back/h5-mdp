<template>
  <div :class="props.className" class="status">
    <span v-if="props.status === 3"><Icon icon="material-symbols:error-circle-rounded" /></span>
    <span v-else-if="props.status === 1"><Icon icon="ci:info-circle" /></span>
    <span v-else-if="props.status === 2"><Icon icon="clarity:success-standard-solid" /></span>
    {{ props.text }}
  </div>
</template>

<script setup lang="ts">
  import { defineProps } from 'vue';
  import { Icon } from '/@/components/Icon';

  const props = defineProps({
    className: {
      type: String,
      default: ',',
    },
    status: {
      type: Number,
      default: -1,
    },
    text: {
      type: String,
      default: '',
    },
  });
</script>

<style>
  .status {
    display: inline-block;
    user-select: none;
  }
  .processing {
    color: #1890ff;
  }
  .success {
    color: #1ac7a4;
  }
  .error {
    color: #df2323;
  }
</style>
