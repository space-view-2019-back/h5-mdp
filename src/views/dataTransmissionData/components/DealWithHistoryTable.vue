<template>
  <div class="auxiliary-table">
    <!-- <Table /> -->

    <vxe-grid ref="xGrid" class="my-grid88" v-bind="gridOptions"   :row-config="{height: 100}"  max-height="300">

      <template #fileName="{ row }">
        <div class="flex items-center">
          <img
            style="width: 12px; height: 15px"
            v-if="row.type !== 5"
            src="src/assets/images/file.png"
            alt=""
          />
          <img
            style="width: 15px; height: 15px"
            v-else
            src="src/assets/images/fileFolder.png"
            alt=""
          />
          <div class="flex-1 ml-2">{{ row.fileName }}</div>
        </div>
      </template>

      <template #status="{ row }">
        <div>
          <DealWithStatus :data="row.taskLogList[0]" />
        </div>
      </template>

      <template #operation="{ row }">
        <!-- <a-button type="link" @click="showDetailEvent(row)" v-if="row.type === 5">详情</a-button> -->
        <a-button type="link" @click="showDetailEvent(row)" >详情</a-button>
        <a-button type="link" @click="downloadFile(row)">下载</a-button>
      </template>
    </vxe-grid>

  </div>
</template>

<script setup lang="ts">
  import { reactive, ref, nextTick, onMounted, onUnmounted, defineProps, watch } from 'vue';
  import { VxeGridProps, VxeGridInstance } from 'vxe-table';
  import { useModal } from '/@/components/Modal';
  import DealWithStatus from './DealWithStatus.vue'
  import { downloadUrl } from '/@/api/dataAdmin/auxiliaryData';
  import EventBus from '../../../utils/eventBus';
  import { download } from '/@/utils/index';
  import { useDealWithHistoryTableOptions } from '../hooks/index';

  const props = defineProps({
    data: {
      type: Array,
      default: () => []
    }
  });

  const xGrid = ref<VxeGridInstance>();
  const [register, { openModal }] = useModal();

  const gridOptions = reactive(useDealWithHistoryTableOptions() as VxeGridProps);

  const showDetailEvent = async (row: any) => {
    openModal(true);
  };

  // a.href = ; //file.url
  const downloadFile = (row) => {
    const url = `${downloadUrl}?idList=${row.id}`;
    const fileName = `${row.id}.txt`;
    download(url, fileName);
  };

  watch([() => props.data],() => {
    setList();
  })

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

  }
</style>
