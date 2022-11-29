<template>
  <div class="product-management">
    <Select class="product-management-select" :class="{ 'is-select-close': isMapExpand }" />
    <div class="product-management-map" :class="{ 'is-map-open': isMapExpand }">
      <Map />
      <Tooltip v-if="!isMapExpand">
        <template #title>展开地图</template>
        <double-left-outlined class="product-management-map-icon" @click="toggleMapExpand" />
      </Tooltip>
      <Tooltip v-else>
        <template #title>还原地图</template>
        <double-right-outlined class="product-management-map-icon" @click="toggleMapExpand" />
      </Tooltip>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, computed, nextTick } from 'vue';
  import Select from './components/Select.vue';
  import Map from './components/Map.vue';
  import { Tooltip } from 'ant-design-vue';
  import { DoubleLeftOutlined, DoubleRightOutlined } from '@ant-design/icons-vue';
  import { useDataStore } from '/@/store/modules/productManagement';

  const dataStore = useDataStore();
  const map = computed(() => dataStore.map);
  const isMapExpand = ref<boolean>(false);
  /* 地图展开和还原 */
  const toggleMapExpand = () => {
    isMapExpand.value = !isMapExpand.value;
    setTimeout(() => {
      nextTick(() => {
        map.value?.invalidateSize();
      });
    }, 320);
  };
</script>

<style lang="less" scoped>
  .product-management {
    width: 100%;
    height: 100%;
    display: flex;
    overflow-x: auto;
    &-select {
      flex: 6;
      min-width: 700px;
      // height: 100%;
      transition: flex 0.3s;
    }
    .is-select-close {
      flex: 1;
      min-width: 320px;
      transition: flex 0.3s;
    }
    &-map {
      flex: 4;
      // height: 100%;
      min-width: 400px;
      background-color: #fff;
      margin-left: 10px;
      position: relative;
      .product-management-map-icon {
        position: absolute;
        top: 46%;
        left: -10px;
        z-index: 9;
        width: 10px;
        height: 45px;
        line-height: 45px;
        width: 10px;
        font-size: 11px;
        background-color: #63738b;
        color: #fff;
        border-top-left-radius: 6px;
        border-bottom-left-radius: 6px;
        cursor: pointer;
      }
    }
  }
</style>
