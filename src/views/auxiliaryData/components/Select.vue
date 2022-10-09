<template>
  <div class="select">
    <BasicForm
      ref="basicForm"
      :labelWidth="100"
      @register="register"
      :actionColOptions="{ span: 24 }"
      :showActionButtonGroup="false"
    >
      <template #picker="{ model, field }">
        <RangePicker
          v-model:value="model[field]"
          style="width: 400px"
          @change="changeFrom"
          :ranges="ranges"
          :show-time="{
            hideDisabledOptions: true,
            defaultValue: [moment('00:00:00', 'HH:mm:ss'), moment('00:00:00', 'HH:mm:ss')],
          }"
          format="YYYY/MM/DD HH:mm:ss"
        />
      </template>

      <template #statistics>
        <div class="content">
          <div> 当日获取文件数：{{ fileTotal.size }} </div>
          <div> 累计获取文件数：{{ fileTotal.sumSize }} </div>
        </div>
      </template>
    </BasicForm>
  </div>
</template>

<script setup lang="ts">
  import moment from 'moment';
  import { onMounted, ref, defineProps, nextTick, onUnmounted, watch } from 'vue';
  import { RangePicker } from 'ant-design-vue';
  import { BasicForm } from '/@/components/Form';
  import { useForm } from '/@/components/Form/index';
  import { useSchemas } from '../hooks/index';
  import { plusDay } from '/@/utils/dateUtil';
  import { fileTotalApi, getListApi } from '/@/api/dataAdmin/auxiliaryData';
  import EventBus from '/@/utils/eventbus';

  const props = defineProps(['srcSelect', 'typeSelect']);

  interface pageDataType {
    current: number;
    size: number;
  }

  // 表单数据监听
  const basicForm = ref(null);
  const changeFrom = () => {
    nextTick(async () => {
      const query = { ...page };
      const values = basicForm.value.getFieldsValue();
      const { times, source, typeList, timeType } = values;
      console.log(values);

      if (Array.isArray(times) && times[1]) {
        query['startTime'] = moment(times[0]).format('yyyy-MM-DD HH:mm:ss');
        query['endTime'] = moment(times[1]).format('yyyy-MM-DD HH:mm:ss');
      }
      query['typeList'] = [...(source || []), ...(typeList || [])];
      query['timeType'] = timeType;
      console.log(query, 'query');
      const list = await getListApi(query);
      console.log(list, 'list');
      EventBus.$emit('changeList', list.info);
    });
  };

  const schemas = useSchemas(changeFrom);
  const [register, { setProps }] = useForm({ schemas });
  watch([() => props.srcSelect, props.typeSelect], () => {
    console.log(props.srcSelect, 'props.srcSelect');
    let schema = schemas.find((item) => item.field === 'source') || { componentProps: {} };
    // 数据来源
    (schema.componentProps as any).options = props.srcSelect;
    // 数据类型
    schema = schemas.find((item) => item.field === 'typeList') || { componentProps: {} };
    (schema.componentProps as any).options = props.typeSelect;
    setProps({ schemas: [...schemas] });
  });

  // 快捷选项
  const ranges = {
    一周: [moment(plusDay(moment(), -7)), moment()],
    一个月: [moment(plusDay(moment(), -30)), moment()],
    三个月: [moment(plusDay(moment(), -30 * 3)), moment()],
  };

  // 分页触发
  let page: pageDataType = { size: 10, current: 1 };
  onMounted(() => {
    EventBus.$on('pageChange', (data: pageDataType) => {
      page = data;
      changeFrom();
    });
  });
  onUnmounted(() => {
    EventBus.$off('pageChange');
  });

  // 获取文件总数
  const fileTotal = ref({ size: 0, sumSize: 0 });
  onMounted(async () => {
    const res = await fileTotalApi();
    fileTotal.value = res.info;
    changeFrom();
  });
</script>

<style lang="less" scoped>
  .select {
    position: relative;
    padding: 0 10px;
    z-index: 20;
    background-color: #fff;
    .ant-form {
      padding-top: 14px;
      height: 100%;
      align-content: center;
    }

    ::v-deep(.ant-row) {
      display: flex;
      .ant-col {
        flex: inherit;
        display: inline-block;
      }
      .ant-form-item {
        margin-bottom: 0;
      }
      .content {
        white-space: normal;
        transform: translateY(-7px);
      }
    }
  }
</style>
