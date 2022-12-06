import moment from 'moment';
import { VxeTablePropTypes } from 'vxe-table';
import { FormSchema } from '/@/components/Form';
import { plusDay } from '/@/utils/dateUtil';
import { useDataTransmission } from '/@/store/modules/dataTransmissionData';
import { getListApi } from '/@/api/dataAdmin/dataTransmissionData';

export const useSchemas = (changeFrom: () => void): FormSchema[] => {
  const schemas: FormSchema[] = [
    {
      field: 'satelliteId',
      component: 'Select',
      label: '卫星选择：',
      labelWidth: 80,
      colProps: {
        span: 4,
      },
      defaultValue: [],
      componentProps: {
        placeholder: '请选择卫星',
        maxTagTextLength: 4,
        allowClear: false,
        options: [],
        onChange: () => {
          changeFrom();
        },
      },
    },
    {
      field: 'type',
      component: 'Select',
      label: '数据类型：',
      labelWidth: 80,
      colProps: {
        span: 5,
        style: {
          marginLeft: '6px',
        },
      },
      defaultValue: [],
      componentProps: {
        placeholder: '请选择数据类型',
        maxTagTextLength: 4,
        options: [],
        onChange: () => {
          changeFrom();
        },
      },
    },
    {
      field: 'times',
      component: 'RangePicker',
      label: '入库时间：',
      labelWidth: 80,
      defaultValue: [moment(plusDay(moment(), -30 * 1)), moment()],
      colProps: {
        span: 6,
        style: {
          marginLeft: '6px',
        },
      },
      slot: 'picker',
    },
    {
      field: 'handleStatusList',
      component: 'Select',
      label: '处理状态：',
      labelWidth: 80,
      defaultValue: [],
      colProps: {
        span: 4,
        style: {
          marginLeft: '6px',
        },
      },
      componentProps: {
        placeholder: '请选择状态',
        maxTagTextLength: 4,
        options: [],
        mode: 'multiple',
        maxTagCount: 1,
        onChange: () => {
          changeFrom();
        },
      },
    },
  ];

  return schemas;
};

export const useTableOptions = () => {
  return {
    // treeConfig: {
    //   lazy: true,
    //   transform: true,
    //   parentField: 'parentId',
    //   rowField: 'id',
    //   // hasChild: 'hasChild',
    //   // loadMethod({ row }) {
    //   //   // 异步加载子节点
    //   //   // return new Promise((resolve) => {
    //   //   //   const store = useDataTransmission();
    //   //   //   getListApi({ satelliteId: store.satelliteId, parentId: row.id }).then(res => {
    //   //   //     const data =res.info.records.map(item => ({...item, hasChild: Boolean(item.id) }))
    //   //   //     if (!res.info.records.length) {
    //   //   //       row.hasChild = false;
    //   //   //       resolve([]);
    //   //   //     }
    //   //   //     resolve(data);
    //   //   //   })

    //   //   // });
    //   // },
    // } as VxeTablePropTypes.TreeConfig,
    tableMenu: {
      body: {
        options: [
          [
            { code: 'clearLoaded', name: '清除加载状态', disabled: false },
            { code: 'reloadNodes', name: '重新加载子节点', disabled: false },
            { code: 'expand', name: '展开节点', disabled: false },
            { code: 'contract', name: '收起节点', disabled: false },
          ],
        ],
      },
    },
    tableData: [] as any[],
  };
};

export const useDealWithHistoryTableOptions = () => {
  return {
    stripe: true,
    showOverflow: true,
    loading: false,
    // height: '100%',
    columnConfig: {
      resizable: true,
    },
    editConfig: {
      trigger: 'click',
      mode: 'cell',
    },
    columns: [
      { type: 'seq', width: 50, title: '序号', align: 'center' },
      {
        field: 'type',
        title: '处理类型',
        width: 150,
        showHeaderOverflow: true,
        align: 'center',
      },
      {
        field: '',
        title: '处置配置',
        width: 150,
        showHeaderOverflow: true,
        align: 'center',
        slots: { default: 'configure' },
      },
      {
        field: '',
        title: '处置状态',
        showHeaderOverflow: true,
        align: 'center',
        slots: { default: 'status' },
      },
      {
        field: '',
        title: '处置人',
        width: 150,
        showHeaderOverflow: true,
        align: 'center',
        slots: { default: 'disposer' },
      },
    ],
  };
};

interface OptionsType {
  label: string;
  value: string;
}
export const useStatusOptions = (): OptionsType[] => {
  return [
    {
      label: '处理中',
      value: '1',
    },
    {
      label: '处理成功',
      value: '2',
    },
    {
      label: '处理失败',
      value: '3',
    },
  ];
};

// 获取类名
export const getClass = (status: number): string => {
  if (!status) return '';
  const className = {
    1: 'processing',
    2: 'success',
    3: 'error',
  };
  return className[`${status}`];
};
