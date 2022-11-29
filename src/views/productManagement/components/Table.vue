<template>
  <div class="auxiliary-table">
    <!-- <Table /> -->

    <vxe-grid ref="xGrid" class="my-grid88" v-bind="gridOptions">
      <template #type="{ row }">
        <div>
          <Tag color="processing"> {{ getFileType(row.type) }} </Tag>
        </div>
      </template>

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

      <template #fileSize="{ row }">
        <div>
          <div>{{ row.fileSize ? getSize(row.fileSize) : 0 }}</div>
        </div>
      </template>

      <template #operation="{ row }">
        <a-button type="link" @click="showDetailEvent(row)" v-if="row.type === 5">详情</a-button>
        <a-button type="link" @click="downloadFile(row)">下载</a-button>
      </template>
    </vxe-grid>

    <div class="pagination">
      <Pagination size="small" :total="total" show-quick-jumper @change="pageChange" />
    </div>

    <FolderInfoModal
      @register="register"
      :showCancelBtn="false"
      :showOkBtn="false"
      :getFileType="getFileType"
      :fileDetail="fileDetail"
      :fileInfo="fileInfo"
      width="60%"
      :minHeight="600"
    />
  </div>
</template>

<script setup lang="ts">
  import { reactive, ref, nextTick, onMounted, onUnmounted, defineProps } from 'vue';
  import { VxeGridProps, VxeGridInstance } from 'vxe-table';
  import { Pagination, Tag } from 'ant-design-vue';
  import { useModal } from '/@/components/Modal';
  import FolderInfoModal from './FolderInfoModal.vue';
  import { downloadUrl, showDetailApi } from '/@/api/dataAdmin/auxiliaryData';
  import EventBus from '/@/utils/eventbus';
  import { getSize, download } from '/@/utils/index';
  import { useTableOptions } from '../hooks/index';

  const props = defineProps(['srcSelect', 'typeSelect']);

  const xGrid = ref<VxeGridInstance>();
  const [register, { openModal }] = useModal();

  const gridOptions = reactive(useTableOptions() as VxeGridProps);

  const fileDetail = ref([]);
  const fileInfo = ref({});
  const showDetailEvent = async (row: any) => {
    const query = encodeURIComponent('dataId') + '=' + encodeURIComponent(row.id);
    const res = await showDetailApi(query);
    fileDetail.value = res.info;
    fileInfo.value = row;
    openModal(true);
  };

  // a.href = ; //file.url
  const downloadFile = (row) => {
    const url = `${downloadUrl}?idList=${row.id}`;
    const fileName = `${row.id}.txt`;
    console.log(url);

    download(url, fileName);
  };

  const total = ref(0);
  // 列表监听
  onMounted(() => {
    EventBus.$on('changeList', (list) => {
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
    let item = props.typeSelect.find((item) => item.value === String(type));
    if (item === -1) {
      item = props.srcSelect.find((item) => item.value === String(type));
    }
    return typeof item === 'object' ? item.label : '';
  };
</script>

<style lang="less" scoped>
  .auxiliary-table {
    background-color: #fff;
    height: 100%;
    .vxe-grid {
      height: calc(100% - 25px);
    }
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
