<template>
  <vxe-grid v-bind="gridOptions" class="grid-product">
    <template #speed="{ row }">
      <Tag color="processing">{{ getSize(row.speed) }}/S</Tag>
    </template>
    <template #progress="{ row }">
      <Progress
        v-if="row.status === 4"
        class="progress-abnormal"
        :percent="row.progress"
        :strokeColor="getStrokeColor(row)"
        :status="getStatus(row)"
      />
      <Progress
        v-else
        :percent="row.progress"
        :strokeColor="getStrokeColor(row)"
        :status="getStatus(row)"
      />
    </template>
    <template #status="{ row }">
      <span>{{ getStatusDesc(row) }}</span>
    </template>
    <template #operation="{ row }">
      <loading-outlined v-if="row.reSendLoading" />
      <redo-outlined v-else @click="reSend(row)" />
    </template>
  </vxe-grid>
</template>

<script lang="ts" setup>
  import { reactive } from 'vue';
  import { Tag, Progress } from 'ant-design-vue';
  import { VxeGridProps } from 'vxe-table';
  import { LoadingOutlined, RedoOutlined } from '@ant-design/icons-vue';
  import { useProductTableOptions } from '../hooks/index';
  import { sleep } from '@antfu/utils';
  import { getSize } from '/@/utils/index';

  const gridOptions = reactive(useProductTableOptions() as VxeGridProps);

  // 重新发送
  const reSend = async (row) => {
    row.reSendLoading = true;
    await sleep(1000);
    row.reSendLoading = false;
    console.log(row);
  };
  // 获取状态描述颜色
  const getStatusDesc = (row) => {
    switch (row.status) {
      case 0:
        return '未推送';
      case 1:
        return '推送中';
      case 2:
        return '推送成功';
      case 3:
        return '推送失败';
      case 4:
        return '推送异常';
      default:
        return '-';
    }
  };
  const getStrokeColor = (row) => {
    switch (row.status) {
      case 0:
        return '#178cf7';
      case 1:
        return '#178cf7';
      case 2:
        return '#00baad';
      case 3:
        return '#f56c6c';
      case 4:
        return '#ff8d1a';
      default:
        return '-';
    }
  };
  const getStatus = (row) => {
    switch (row.status) {
      case 0:
        return 'normal';
      case 1:
        return 'active';
      case 2:
        return 'success';
      case 3:
        return 'exception';
      case 4:
        return 'exception';
      default:
        return 'normal';
    }
  };
</script>

<style lang="less" scoped>
  .vxe-grid {
    padding: 0 18px;
    :deep(.progress-abnormal) {
      .ant-progress-text {
        color: #ff8d1a;
      }
    }
  }
  .anticon-loading,
  .anticon-redo {
    color: #1890ff;
    font-size: 18px;
  }
</style>
