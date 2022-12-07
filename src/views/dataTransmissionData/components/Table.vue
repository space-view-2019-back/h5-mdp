<template>
  <div class="auxiliary-table">
    <vxe-table
      ref="xTree1"
      style="height: 95%"
      max-height="95%"
      stripe
      align="center"
      show-overflow
      :row-config="{ keyField: 'id' }"
      :column-config="{ resizable: true }"
      :tree-config="{ transform: true, rowField: 'id', parentField: 'parentId' }"
      :menu-config="gridOptions.tableMenu"
      :data="gridOptions.tableData"
      @menu-click="contextMenuClickEvent"
    >
      <vxe-column type="seq" width="150" title="序号" tree-node> </vxe-column>
      <vxe-column field="type" title="数据类型" #default="{ row }">
        <Tag color="processing" v-if="row.status"> {{ row.type }} </Tag>
      </vxe-column>
      <vxe-column field="name" title="数据名称" #default="{ row }">
        <div v-if="row.status"> {{ row.name }}</div>
        <div class="noData" v-else>暂无数据</div>
      </vxe-column>
      <vxe-column field="size" title="数据大小" width="100" #default="{ row }">
        <div>
          {{ getSize(row.size) }}
        </div>
      </vxe-column>
      <vxe-column field="status" title="处理状态" #default="{ row }">
        <HandleStatus
          :className="getClass(row.status)"
          :text="getStatus(row.status)"
          :status="row.status"
        />
      </vxe-column>
      <vxe-column field="periodNum" title="圈号"></vxe-column>
      <vxe-column field="insertTime" title="数据入库时间"></vxe-column>
      <vxe-column field="updateTime" title="处理更新时间"></vxe-column>
      <vxe-column field="status2" title="数据操作" #default="{ row }">
        <div v-if="row.status">
          <Button type="link" @click="openHandleModal"> 处理</Button>
          <Button type="link" @click="showDetailModel(row)"> 详情 </Button>
          <Button type="link" @click="downloadFile(row)"> 下载 </Button>
        </div>
      </vxe-column>
    </vxe-table>

    <div class="pagination">
      <Pagination size="small" :total="total" show-quick-jumper @change="pageChange" />
    </div>

    <FolderInfoModal
      width="70%"
      :showCancelBtn="false"
      :showOkBtn="false"
      :minHeight="600"
      :data="rowData"
      :getFileType="getFileType"
      :getStatus="getStatus"
      @register="register"
    />

    <!-- 数据处理弹窗 -->
    <Setting width="30%" @register="HandleModalRegister"  @ok="handleModalOpen(false)" />
  </div>
</template>

<script setup lang="ts">
  import { reactive, ref, onMounted, onUnmounted, defineProps } from 'vue';
  import { Pagination, Tag, Button } from 'ant-design-vue';
  import { VxeTableInstance, VxeTableEvents } from 'vxe-table';
  import { useModal } from '/@/components/Modal';
  import FolderInfoModal from './FolderInfoModal.vue';
  import Setting from './Setting.vue';
  import HandleStatus from './handleStatus.vue';
  import { downloadUrl } from '/@/api/dataAdmin/dataTransmissionData';
  import EventBus from '../../../utils/eventBus';
  import { getSize, download } from '/@/utils/index';
  import { useTableOptions, getClass } from '../hooks/index';

  const props = defineProps(['handleStatusOptions', 'typeSelect']);
  const [register, { openModal }] = useModal();
  const [HandleModalRegister, { openModal: handleModalOpen }] = useModal();
  const gridOptions = reactive(useTableOptions() as any);

  // 下载文件
  const downloadFile = (row) => {
    const url = `${downloadUrl}?dataId=${row.id}`;
    const fileName = `${row.id}.txt`;
    download(url, fileName);
  };

  // 列表监听
  const total = ref(0);
  onMounted(() => {
    EventBus.$on('changeList', (list) => {
      total.value = list.total;
      const res = getSubDataList(list.records).flat(Infinity);
      setList(res);
    });
  });

  const getSubDataList = (data: []) => {
    return data.map((item: any) => {
      if (item.subDataList) {
        return [...getSubDataList(item.subDataList), item];
      }
      return item;
    });
  };

  onUnmounted(() => {
    EventBus.$off('changeList');
  });
  // 设置列表数据
  const setList = (data) => {
    gridOptions.tableData = data.map((item) => ({ ...item, hasChild: Boolean(item.id) }));
  };

  const getFileType = (type) => {
    let item = props.handleStatusOptions.find((item) => item.value === String(type));
    return typeof item === 'object' ? item.label : '';
  };

  const xTree1 = ref<VxeTableInstance>();

  const contextMenuClickEvent: VxeTableEvents.MenuClick = ({ menu, row }) => {
    const $table: any = xTree1.value;
    switch (menu.code) {
      case 'clearLoaded':
        $table.clearTreeExpandLoaded(row);
        break;
      case 'reloadNodes':
        $table.reloadTreeExpand(row);
        break;
      case 'expand':
        $table.setTreeExpand(row, true);
        break;
      case 'contract':
        $table.setTreeExpand(row, false);
        break;
    }
  };

  // 分页改动
  const pageChange = (current, size) => {
    EventBus.$emit('pageChange', { current, size });
  };

  // 打开详情弹窗
  const rowData = ref({});
  const showDetailModel = (row) => {
    console.log(row, 999);

    rowData.value = row;
    openModal(true);
  };

  // 打开处理弹窗
  const openHandleModal = () => {
    handleModalOpen();
  };

  // 获取状态
  const getStatus = (status: number) => {
    return (props.handleStatusOptions.find((item) => item.value == status) || {}).label;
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
    ::v-deep(.vxe-table--body) {
      .row--level-1,
      .row--level-2,
      .row--level-3,
      .row--level-4,
      .row--level-5,
      .row--level-6,
      .row--level-7 {
        background-color: #fff;
        td {
          padding: 0;
          height: 20px;
        }
      }
      .processing {
        color: #1890ff;
      }
      .success {
        color: #1ac7a4;
      }
      .error {
        color: #df2323;
      }

      .noData {
        color: #ccc;
      }
    }
  }
</style>
