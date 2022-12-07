<template>
  <div class="auxiliary-table">
    <!-- <Table /> -->

    <vxe-grid
      ref="xGrid"
      class="my-grid88"
      v-bind="gridOptions"
      :row-config="{ height: 100 }"
      max-height="300"
    >
      <template #status="{ row }">
        <div>
          <DealWithStatus :data="row.taskLogList" @showInfo="showDealWithStatusInfo" :type="row.type" />
        </div>
      </template>

      <template #configure="{ row }">
        <div> <Tag color="blue" class="tag" @click="showSettingInfo">查看配置</Tag> </div>
      </template>
    </vxe-grid>

    <!-- 查看配置 -->
    <Setting @register="SettingRegister" :showOkBtn="false"  cancelText="关闭" />
    <!-- 查看详情 -->
    <HandleRecordDetailModal
      @register="HandleRecordDetail"
      :data="infoData"
      width="60%"
      :minHeight="300"
      :type="infoType"
      @ok="openHandleRecordDetail(false)"
    />
  </div>
</template>

<script setup lang="ts">
  import { reactive, ref, nextTick, onUnmounted, defineProps, watch } from 'vue';
  import { Tag } from 'ant-design-vue';
  import { VxeGridProps, VxeGridInstance } from 'vxe-table';
  import { useModal } from '/@/components/Modal';
  import DealWithStatus from './DealWithStatus.vue';
  import { getHandleRecordDetail } from '/@/api/dataAdmin/dataTransmissionData';
  import EventBus from '/@/utils/eventBus';
  import { useDealWithHistoryTableOptions } from '../hooks/index';
  import Setting from './Setting.vue';
  import HandleRecordDetailModal from './HandleRecordDetailModal.vue';

  const props = defineProps({
    data: {
      type: Array,
      default: () => [],
    },
  });

  const xGrid = ref<VxeGridInstance>();

  const [SettingRegister, { openModal: openSettingRegister }] = useModal();
  const [HandleRecordDetail, { openModal: openHandleRecordDetail }] = useModal();

  const gridOptions = reactive(useDealWithHistoryTableOptions() as VxeGridProps);

  const infoData = ref();
  const infoType = ref('')
  const showDealWithStatusInfo = async (id: string, type: string) => {

    const { info, success } = await getHandleRecordDetail(id);
    if (success) {
      infoData.value = info;
      infoType.value = type
      openHandleRecordDetail();
    }
  };

  // 查看详情
  const showSettingInfo = () => {
    openSettingRegister();
  };

  watch([() => props.data], () => {
    setList();
  });

  onUnmounted(() => {
    EventBus.$off('changeList');
  });

  const setList = () => {
    nextTick(() => {
      gridOptions.loading = true;
      // 使用函数式加载
      const $grid = xGrid.value;
      if ($grid) {
        $grid.loadData(props.data);
      }
      gridOptions.loading = false;
    });
  };
</script>

<style lang="less" scoped>
  .auxiliary-table {
    background-color: #fff;
    height: 100%;
    .vxe-grid {
      height: calc(100% - 25px);
    }

    ::v-deep(.vxe-cell) {
      padding: 0;
    }

    .tag {
      cursor: pointer;
      user-select: none;
    }
  }
</style>
