<template>
  <div class="product-management" id="product-management">
    <Select class="product-management-select" />
    <Map class="product-management-map" />
  </div>
</template>

<script setup lang="ts">
  import Select from './components/Select.vue';
  import Map from './components/Map.vue';
</script>

<style lang="less" scoped>
  .product-management {
    width: 100%;
    height: 100%;
    display: flex;
    overflow-x: scroll;
    &-select {
      flex: 3;
      min-width: 600px;
      height: 100%;
    }
    &-map {
      flex: 2;
      height: 100%;
      min-width: 400px;
      background-color: #fff;
      margin-left: 10px;
    }
  }
</style>
