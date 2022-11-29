<template>
  <div id="HandleModal">
    <BasicModal v-bind="$attrs" title="数据处理配置" :getContainer="targetElement">
      <Form
        class="form"
        ref="formRef"
        :model="formState"
        :rules="rules"
        :label-col="col.labelCol"
        :wrapper-col="col.wrapperCol"
      >
        <FormItem label="处理方式" name="name">
          <Select
            v-model:value="formState.name"
            label-in-value
            style="width: 240px"
            :options="options"
            @change="handleChange"
          >
          </Select>
        </FormItem>
        <FormItem label="设置1" name="sub">
          <Select
            v-model:value="formState.sub"
            label-in-value
            mode="multiple"
            style="width: 240px"
            :options="options"
            :maxTagTextLength="6"
            :maxTagCount="2"
            @change="handleChange"
          >
          </Select>
        </FormItem>
      </Form>
    </BasicModal>
  </div>
</template>

<script setup lang="ts">
  import { ref,  } from 'vue';
  import { SelectTypes } from 'ant-design-vue/es/select';
  import { Form, FormItem, Select } from 'ant-design-vue';
  import { BasicModal } from '/@/components/Modal';
  import { userHandleForm } from '../hooks/handleModalHooks';

  const formRef = ref();

  const { formState, rules, onSubmit, resetForm, col } = userHandleForm(formRef);

  const options = ref<SelectTypes['options']>([
    {
      value: 'jack',
      label: 'Jack (100)',
    },
    {
      value: 'lucy',
      label: 'Lucy (101)',
    },
  ]);

  interface Value {
    value?: string;
    label?: string;
  }
  const handleChange = (value: Value) => {
    console.log(value); // { key: "lucy", label: "Lucy (101)" }
  };

  const targetElement = () => {
    return document.getElementById('HandleModal');
  };
</script>

<style lang="less" scoped>
  .form {
    .ant-form-item {
      display: flex;
      ::v-deep(.ant-form-item-label) {
        width: 150px !important;
      }

      ::v-deep(.ant-form-item-control-input-content) {
        width: auto;
      }
    }
  }
</style>
