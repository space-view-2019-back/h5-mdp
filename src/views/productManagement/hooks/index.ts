import { ref } from 'vue';
export { useMarkerCanvas } from './useMarkerCanvas';

export const useTableOptions = () => {
  return {
    stripe: true,
    showOverflow: true,
    loading: false,
    columnConfig: {
      resizable: true,
    },
    editConfig: {
      trigger: 'click',
      mode: 'cell',
    },
    columns: [
      { type: 'checkbox', width: 50, fixed: 'left' },
      { type: 'seq', width: 60, fixed: 'left', title: '序号', align: 'center' },
      {
        field: 'productType',
        title: '产品类型',
        minWidth: 100,
        fixed: 'left',
        showHeaderOverflow: true,
        align: 'center',
        slots: { default: 'type' },
      },
      {
        field: 'name',
        title: '产品名称',
        minWidth: 200,
        fixed: 'left',
        showHeaderOverflow: true,
        align: 'center',
      },
      {
        field: '',
        title: '产品大小',
        minWidth: 100,
        showHeaderOverflow: true,
        align: 'center',
        slots: { default: 'size' },
      },
      {
        field: 'dataStartTime',
        title: '起点时间',
        width: 150,
        showHeaderOverflow: true,
        align: 'center',
      },
      {
        field: 'dataEndTime',
        title: '终点时间',
        width: 150,
        showHeaderOverflow: true,
        align: 'center',
      },
      {
        field: 'periodNum',
        title: '任务圈号',
        width: 100,
        showHeaderOverflow: true,
        align: 'center',
      },
      {
        field: '',
        title: '操作',
        minWidth: 150,
        showHeaderOverflow: true,
        align: 'center',
        fixed: 'right',
        slots: { default: 'operation' },
      },
    ],
  };
};

export const useProductTableOptions = () => {
  return {
    // height: 300,
    align: 'center',
    columnConfig: {
      resizable: true,
    },
    rowConfig: {
      height: 60,
    },
    showOverflow: true,
    columns: [
      { type: 'seq', title: '序号', width: 50 },
      { field: 'name', title: '推送用户' },
      { field: '', title: '推送速度', slots: { default: 'speed' } },
      { field: '', title: '推送进度', minWidth: 150, slots: { default: 'progress' } },
      { field: '', title: '推送状态', slots: { default: 'status' } },
      { field: 'times', title: '推送次数' },
      {
        field: '',
        title: '重新推送',
        minWidth: 100,
        showHeaderOverflow: true,
        align: 'center',
        fixed: 'right',
        slots: { default: 'operation' },
      },
    ],
    data: Array.from({ length: 13 }).map((_, index) => {
      return {
        id: 10001 + index,
        name: 'Test1',
        speed: (index + 12) * 1024,
        progress: index % 5 === 2 ? 100 : Math.floor(100 * Math.random()),
        status: index % 5,
        times: index * 3 + 15 + '次',
      };
    }),
  };
};

export const useOptions = () => {
  const storageTypeOptions = ref<OptionsType[]>([
    {
      value: 1,
      label: '本地',
    },
    {
      value: 2,
      label: 'FTP',
    },
    {
      value: 3,
      label: 'OBS',
    },
  ]);
  const statusOptions = ref<OptionsType[]>([
    {
      value: 1,
      label: '处理中',
    },
    {
      value: 2,
      label: '成功',
    },
    {
      value: 3,
      label: '失败',
    },
    {
      value: 4,
      label: '移除',
    },
  ]);
  return { storageTypeOptions, statusOptions };
};
