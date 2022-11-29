<template>
  <div id="approval-dialog">
    <BasicModal
      width="50%"
      :minHeight="100"
      title="权限审批详情"
      :helpMessage="['提示1', '提示2']"
      :getContainer="() => getElement()"
      v-bind="$attrs"
      :showOkBtn="false"
      :showCancelBtn="false"
    >
      <vxe-table align="center" :data="tableData1" :row-config="{ height: 10 }">
        <vxe-column type="seq" title="序号" width="60"></vxe-column>
        <vxe-column field="username" title="用户" width="120"></vxe-column>
        <vxe-column title="类型" width="120">
          <template #default="{ row }">
            <span>{{ getApplyType(row.applyType) }}</span>
          </template>
        </vxe-column>
        <vxe-column field="applyTime" title="申请时间" width="160"></vxe-column>
        <vxe-column field="applyDesc" title="申请说明" min-width="160"></vxe-column>
        <vxe-column title="状态" width="80">
          <template #default="{ row }">
            <Tag :type="getHandleType(row.handleStatus)"
              >{{ getHandleStatus(row.handleStatus) }}
            </Tag>
          </template>
        </vxe-column>
        <vxe-column title="操作" min-width="80">
          <template #default="{ row }">
            <!-- <a-button type="text" @click="handleApply(row)"
              >{{ row.handleStatus === 0 ? '审批' : '查看' }}
            </a-button> -->
            <a-button type="link"> Test </a-button>
          </template>
        </vxe-column>
      </vxe-table>
    </BasicModal>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue';
  import { Tag } from 'ant-design-vue';
  import { getApplyType, getHandleType, getHandleStatus } from './config/index';

  const getElement = () => {
    return document.getElementById('approval-dialog');
  };

  const tableData1 = ref([
    { id: 10001, name: 'Test1', role: 'Develop', sex: 'Man', age: 28, address: 'test abc' },
    { id: 10002, name: 'Test2', role: 'Test', sex: 'Women', age: 22, address: 'Guangzhou' },
    { id: 10003, name: 'Test3', role: 'PM', sex: 'Man', age: 32, address: 'Shanghai' },
    { id: 10004, name: 'Test4', role: 'Designer', sex: 'Women', age: 24, address: 'Shanghai' },
  ]);
</script>

<style></style>
