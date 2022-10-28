<template>
  <div class="select-form">
    <div class="select-form-row1">
      <div class="satellite-select">
        <span>卫星选择:</span>
        <a-select
          ref="select"
          v-model:value="satelliteId"
          :options="props.satelliteOptions"
          @change="changeForm"
        ></a-select>
      </div>
      <div class="satellite-select">
        <span>产品类型:</span>
        <a-select
          ref="select"
          placeholder="请选择产品类型"
          v-model:value="productId"
          :options="props.productOptions"
          @change="changeForm"
          allowClear
        ></a-select>
      </div>
    </div>
    <div class="select-form-row2">
      <div class="satellite-select">
        <span>任务时间:</span>
        <RangePicker
          show-time
          format="YYYY/MM/DD HH:mm"
          v-model:value="taskTime"
          @change="changeForm"
          :ranges="ranges"
          :allowClear="false"
        />
      </div>
      <div class="satellite-select">
        <span>数据时间:</span>
        <RangePicker
          show-time
          format="YYYY/MM/DD HH:mm"
          v-model:value="dataTime"
          :ranges="ranges"
          @change="changeForm"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, watch } from 'vue';
  import { Select as ASelect, RangePicker } from 'ant-design-vue';
  import EventBus from '/@/utils/eventbus';
  import { RangePickerValue } from 'ant-design-vue/lib/date-picker/interface';
  import { Moment } from 'moment';
  import moment from 'moment';
  import { plusDay } from '/@/utils/dateUtil';

  const props = defineProps(['satelliteOptions', 'productOptions']);

  // 时间快捷选项
  const ranges = {
    一周: [moment(plusDay(moment(), -7)), moment()],
    一个月: [moment(plusDay(moment(), -30)), moment()],
    三个月: [moment(plusDay(moment(), -30 * 3)), moment()],
  } as unknown as RangePickerValue;

  // 表单初始值
  const satelliteId = ref<string>('');
  const productId = ref<string | []>([]);
  const taskTime = ref<RangePickerValue>([moment(plusDay(moment(), -7)), moment()]);
  const dataTime = ref<RangePickerValue>();

  // 表单修改
  const changeForm = () => {
    const query = {
      satelliteId: satelliteId.value,
      productId: Array.isArray(productId.value) ? '' : productId.value,
    };
    if (taskTime.value && taskTime.value.length > 1) {
      query['taskStartTime'] = (taskTime.value[0] as Moment).format('YYYY-MM-DD HH:mm:ss');
      query['taskEndTime'] = (taskTime.value[1] as Moment).format('YYYY-MM-DD HH:mm:ss');
    }
    if (dataTime.value && dataTime.value.length > 1) {
      query['dataStartTime'] = (dataTime.value[0] as Moment).format('YYYY-MM-DD HH:mm:ss');
      query['dataEndTime'] = (dataTime.value[1] as Moment).format('YYYY-MM-DD HH:mm:ss');
    }
    EventBus.$emit('getTableListAction', query);
  };

  watch(
    () => props.satelliteOptions,
    (value) => {
      if (!value) return;
      satelliteId.value = value[0].value;
      changeForm();
    },
  );
</script>

<style lang="less" scoped>
  .select-form {
    width: 100%;
    padding: 10px 20px;
    background-color: #fff;
    .select-form-row1,
    .select-form-row2 {
      display: flex;
      align-items: center;
      justify-content: space-between;
      .satellite-select {
        display: flex;
        width: 48%;
        align-items: center;
        flex-wrap: nowrap;
        span {
          min-width: 64px;
        }
        .ant-select {
          width: 100%;
          margin: 0 4px 0 0px;
          word-wrap: break-word;
          white-space: nowrap;
          text-overflow: ellipsis;
          overflow: hidden;
        }
        .ant-calendar-picker {
          width: 100% !important;
          margin: 0 4px 0 0px;
        }
        :deep(.ant-calendar-picker-input.ant-input) {
          word-wrap: break-word;
          white-space: nowrap;
          word-break: keep-all;
        }
      }
    }
    .select-form-row2 {
      margin-top: 10px;
    }
  }
  :deep(.ant-calendar-panel) {
    background-color: pink;
    cursor: pointer;
  }
</style>
