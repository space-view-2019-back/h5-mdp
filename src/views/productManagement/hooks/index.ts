import moment from 'moment';
import { FormSchema } from '/@/components/Form';
import { plusDay } from '/@/utils/dateUtil';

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
        span: 4,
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
        field: 'srcType',
        title: '数据来源',
        showHeaderOverflow: true,
        align: 'center',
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
      { field: 'startTime', title: '起点时间', showHeaderOverflow: true, align: 'center' },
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
