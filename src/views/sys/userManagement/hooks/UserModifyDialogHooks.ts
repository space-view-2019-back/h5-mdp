import { FormSchema, useForm, UseFormReturnType } from '/@/components/Form/index';

export const useFormOptions = (): UseFormReturnType => {
  const schemas: FormSchema[] = [
    {
      field: 'avatar',
      component: 'Input',
      label: '',
      slot: 'avatar',
      colProps: {
        offset: 5,
      },
    },
    {
      field: 'username',
      component: 'Input',
      label: '用户名',
      rules: [{ required: true, message: '用户名不能为空' }],
      colProps: {
        span: 18,
      },
      componentProps: {
        placeholder: '',
        onChange: (e: any) => {
          console.log(e);
        },
      },
    },
    {
      field: 'nickname',
      component: 'Input',
      label: '昵称',
      rules: [{ required: true, message: '昵称不能为空' }],
      colProps: {
        span: 18,
      },
      componentProps: {
        placeholder: '',
        onChange: (e: any) => {
          console.log(e);
        },
      },
    },
    {
      field: 'mobile',
      component: 'Input',
      label: '手机号',
      rules: [{ required: true, message: '手机号不能为空' }],
      colProps: {
        span: 18,
      },
      componentProps: {
        placeholder: '',
        onChange: (e: any) => {
          console.log(e);
        },
      },
    },
    {
      field: 'telephone',
      component: 'Input',
      label: '座机号',
      colProps: {
        span: 18,
      },
      componentProps: {
        placeholder: '',
        onChange: (e: any) => {
          console.log(e);
        },
      },
    },
    {
      field: 'password',
      component: 'Input',
      label: '密码',
      colProps: {
        span: 18,
      },
      colSlot: 'password',
    },

    {
      field: 'gender',
      component: 'ApiSelect',
      label: '性别',
      rules: [{ required: true, message: '请选择用户性别' }],
      defaultValue: '0',
      colProps: {
        span: 18,
      },
      componentProps: {
        placeholder: '请选择用户来源',
        onChange: (e: any) => {
          console.log(e);
        },
        api: (): Promise<{ label: string; value: string }[]> => {
          return new Promise(async (resolve) => {
            resolve([
              {
                label: '未知',
                value: '0',
              },
              {
                label: '男',
                value: '1',
              },
              {
                label: '女',
                value: '2',
              },
            ]);
          });
        },
      },
    },
    {
      field: 'source',
      component: 'ApiSelect',
      label: '来源',
      rules: [{ required: true, message: '请选择用户来源' }],
      colProps: {
        span: 18,
      },
      componentProps: {
        placeholder: '请选择用户来源',
        onChange: (e: any) => {
          console.log(e);
        },
        api: (): Promise<{ label: string; value: string; children?: [] }[]> => {
          return new Promise(async (resolve) => {
            resolve([
              {
                label: '寰宇',
                value: '寰宇',
                children: [],
              },
              {
                label: '公司内部',
                value: '公司内部',
                children: [],
              },
            ]);
          });
        },
      },
    },

    {
      field: 'email',
      component: 'Input',
      label: '邮箱',
      rules: [{ required: true, message: 'Please input your username!' }],
      colProps: {
        span: 18,
      },
      componentProps: {
        placeholder: '',
        onChange: (e: any) => {
          console.log(e);
        },
      },
    },
    {
      field: 'department',
      component: 'Input',
      label: '部门',
      rules: [{ required: true, message: 'Please input your username!' }],
      colProps: {
        span: 18,
      },
      componentProps: {
        placeholder: '',
        onChange: (e: any) => {
          console.log(e);
        },
      },
    },
    {
      field: 'position',
      component: 'Input',
      label: '职位',
      rules: [{ required: true, message: '职位不能为空' }],
      colProps: {
        span: 18,
      },
      componentProps: {
        placeholder: '',
        onChange: (e: any) => {
          console.log(e);
        },
      },
    },
    {
      field: 'footer',
      component: 'Select',
      label: '',
      colProps: {
        span: 18,
      },
      slot: 'footer',
    },
  ];
  return useForm({
    labelWidth: 120,
    schemas,
    actionColOptions: {
      span: 24,
    },
  });
};
