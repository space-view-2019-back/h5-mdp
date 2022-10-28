<template>
  <div class="select-table">
    <vxe-grid
      @checkbox-change="checkboxChangeEvent"
      @checkbox-all="checkboxAllChangeEvent"
      ref="productGridRef"
      class="my-grid88"
      v-bind="gridOptions"
      height="auto"
    >
      <template #type="{ row }">
        <div>
          <Tag color="processing"> {{ row.type }} </Tag>
        </div>
      </template>

      <template #size="{ row }">
        <div>
          <div>{{ getSize(Number(row.size || 0)) }}</div>
        </div>
      </template>

      <template #operation="{ row }">
        <a-button type="link" :loading="row.loading" @click="showDetailEvent(row)">详情</a-button>
        <a-button type="link" @click="downloadFile(row)">下载</a-button>
      </template>
    </vxe-grid>
    <div class="pagination">
      <Pagination
        size="small"
        v-model:current="currentPage.current"
        v-model:pageSize="currentPage.size"
        :total="total"
        :show-total="getTotal"
        show-quick-jumper
        @change="pageChange"
      />
    </div>
    <FolderInfoModal
      @register="register"
      @update-item="updateItem"
      :dataDetail="dataDetail"
      :productDetail="productDetail"
      :satelliteOptions="props.satelliteOptions"
      width="70%"
      :minHeight="600"
    />
  </div>
</template>

<script setup lang="ts">
  import { ref, reactive, onUnmounted, onMounted } from 'vue';
  import { useTableOptions, useMarkerCanvas } from '../hooks/index';
  import { Pagination, Tag } from 'ant-design-vue';
  import { VxeGridProps, VxeGridInstance } from 'vxe-table';
  import { getSize, download } from '/@/utils/index';
  import FolderInfoModal from './FolderInfoModal.vue';
  import { useModal } from '/@/components/Modal';
  import { downloadUrl } from '/@/api/dataAdmin/auxiliaryData';
  import { getProductDataListApi, getDataTransApi } from '/@/api/dataAdmin/productData';
  import EventBus from '/@/utils/eventbus';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { getProductDataDetailModel, Record } from '/@/api/dataAdmin/model';
  import { cloneDeep } from 'lodash';

  interface pageDataType {
    current: number;
    size: number;
  }
  const props = defineProps({
    satelliteOptions: {
      type: Object as PropType<OptionsType[]>,
      default() {
        return [];
      },
    },
  });
  const { createErrorModal } = useMessage();
  const { addShip, clearShip } = useMarkerCanvas();

  const [register, { openModal }] = useModal();
  const productGridRef = ref<VxeGridInstance>();

  const gridOptions = reactive(useTableOptions() as VxeGridProps);
  // 勾选复选框
  const checkboxChangeEvent = ({ row, checked }) => {
    clearShip();
    if (!checked) return;
    const shipData: any = Array.from({ length: 50 }).map((_, index) => {
      return {
        name: '船舶' + index,
        lat: 5 + Math.random() * 10,
        lng: 116 + Math.random() * 10,
      };
    });
    addShip(shipData);
    console.log(row.id);
    console.log(checked);
  };
  // 全选事件
  const checkboxAllChangeEvent = ({ records, checked }) => {
    console.log(records);
    console.log(checked);
  };
  // 显示详情
  const dataDetail = ref<getProductDataDetailModel>();
  const productDetail = ref<Record>();
  const showDetailEvent = async (row: Record) => {
    console.log('row:', row);
    row.loading = true;
    const { success, info } = await getDataTransApi({
      dataId: row.id,
    });
    if (!success) return;
    console.log('info:', info);
    dataDetail.value = cloneDeep(info);
    productDetail.value = cloneDeep(row);
    row.loading = false;
    openModal(true);
  };

  // 下载文件
  const downloadFile = (row) => {
    const url = `${downloadUrl}?idList=${row.id}`;
    const fileName = `${row.id}.txt`;
    console.log(url);
    download(url, fileName);
  };
  const total = ref(0);

  // 分页
  let currentPage = reactive<pageDataType>({
    current: 1,
    size: 10,
  });
  const pageChange = () => {
    getTableListAction(currentForm.value);
  };
  const getTotal = () => {
    return `共${total.value}条`;
  };

  // 请求表格数据
  const currentForm = ref(null);
  const getTableListAction = async (form) => {
    const queryParams = Object.assign({}, form, currentPage);
    if (!queryParams.satelliteId) {
      createErrorModal({
        title: '错误信息',
        content: '卫星为必选字段',
      });
      return;
    }
    gridOptions.loading = true;
    const { success, info } = await getProductDataListApi(queryParams);
    if (success) {
      let tableData = info.records;
      total.value = info.total;
      productGridRef.value?.loadData(tableData);
    }

    // let tableData = Array.from({ length: 24 }).map((_, index) => ({
    //   id: index,
    //   satelliteName: '京师一号',
    //   productStorageType: 1,
    //   productStorageLocation: '02星数传文件\海反数据.dat',
    //   dataStorageLocation: '02星数传文件\海反数据.dat',
    //   productSurvivalStatus: 2,
    //   dataSurvivalStatus: '已删除',
    //   dataStorageType: 'FTP',
    //   productType: '测试',
    //   productName: '名称' + index,
    //   fileSize: 115 * 1024 * 1024,
    //   startTime: '2022-01-02 11:12:44',
    //   endTime: '2022-09-02 11:12:44',
    //   fileTime: '2022-10-25 11:12:44',
    //   taskNum: 1004,
    //   remarks: '备注1',
    // }));
    // await sleep(500);
    // total.value = tableData.length;
    // tableData = tableData.slice(
    //   (currentPage.current - 1) * currentPage.size,
    //   currentPage.current * currentPage.size,
    // );
    // productGridRef.value?.loadData(tableData);
    gridOptions.loading = false;
  };

  // 数据更新时的回调
  const updateItem = () => {
    openModal(false);
    getTableListAction(currentForm.value);
  };

  onMounted(() => {
    EventBus.$on('getTableListAction', async (form) => {
      try {
        await getTableListAction(form);
        currentForm.value = { ...form };
      } finally {
        gridOptions.loading = false;
      }
    });
  });
  onUnmounted(() => {
    EventBus.$off('getTableListAction');
  });
</script>

<style lang="less" scoped>
  .select-table {
    margin-top: 10px;
    height: 500px;
    background-color: #fff;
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
