<template>
  <div id="basicModal">
    <BasicModal v-bind="$attrs" title="数据详情" :getContainer="targetElement">
      <!-- <Table /> -->

      <div class="dataInfo" v-if="props.data">
        <div class="title">数据信息</div>
        <div class="content">
          <div class="row">
            <div class="item"
              >类型： <Tag color="processing">{{ props.data.type }}</Tag></div
            >
            <div class="item center">名称：{{ props.data.name }} </div>
            <div class="item">大小：{{ getSize(props.data.size) }}</div>
          </div>

          <div class="row">
            <div class="item">位置：{{ positionTypes[props.data.storageType] }}</div>
            <div class="item center">路径：{{ props.data.filePath }} </div>
            <div class="item"
              >状态：
              <HandleStatus
                :text="getStatus(props.data.status)"
                :status="props.data.status"
                :className="getClass(props.data.status)"
              />
            </div>
          </div>
          <div class="row">
            <div class="item">入库时间：{{ props.data.insertTime }}</div>
            <div class="item center">最近处理时间：{{ props.data.updateTime }}</div>
            <div class="item">文件存活状态： 存活</div>
          </div>
        </div>
      </div>

      <div class="missionInfo">
        <div class="title">任务信息</div>
        <div class="content" v-if="!transInfo.error">
          <div class="item"
            >类型：<Tag color="processing">{{ transInfo.type }}</Tag></div
          >
          <div class="item">代号：{{ transInfo.code }}</div>
          <div class="item">地面站：{{ transInfo.receiveStation }}</div>
          <div class="item">描述：{{ transInfo.description }}</div>
          <div class="item">预计开始时间：{{ transInfo.scheduledStartTime }}</div>
          <div class="item">预计结束时间：{{ transInfo.scheduledEndTime }}</div>
          <div class="item">实际开始时间：{{ transInfo.actualStartTime || '无' }}</div>
          <div class="item">实际结束时间：{{ transInfo.actualEndTime || '无' }}</div>
        </div>
        <div class="content" v-else>
          <div class="item"
            >类型：<Tag color="processing">{{ transInfo.taskType }}</Tag></div
          >
          <div class="item"
            >链接：<a :href="transInfo.callUrl" target="_black">{{ transInfo.callUrl }}</a>
          </div>
        </div>
      </div>

      <div class="fileTable">
        <div class="title">
          <div class="text">处理记录</div>
        </div>
        <div class="container">
          <DealWithHistoryTable :data="handleRecord" />
        </div>
      </div>
    </BasicModal>
  </div>
</template>

<script lang="ts" setup>
  import { defineProps, watch, ref } from 'vue';
  import { Tag } from 'ant-design-vue';
  import { getHandleRecord, getDataTransInfo } from '/@/api/dataAdmin/dataTransmissionData';
  import { getDataTransInfoModal } from '/@/api/dataAdmin/model/index';
  import { BasicModal } from '/@/components/Modal';
  import HandleStatus from './handleStatus.vue';
  import DealWithHistoryTable from './DealWithHistoryTable.vue';
  import { useDataTransmission } from '/@/store/modules/dataTransmissionData';
  import { getClass } from '../hooks/index';
  import { getSize } from '/@/utils/index';

  const positionTypes = {
    1: '本地',
    2: 'FTP',
    3: 'OBS',
  };

  const store = useDataTransmission();
  const props = defineProps({
    getFileType: {
      type: Function,
      default: () => {},
    },
    data: {
      type: Object,
      default: () => ({}),
    },
    getStatus: {
      type: Function,
      default: () => {},
    },
  });

  // 返回父节点挂载
  const targetElement = () => {
    return document.getElementById('basicModal');
  };

  // 监听props
  const handleRecord = ref();
  const transInfo = ref<getDataTransInfoModal>({ taskType: '', error: true, callUrl: '' });
  watch([() => props.data], async () => {
    console.log(props.data, 'props.dat');

    const res = await getHandleRecord({ dataId: props.data.id });
    handleRecord.value = res.info;

    // transInfo.value = await getDataTransInfo({ periodNum: props.data.periodNum  });
    const dataTransRes = await getDataTransInfo({
      periodNum: props.data.periodNum,
      satelliteId: store.satelliteId,
    });

    transInfo.value = dataTransRes.info;
    console.log(transInfo.value, 'transInfo.value  ---');
  });
</script>

<style lang="less" scoped>
  #basicModal {
    ::v-deep .vben-basic-title {
      font-size: 20px;
    }
    ::v-deep .scrollbar__view > div {
      display: flex;
      flex-direction: column;
      height: 100%;

      .fileInfo {
        flex: 0 1 auto;
      }
      .container {
        flex: 1 1 auto;
        overflow-y: auto;
      }
    }
  }
  .operation {
    button {
      padding: 0;
      height: 0;
    }
  }

  .dataInfo,
  .missionInfo {
    margin-bottom: 10px;
    .title {
      font-size: 18px;
      font-weight: 700;
      margin-bottom: 12px;
    }
    .content {
      .row {
        display: flex;
        flex-wrap: wrap;
        width: 100%;
        .item {
          width: 25%;
          font-size: 16px;
          margin-bottom: 10px;
        }
        .center {
          flex: 1;
        }
      }
    }
  }
  .missionInfo {
    .content {
      display: flex;
      flex-wrap: wrap;
      .item {
        width: 25%;
        margin-bottom: 10px;
      }
    }
  }
  .fileTable {
    .title {
      display: flex;
      .text {
        flex: 1;
        font-size: 18px;
        font-weight: 700;
        margin-bottom: 12px;
      }
    }
    .container {
      border: 1px solid #e9ebef;
    }
  }
</style>
