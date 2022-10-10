<template>
  <div class="auxiliary-data" id="auxiliary-data">
    <Select :srcSelect="srcSelect" :typeSelect="typeSelect" id="auxiliary-data-select" />
    <Table :srcSelect="srcSelect" :typeSelect="typeSelect" id="auxiliary-data-table"  :style="{ height: getHeight }" />
  </div>
</template>

<script setup lang="ts">
  import { onBeforeMount, ref, onMounted, reactive, computed } from 'vue';
  import { getSelectVoApi } from '/@/api/dataAdmin/auxiliaryData';
  import useGetElementHeight, { attributeType } from '/@/hooks/core/useHeight';
  import Select from './components/Select.vue';
  import Table from './components/Table.vue';
  const srcSelect = ref([]);
  const typeSelect = ref([]);

  onBeforeMount(async () => {
    const res = await getSelectVoApi();
    srcSelect.value = res.info.srcSelect || [];
    typeSelect.value = res.info.typeSelect || [];
  });

  const container = reactive<{ auxiliaryData: attributeType; select: attributeType }>({
    auxiliaryData: { height: 0, width: 0 },
    select: { height: 0, width: 0 },
  });
  onMounted(async () => {
    const auxiliaryData = await useGetElementHeight(
      document.getElementById('auxiliary-data') as HTMLElement,
      true,
    );

    const select = await useGetElementHeight(
      document.getElementById('auxiliary-data-select') as HTMLElement,
    );
    container.auxiliaryData = auxiliaryData;
    container.select = select;
  });

  const getHeight = computed(() => {
    return container.auxiliaryData.height - (container.select.height + 29) + 'px';
  });
</script>

<style lang="less" scoped>
  .auxiliary-data {
    height: 100%;
  }
</style>
