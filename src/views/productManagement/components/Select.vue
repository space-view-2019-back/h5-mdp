<template>
  <div class="select" id="poroduct-management">
    <SelectForm
      id="poroduct-management-form"
      :satelliteOptions="satelliteOptions"
      :productOptions="productOptions"
    />
    <SelectTable
      id="poroduct-management-table"
      :getHeight="getHeight"
      :style="{ height: getHeight }"
      :satelliteOptions="satelliteOptions"
      :productOptions="productOptions"
    />
  </div>
</template>

<script setup lang="ts">
  import { Ref, ref, onMounted, reactive, computed, onBeforeMount, watch, nextTick } from 'vue';
  import useGetElementHeight from '/@/hooks/core/useHeight';
  import SelectForm from './SelectForm.vue';
  import SelectTable from './SelectTable.vue';
  import { useHeaderSetting } from '/@/hooks/setting/useHeaderSetting';
  import { useMenuSetting } from '/@/hooks/setting/useMenuSetting';
  import { getSatelliteListApi, getFileTypeListApi } from '/@/api/dataAdmin/productData';

  const { getShowMenu } = useMenuSetting();
  const { getShowHeader } = useHeaderSetting();

  interface heightWidthType {
    height: Ref;
    width: Ref;
  }
  // 计算样式
  const container = reactive<{
    poroductManagementStyle: heightWidthType;
    formStyle: heightWidthType;
  }>({
    poroductManagementStyle: { height: ref(0), width: ref(0) },
    formStyle: { height: ref(0), width: ref(0) },
  });

  const computedStyle = async () => {
    const poroductManagementStyle = await useGetElementHeight(
      document.getElementById('poroduct-management') as HTMLElement,
      true,
    );
    const formStyle = await useGetElementHeight(
      document.getElementById('poroduct-management-form') as HTMLElement,
    );
    container.poroductManagementStyle = poroductManagementStyle;
    container.formStyle = formStyle;
  };

  watch([getShowMenu, getShowHeader], () => {
    nextTick(() => {
      computedStyle();
    });
  });
  const getHeight = computed(() => {
    return container.poroductManagementStyle.height - (container.formStyle.height + 50) + 'px';
  });

  // 获取卫星可选列表
  const satelliteOptions = ref<OptionsType[]>([]);
  async function getSatelliteOptions() {
    const { success, info } = await getSatelliteListApi();
    if (success && info && info.length) {
      satelliteOptions.value = info.map((e) => {
        return { label: e.cnName, value: e.id };
      });
    }
  }

  // 获取产品类型可选列表
  const productOptions = ref<OptionsType[]>([]);
  async function getproductOptions() {
    const { info } = await getFileTypeListApi();
    productOptions.value = info;
  }

  // 获取产品类型可选列表
  onBeforeMount(() => {
    getSatelliteOptions();
    getproductOptions();
  });
  onMounted(async () => {
    await computedStyle();
  });
</script>

<style lang="less" scoped>
  .select {
    height: 100%;
  }
</style>
