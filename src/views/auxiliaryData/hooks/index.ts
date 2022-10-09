import moment from 'moment';
import { FormSchema } from '/@/components/Form';
import { plusDay } from '/@/utils/dateUtil';

export const useSchemas = (changeFrom): FormSchema[] => {
  const schemas: FormSchema[] = [
    {
      field: 'source',
      component: 'Select',
      label: '数据来源：',
      labelWidth: 80,
      colProps: {
        span: 4,
      },
      defaultValue: [],
      componentProps: {
        mode: 'multiple',
        maxTagCount: 1,
        placeholder: '自定义placeholder',
        maxTagTextLength: 4,
        options: [],
        onChange: () => {
          changeFrom();
        },
      },
    },

    {
      field: 'typeList',
      component: 'Select',
      label: '数据类型：',
      labelWidth: 90,
      colProps: {
        span: 5,
      },
      defaultValue: [],
      componentProps: {
        mode: 'multiple',
        options: [],
        placeholder: '自定义placeholder',
        maxTagCount: 1,
        maxTagTextLength: 5,
        onChange: () => {
          changeFrom();
        },
      },
    },

    {
      field: 'timeType',
      component: 'ApiSelect',
      label: '时间筛选：',
      labelWidth: 90,
      colProps: {
        span: 3,
      },
      defaultValue: '',
      componentProps: {
        placeholder: '选择时间类型',
        onChange: () => {
          changeFrom();
        },
        api: (): Promise<{ label: string; value: string; disabled?: boolean }[]> => {
          return new Promise((resolve) => {
            resolve([
              {
                value: '1',
                label: '起点时间',
                disabled: false,
              },
              {
                value: '2',
                label: '终点时间',
                disabled: false,
              },
              {
                value: '3',
                label: '发布时间',
                disabled: false,
              },
              {
                value: '4',
                label: '下载时间',
                disabled: false,
              },
            ]);
          });
        },
      },
    },

    {
      field: 'times',
      component: 'RangePicker',
      label: '',
      labelWidth: 80,
      defaultValue: [moment(plusDay(moment(), -30 * 1)), moment()],
      colProps: {
        span: 6,
      },
      slot: 'picker',
    },

    {
      field: '5',
      component: 'Select',
      label: '辅助数据统计：',
      labelWidth: 120,
      colProps: {
        span: 4,
      },
      slot: 'statistics',
    },
  ];

  return schemas;
};

export const useTableOptions = () => {
  return {
    border: true,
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
        field: '',
        title: '数据来源',
        showHeaderOverflow: true,
        align: 'center',
        slots: { default: 'source' },
      },
      {
        field: '',
        title: '数据类型',
        showHeaderOverflow: true,
        align: 'center',
        slots: { default: 'type' },
      },
      {
        field: '',
        title: '数据名称',
        width: 250,
        showHeaderOverflow: true,
        align: 'center',
        slots: { default: 'fileName' },
      },
      {
        field: '',
        title: '数据大小',
        showHeaderOverflow: true,
        align: 'center',
        slots: { default: 'fileSize' },
      },
      { field: 'cacheTime', title: '起点时间', showHeaderOverflow: true, align: 'center' },
      { field: 'endTime', title: '终点时间', showHeaderOverflow: true, align: 'center' },
      { field: 'fileTime', title: '发布时间', showHeaderOverflow: true, align: 'center' },
      { field: 'createTime', title: '下载时间', showHeaderOverflow: true, align: 'center' },
      {
        field: '',
        title: '数据操作',
        showHeaderOverflow: true,
        align: 'center',
        slots: { default: 'operation' },
      },
    ],
  };
};
