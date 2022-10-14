<template>
  <div class="select-form">
    <div class="satellite-select">
      <span>卫星选择:</span>
      <a-select ref="select" v-model:value="value" :options="[]"></a-select>
    </div>
    <div class="satellite-select">
      <span>产能类型:</span>
      <a-select ref="select" v-model:value="value" :options="[]"></a-select>
    </div>
    <div class="satellite-select">
      <span>入库时间:</span>
      <a-select ref="select" v-model:value="value" :options="[]"></a-select>
    </div>
    <div class="satellite-select">
      <span>数据时间:</span>
      <a-select ref="select" v-model:value="value" :options="[]"></a-select>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue';
  import { Select as ASelect } from 'ant-design-vue';

  const value = ref('');
</script>

<style lang="less" scoped>
  .select-form {
    width: 100%;
    padding: 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: #fff;
    .satellite-select {
      flex: 1;
      display: flex;
      align-items: center;
      flex-wrap: nowrap;
      span {
        min-width: 64px;
      }
      .ant-select {
        width: 100%;
        margin: 0 4px 0 0px;
      }
    }
  }
</style>
