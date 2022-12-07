<template>
  <BasicModal v-bind="$attrs" :title="`${props.type}解析详情`">
    <div class="swapper">
      <div class="progress">
        <div class="label">细分处置进度：</div>
        <div class="value"> <DealWithStatus :data="props.data.logList" /> </div>
      </div>
      <div class="file-list">
        <div class="label">产出文件：</div>
        <div class="value">
          <div class="file" v-for="(item, index) in props.data.dtlList" :key="index">
            {{ item.name }}
          </div>
        </div>
      </div>
    </div>
  </BasicModal>
</template>
<script lang="ts" setup>
  import { ref, withDefaults, defineProps } from 'vue';
  import { BasicModal } from '/@/components/Modal';
  import DealWithStatus from './DealWithStatus.vue';

  type PropsType = {
    data: {
      dtlList: [];
      logList: [];
    };
    type: String;
  };

  const props = withDefaults(defineProps<PropsType>(), {});
</script>

<style lang="less" scoped>
  .swapper {
    .progress {
      display: flex;
      align-items: center;
      margin-bottom: 20px;
      .label {
        padding-right: 20px;
        width: 150px;
        text-align: right;
      }
      .value {
        width: calc(100% - 200px);
        overflow-x: auto;
        border: 1px solid rgb(236, 236, 236);
      }
    }
    .file-list {
      display: flex;
      height: 78px;
      .label {
        padding-right: 20px;
        width: 150px;
        text-align: right;
      }

      .value {
        padding: 5px;
        width: calc(100% - 200px);
        min-height: 177px;
        overflow-y: auto;
        border: 1px solid rgb(236, 236, 236);
      }
    }
  }
</style>
