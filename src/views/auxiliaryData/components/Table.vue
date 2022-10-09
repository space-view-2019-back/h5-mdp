<template>
  <div class="auxiliary-table">
    <!-- <Table /> -->

    <vxe-grid ref="xGrid" class="my-grid88" v-bind="gridOptions">
      <template #source="{ row }">
        <div>
          {{ row.source }}
        </div>
      </template>

      <template #type="{ row }">
        <div>
          {{ getFileType(row.type) }}
        </div>
      </template>

      <template #fileName="{ row }">
        <div class="flex items-center">
          <img style="width: 12px; height: 15px" src="src/assets/images/file.png" alt="" />
          <div class="flex-1 ml-2">{{ row.fileName }}</div>
        </div>
      </template>

      <template #fileSize="{ row }">
        <div>
          <div>{{ getSize(row.fileSize) }}</div>
        </div>
      </template>

      <template #operation="{ row }">
        <a-button type="link" @click="showDetailEvent(row)">详情</a-button>
        <a-button type="link" @click="download(row)">下载</a-button>
      </template>
    </vxe-grid>

    <div class="pagination">
      <Pagination size="small" :total="total" show-quick-jumper @change="pageChange" />
    </div>

    <FolderInfoModal
      @register="register"
      :showCancelBtn="false"
      :showOkBtn="false"
      :fileDetail="fileDetail"
      width="60%"
      :minHeight="600"
    />
  </div>
</template>

<script setup lang="ts">
  import { reactive, ref, nextTick, onMounted, onUnmounted, defineProps } from 'vue';
  import { VxeGridProps, VxeGridInstance } from 'vxe-table';
  import { Pagination } from 'ant-design-vue';
  import { useModal } from '/@/components/Modal';
  import FolderInfoModal from './FolderInfoModal.vue';
  import { downloadUrl, showDetailApi } from '/@/api/dataAdmin/auxiliaryData';
  import EventBus from '/@/utils/eventbus';
  import { getSize } from '/@/utils/index';
  import { useTableOptions } from '../hooks/index';

  const props = defineProps(['srcSelect', 'typeSelect']);

  const xGrid = ref<VxeGridInstance>();
  const [register, { openModal }] = useModal();

  const gridOptions = reactive(useTableOptions() as VxeGridProps);

  const fileDetail = ref([])
  const showDetailEvent = async (row: any) => {
    const query = encodeURIComponent('dataId') + '=' + encodeURIComponent(row.id)
    const res = await showDetailApi(query);
    fileDetail.value = res.info;
    openModal(true);
  };

  const download = (row) => {
    const a = document.createElement('a');
    a.href = `${downloadUrl}?idList=${row.id}`; //file.url
    a.style.display = 'none';
    a.click();
    nextTick(() => a.remove());
  };

  const total = ref(0);
  // 列表监听
  onMounted(() => {
    EventBus.$on('changeList', (list) => {
      console.log(list, 'changeList');
      total.value = list.total;
      setList(list.records);
    });
  });
  onUnmounted(() => {
    EventBus.$off('changeList');
  });

  // 分页改动
  const pageChange = (current, size) => {
    EventBus.$emit('pageChange', { current, size });
  };

  const setList = (data) => {
    nextTick(() => {
      gridOptions.loading = true;
      // 使用函数式加载
      const $grid = xGrid.value;
      if ($grid) {
        $grid.loadData(data);
      }
      gridOptions.loading = false;
    });
  };

  const getFileType = (type) => {
    return props.typeSelect.find((item) => item.value === String(type)).label;
  };
</script>

<style lang="less" scoped>
  .auxiliary-table {
    margin-top: 20px;
    height: 89%;
    .pagination {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 40px;
      user-select: none;
      background-color: #fff;
      ::v-deep(.ant-pagination-next) {
        line-height: 22px;
      }
    }
  }
</style>
