<template>
  <div class="auxiliary-data">
    <Select :srcSelect="srcSelect" :typeSelect="typeSelect" />
    <Table :srcSelect="srcSelect" :typeSelect="typeSelect"  />
  </div>
</template>

<script setup lang="ts">
  import { onBeforeMount, ref } from 'vue';
  import { getSelectVoApi } from '/@/api/dataAdmin/auxiliaryData';
  import Select from './components/Select.vue';
  import Table from './components/Table.vue';
  const srcSelect = ref([])
  const typeSelect = ref([])

  onBeforeMount(async () => {
    const res = await getSelectVoApi();
    srcSelect.value = res.info.srcSelect || [];
    typeSelect.value = res.info.typeSelect || [];
  });
</script>

<style lang="less" scoped>
  .auxiliary-data {
    padding: 20px;
    height: 100%;
  }
</style>
