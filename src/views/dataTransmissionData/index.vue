<template>
  <div class="data-transmission" id="data-transmission">
    <Select
      :satelliteOptions="satelliteOptions"
      :dataTypeOptions="dataTypeOptions"
      :handleStatusOptions="handleStatusOptions"
      id="data-transmission-select"
    />
    <!-- <Table id="data-transmission-table" :style="{ height: getHeight }" /> -->
  </div>
</template>

<script setup lang="ts">
  import { onBeforeMount, ref, onMounted, reactive, computed } from 'vue';
  import { getSatelliteListApi, getFileTypeListApi } from '/@/api/dataAdmin/dataTransmissionData';
  import useGetElementHeight from '/@/hooks/core/useHeight';
  import type { attributeType } from '/@/hooks/core/useHeight';
  import Select from './components/Select.vue';
  import Table from './components/Table.vue';

  interface OptionsType {
    label: string;
    value: string;
  }
  const dataTypeOptions = ref<OptionsType[]>([]);
  const satelliteOptions = ref<OptionsType[]>([]);
  const handleStatusOptions = ref<OptionsType[]>([]);

  const container = reactive<{ dataTransmission: attributeType; select: attributeType }>({
    dataTransmission: { height: ref(0), width: ref(0) },
    select: { height: ref(0), width: ref(0) },
  });

  onBeforeMount(async () => {
    setHandleStatusOptions();
    getSatelliteListAction();
    getFileTypeListAction();
  });

  onMounted(async () => {
    const dataTransmission = await useGetElementHeight(
      document.getElementById('data-transmission') as HTMLElement,
      true,
    );

    const select = await useGetElementHeight(
      document.getElementById('data-transmission-select') as HTMLElement,
    );
    container.dataTransmission = dataTransmission;
    container.select = select;
  });

  const getHeight = computed(() => {
    return container.dataTransmission.height - (container.select.height + 29) + 'px';
  });

  // 获取卫星可选列表
  async function getSatelliteListAction() {
    const { status, info } = await getSatelliteListApi();
    if (status) {
      satelliteOptions.value = info.map((e) => {
        return { label: e.cnName, value: e.id };
      });
    }
  }
  // 获取数据类型可选
  async function getFileTypeListAction() {
    const { status, info } = await getFileTypeListApi();
    if (status) {
      dataTypeOptions.value = info;
    }
  }
  // 获取处理状态类型可选
  function setHandleStatusOptions() {
    handleStatusOptions.value = [
      {
        label: '处理中',
        value: '1',
      },
      {
        label: '处理成功',
        value: '2',
      },
      {
        label: '处理失败',
        value: '3',
      },
    ];
  }
</script>

<style lang="less" scoped>
  .data-transmission {
    height: 100%;
  }
</style>
