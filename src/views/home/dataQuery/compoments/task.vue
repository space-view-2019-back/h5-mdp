<template>
  <div class="grid grid-cols-1 xl:grid-cols-3 lg:grid-cols-2 sm:grid-cols-1">
    <Card size="small" :loading="loading" :title="data.title" style="width: 98%" :canExpan="false">
      <!-- <template #extra>
        <Tag :color="data.color">{{ data.action }}</Tag>
      </template> -->

      <TaskPic />
    </Card>

    <Card size="small" :loading="loading" :title="data.title" style="width: 98%" :canExpan="false">
      <template #extra>
        <Tag :color="data.color">{{ data.action }}</Tag>
      </template>

      <DataPic />
    </Card>

    <Card size="small" :loading="loading" :title="data.title" style="width: 98%" :canExpan="false">
      <template #extra>
        <Tag :color="data.color">{{ data.action }}</Tag>
      </template>

      <Analysis />
    </Card>


  </div>
</template>

<script lang="ts" setup>
  import { ref } from 'vue';
  import { Tag, Card } from 'ant-design-vue';
  import TaskPic from './taskPic.vue';
  import DataPic from './dataPic.vue';
  import Analysis from './analysis.vue'


  const loading = ref(false);
  const data = ref({
    title: '当日数传圈次',
    icon: 'transaction|svg',
    color: 'purple',
    action: '总',
  });
</script>

<style scoped lang="less">
  ::v-deep(.ant-card-body) {
    height: 100%;
  }

  ::v-deep(.items-baseline) {
    height: 100%;
  }

  ::v-deep(.row) {
    margin-top: 10%;
    width: 100%;
    text-align: center;

    h2 {
      margin-top: 30px;
      font-size: 20px;
    }
  }
</style>
