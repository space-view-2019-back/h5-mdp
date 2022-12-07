<template>
  <div class="row-status">
    <div
      class="time-item"
      v-for="(item, index) in props.data"
      :key="index"
      :class="className[item.status]"
    >
      <div class="step" :class="{ stop: index >= props.data.length - 1 }">
        <span v-if="item.status === 2"><Icon icon="ant-design:check-outlined" /></span>
        <span v-else>{{ index + 1 }}</span>
      </div>
      <div class="text" @click="showInfo(item)">{{ item.description }}</div>
      <div class="time">{{ item.insertTime }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { defineProps, PropType, defineEmits } from 'vue';
  import Icon from '/@/components/Icon';

  interface Row {
    status: number;
    description: string;
    insertTime: string;
  }

  const props = defineProps({
    data: {
      type: Array as PropType<Row[]>,
      default: () => [],
    },
    type: {
      type: String,
      default: ''
    }
  });

  const Emits = defineEmits(['showInfo']);

  const showInfo = async (item: any) => {
    
    Emits('showInfo', item.taskDataId, props.type);
  };

  const className = {
    1: 'processing',
    2: 'success',
    3: 'error',
  };
</script>

<style lang="less" scoped>
  .row-status {
    width: 100%;
    overflow-x: auto;
    text-align: left;
    height: 100px;
    border-left: 1px solid #f5f5f5;
    border-right: 1px solid #f5f5f5;
    user-select: none;
    white-space: nowrap;
    .time-item {
      padding-top: 8px;
      display: inline-block;
      width: 200px;
      text-align: center;
      div {
        margin-bottom: 5px;
      }
      .text {
        cursor: pointer;
      }

      .step {
        position: relative;
        margin: 0 auto 5px;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        color: #000;
        border: 1px solid #e7e7e7;
        &::after {
          content: '';
          position: absolute;
          display: inline-block;
          right: -10px;
          top: 50%;
          transform: translate(100%, -50%);
          border: 1px solid #e7e7e7;
          height: 1px;
          width: 160px;
        }
      }
      .stop {
        &::after {
          border: 0;
          width: 0;
        }
      }
      .time {
        margin-bottom: 0;
      }
    }
  }
  .processing {
    @color: #1890ff;
    color: @color;
    .step {
      color: #fff !important;
      background-color: @color;
    }
  }
  .success {
    @color: #1ac7a4;
    color: @color;
    .step {
      color: #fff !important;
      background-color: @color;
    }
  }
  .error {
    color: #df2323;
  }
</style>
