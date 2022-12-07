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
          style="width: 100%"
          @change="changeFrom"
          :ranges="ranges"
          :show-time="{
            hideDisabledOptions: true,
            defaultValue: [moment('00:00:00', 'HH:mm:ss'), moment('00:00:00', 'HH:mm:ss')],
          }"
          format="YYYY/MM/DD HH:mm:ss"
        />
      </template>

      <template #formFooter>
        <div class="details">
          <div>本日数传接收情况：</div>
          <div>
            <div>
              实收数传：{{ dataTransmissionDetails.receiveSize }}/
              {{ dataTransmissionDetails.waitReceiveSize }}
            </div>
            <Tooltip placement="bottom">
              <template #title>未处理/处理中/处理成功/处理失败</template>
              <div>
                <span>处理情况：</span>
                <span style="color: #ff5733">{{ dataTransmissionDetails.waitSize }}</span
                >/<span style="color: #2a82e4">{{ dataTransmissionDetails.handleSize }}/</span
                >/<span style="color: #43cf7c">{{ dataTransmissionDetails.successSize }}</span
                >/<span style="color: #ff0000">{{ dataTransmissionDetails.failSize }}</span></div
              >
            </Tooltip>
          </div>
        </div>
      </template>
    </BasicForm>
  </div>
</template>

<script setup lang="ts">
  import moment from 'moment';
  import { ref, defineProps, nextTick, watch } from 'vue';
  import { RangePicker, Tooltip } from 'ant-design-vue';
  import { BasicForm } from '/@/components/Form';
  import { useForm } from '/@/components/Form/index';
  import { useDataTransmission } from '/@/store/modules/dataTransmissionData';
  import { useSchemas } from '../hooks/index';
  import { plusDay } from '/@/utils/dateUtil';
  import { getTotalApi, getListApi } from '/@/api/dataAdmin/dataTransmissionData';
  import EventBus from '../../../utils/eventBus';
  import { RangePickerValue } from 'ant-design-vue/lib/date-picker/interface';

  const props = defineProps(['satelliteOptions', 'dataTypeOptions', 'handleStatusOptions']);

  interface pageDataType {
    current: number;
    size: number;
  }

  // 获取数传任务详情
  const dataTransmissionDetails = ref({
    failSize: '0',
    handleSize: '0',
    receiveSize: '0',
    successSize: '0',
    waitSize: '0',
    waitReceiveSize: '0'
  });

  // 表单数据监听
  const basicForm = ref<any>(null);
  const changeFrom = () => {
    nextTick(async () => {
      const store = useDataTransmission();
      const query = { ...page };
      const values = basicForm.value.getFieldsValue();
      let { satelliteId, type, times, handleStatusList } = values;
      // 更新本日数传接收情况
      const { success, info } = await getTotalApi(satelliteId);
      console.log();

      if (success) {
        dataTransmissionDetails.value = info;
      }
      // 更新table数据
      query['satelliteId'] = satelliteId || 1;
      store.setSatelliteId(query['satelliteId']);
      query['type'] = type;
      if (Array.isArray(times) && times[1]) {
        query['startTime'] = moment(times[0]).format('yyyy-MM-DD HH:mm:ss');
        query['endTime'] = moment(times[1]).format('yyyy-MM-DD HH:mm:ss');
      }
      query['handleStatusList'] = handleStatusList;
      const list = await getListApi(query);
      EventBus.$emit('changeList', list.info);
    });
  };

  // 选项注册
  const schemas = useSchemas(changeFrom);
  const [register, { setProps }] = useForm({ schemas });
  let timer;
  watch([() => props.satelliteOptions, () => props.dataTypeOptions], () => {
    schemas.forEach((e) => {
      if (e.field === 'satelliteId') {
        (e.componentProps as any).options = props.satelliteOptions;
      } else if (e.field === 'type') {
        (e.componentProps as any).options = props.dataTypeOptions;
      } else if (e.field === 'handleStatusList') {
        (e.componentProps as any).options = props.handleStatusOptions;
      }
    });
    setProps({ schemas: [...schemas] });
    basicForm.value.setFieldsValue({ satelliteId: props.satelliteOptions[0]?.value || '' });
    clearTimeout(timer);
    timer = setTimeout(() => {
      changeFrom();
    }, 300);
  });

  // 快捷选项
  const ranges = {
    一周: [moment(plusDay(moment(), -7)), moment()],
    一个月: [moment(plusDay(moment(), -30)), moment()],
    三个月: [moment(plusDay(moment(), -30 * 3)), moment()],
  } as unknown as RangePickerValue;

  // 分页触发
  let page: pageDataType = { size: 12, current: 1 };
  EventBus.$on('pageChange', (data: pageDataType) => {
    page = data;
    changeFrom();
  });
</script>

<style lang="less" scoped>
  .select {
    margin-bottom: 20px;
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
      flex-wrap: wrap;
      .ant-col {
        flex: inherit;
        display: inline-block;
      }

      .ant-form-item {
        margin-bottom: 0;
      }
      .details {
        display: flex;
        align-items: center;
        transform: translate(17px, -7px);
      }
      .ant-col-6 {
        min-width: 280px;
      }
    }
  }
</style>
