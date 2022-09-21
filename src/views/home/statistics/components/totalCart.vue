<template>
  <Card
    size="small"
    :loading="loading"
    :title="data.title"
    class="md:w-1/4 w-full !md:mt-0 !mt-4"
    :canExpan="false"
  >
    <template #extra>
      <Tag :color="data.color">{{ data.action }}</Tag>
    </template>

    <div class="flex items-baseline">
      <div class="mb-5 row">
        <CountTo prefix="" :startVal="1" :endVal="data.value" class="text-3xl" /> TB
        <h2>累计接收</h2>
      </div>

      <div class="row">
        <CountTo prefix="$" :startVal="1" :endVal="data.total" class="text-3xl" /> 条
        <h2 class="mr-4">总接收</h2>
      </div>
    </div>
  </Card>
</template>

<script lang="ts" setup>
  import { ref } from 'vue';
  import { CountTo } from '/@/components/CountTo/index';
  import { Tag, Card } from 'ant-design-vue';
  const loading = ref(false);
  const data = ref({
    title: '统计',
    icon: 'transaction|svg',
    value: 5000,
    total: 50000,
    color: 'purple',
    action: '总',
  });
</script>

<style scoped lang="less">
  ::v-deep {
    .ant-card-body {
      height: 100%;
    }
    .items-baseline {
      height: 100%;
    }
    .row {
      margin-top: 10%;
      width: 100%;
      text-align: center;

      h2 {
        margin-top: 30px;
        font-size: 20px;
      }
    }
  }
</style>
