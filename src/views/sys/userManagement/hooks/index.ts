import { FormSchema, useForm, UseFormReturnType } from '/@/components/Form/index';

export const useSearchBar = (changeFrom): UseFormReturnType => {
  const schemas: FormSchema[] = [
    {
      field: 'field1',
      component: 'InputSearch',
      label: '昵称：',
      labelWidth: 70,
      colProps: {
        span: 4,
      },
      componentProps: {
        placeholder: '昵称查询',
        onChange: () => {
          changeFrom();
        },
      },
    },
    {
      field: 'field2',
      component: 'Select',
      label: '状态：',
      labelWidth: 70,
      colProps: {
        span: 4,
      },
      componentProps: {
        placeholder: '选择用户状态',
        options: [
          {
            value: '',
            label: '所有用户',
          },
          {
            value: '1',
            label: '正常',
          },
          {
            value: '0',
            label: '禁用',
          },
          {
            value: '2',
            label: '审核中',
          },
          {
            value: '3',
            label: '风险',
          },
        ],
        onChange: () => {
          changeFrom();
        },
      },
    },
    {
      field: 'field3',
      component: 'Cascader',
      label: '角色：',
      labelWidth: 70,
      colProps: {
        span: 5,
      },
      slot: 'field3',
    },
  ];

  return useForm({
    schemas,
  });
};
