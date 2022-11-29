import { ref, reactive, toRaw } from 'vue';

export const userHandleForm = (formRef) => {
  const formState = reactive({
    name: undefined,
    sub: undefined,
  });

  const rules = {
    name: {
      required: true,
      message: '请选择处理方式',
    },
    sub: {
      required: true,
      message: '请选择设置',
    },
  };

  const onSubmit = () => {
    formRef.value
      .validate()
      .then(() => {
        console.log('values', formState, toRaw(formState));
      })
      .catch((error) => {
        console.log('error', error);
      });
  };
  const resetForm = () => {
    formRef.value.resetFields();
  };

  type colType = { span: number };
  const col: { labelCol: colType; wrapperCol: colType } = {
    labelCol: { span: 4 },
    wrapperCol: { span: 14 },
  };

  return {
    formState,
    rules,
    col,
    onSubmit,
    resetForm,
  };
};
