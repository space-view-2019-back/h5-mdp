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
        <FormItem label="推送分包信息" name="name">
          <Switch v-model:checked="checked1" checked-children="开" un-checked-children="关">
          </Switch>
        </FormItem>
      </Form>
    </BasicModal>
  </div>
</template>

<script setup lang="ts">
  import { ref, watch } from 'vue';
  import { Form, FormItem, Switch } from 'ant-design-vue';
  import { BasicModal } from '/@/components/Modal';
  import { userHandleForm } from '../hooks/handleModalHooks';

  const check = localStorage.getItem('setting');
  const checked1 = ref(check !== '0' ? true : false);
  watch([() => checked1.value], () => {
    localStorage.setItem('setting', checked1.value ? '1' : '0');
  });

  const formRef = ref();

  const { formState, rules, col } = userHandleForm(formRef);

  const targetElement = () => {
    return document.getElementById('HandleModal');
  };
</script>

<style lang="less" scoped>
  ::v-deep(.ant-form-item-label) {
    flex: 0 0 23%;
    max-width: none !important;
  }
</style>
