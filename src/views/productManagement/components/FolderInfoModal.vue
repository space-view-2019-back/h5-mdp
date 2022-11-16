<template>
  <div id="basicModal">
    <BasicModal
      v-bind="$attrs"
      :destroyOnClose="true"
      title="产品详情"
      :getContainer="targetElement"
      :confirm-loading="loading"
      @ok="confirm"
    >
      <div class="productInfo">
        <div class="title">产品数据详情</div>
        <div class="content">
          <div class="item"
            ><span>卫星：</span>
            <Tag color="processing"
              >{{ getLabel(props.satelliteOptions, props.productDetail.satelliteId) }}
            </Tag></div
          >
          <div class="item">产品类型：{{ props.productDetail.type }}</div>
          <div class="item"
            ><span> 产品名称： </span>
            <EditInput
              type="input"
              field="name"
              :content="props.productDetail.name"
              @changeContent="changeContent"
            />
          </div>
          <div class="item">入库时间：{{ props.productDetail.insertTime }}</div>
          <div class="item">
            <span>起点时间：</span>
            <EditInput
              type="time"
              field="dataStartTime"
              :content="props.productDetail.dataStartTime"
              @changeContent="changeContent"
            />
          </div>
          <div class="item"
            ><span>终点时间：</span>
            <EditInput
              type="time"
              field="dataEndTime"
              :content="props.productDetail.dataEndTime"
              @changeContent="changeContent"
            />
          </div>
          <div class="item"
            ><span>产品存储类型：</span>
            <Tag color="processing">
              <div>
                {{ getLabel(storageTypeOptions, props.productDetail.storageType) }}
              </div>
            </Tag>
            <!-- <EditInput
              type="tagSelect"
              field="productStorageType"
              :options="productStorageOptions"
              :content="props.productDetail.productStorageType"
              @changeContent="changeContent"
            /> -->
          </div>
          <div class="item"
            ><span> 产品存储位置： </span>
            <span>{{ props.productDetail.storageInfo || '未知' }}</span>
            <!-- <EditInput
              type="input"
              field="productStorageLocation"
              :content="props.productDetail.productStorageLocation"
              @changeContent="changeContent"
            /> -->
          </div>
          <div class="item"
            ><span>产品存活状态：</span>
            <Tag color="processing">
              <div>{{ getLabel(statusOptions, props.productDetail.status) }}</div>
            </Tag>
          </div>
          <div class="item"
            ><span>数传存储类型：</span>
            <Tag color="processing"
              >{{ getLabel(storageTypeOptions, props.dataDetail.storageType) }}
            </Tag>
          </div>
          <div class="item"
            ><span> 数传存储位置： </span>
            <div class="item-tooltip">
              <Tooltip>
                <template #title>{{ props.dataDetail.filePath }}</template>
                {{ props.dataDetail.filePath }}
              </Tooltip>
            </div>
          </div>
          <div class="item">
            <span>数传存活状态：</span>
            <Tag color="processing">{{ getLabel(statusOptions, props.dataDetail.status) }} </Tag>
          </div>
          <div class="item"
            ><span>任务圈号：</span>
            <EditInput
              field="periodNum"
              type="input"
              :content="props.productDetail.periodNum"
              @changeContent="changeContent"
            />
          </div>
          <div class="item"
            >产品大小：
            <!-- {{ getProductSize(props.productDetail.size) }} -->
          </div>
          <div class="item-textarea"
            ><span>产品备注：</span>
            <a-textarea
              v-model:value="props.productDetail.remark"
              placeholder="请输入产品备注"
              :rows="1"
            >
            </a-textarea>
            <form-outlined class="form-outlined-icon" />
          </div>
        </div>
      </div>

      <div class="fileTable">
        <div class="title">
          <div class="text">详细信息</div>
        </div>
        <div class="container">
          <ProductPushDetails />
        </div>
      </div>
      <template #insertFooter class="test-class">
        <Popconfirm
          title="是否确认删除当前产品数据"
          ok-text="确认"
          cancel-text="取消"
          @confirm="delItem"
        >
          <a-button color="error">删除</a-button>
        </Popconfirm>
        <a-button color="warning" @click="reproduce">重新生产</a-button>
      </template>
    </BasicModal>
  </div>
</template>

<script lang="ts" setup>
  import { ref, defineProps } from 'vue';
  import { BasicModal } from '/@/components/Modal';
  import { getSize } from '/@/utils/index';
  import { Tag, Popconfirm, Tooltip } from 'ant-design-vue';
  import { FormOutlined } from '@ant-design/icons-vue';
  import EditInput from './EditInput.vue';
  import ProductPushDetails from './ProductPushDetails.vue';
  import { getProductDataDetailModel, Record } from '/@/api/dataAdmin/model';
  import { updateApi } from '/@/api/dataAdmin/productData';
  import { useOptions } from '../hooks';

  const emit = defineEmits(['updateItem']);
  const props = defineProps({
    // 根据id获取的详情数据
    dataDetail: {
      type: Object as PropType<getProductDataDetailModel>,
      default() {
        return {};
      },
    },
    // 表格中数据row
    productDetail: {
      type: Object as PropType<Record>,
      default() {
        return {};
      },
    },
    satelliteOptions: {
      type: Object as PropType<OptionsType[]>,
      default() {
        return [];
      },
    },
  });
  const { storageTypeOptions, statusOptions } = useOptions();
  const targetElement = () => {
    return document.getElementById('basicModal');
  };
  const changeContent = (e) => {
    props.productDetail[e.field] = e.value;
  };

  // 根据value获取label值
  const getLabel = (options: OptionsType[], value: number | string) => {
    let target = options.find((e) => e.value === value);
    return target?.label || '未知';
  };
  //获取文件大小
  const getProductSize = (size?: number) => {
    console.log(size)
    if (!size) return '未知';
    return getSize(size);
  };
  // 确认修改
  const loading = ref<boolean>(false);
  const visible = ref<boolean>(false);
  const confirm = async () => {
    if (loading.value) return;
    loading.value = true;
    console.log(props.productDetail);
    const { success } = await updateApi(props.productDetail);
    loading.value = false;
    if (success) {
      visible.value = false;
      emit('updateItem');
    }
  };
  // 删除内容
  const delItem = () => {
    console.log(props.productDetail);
  };
  // 重新生产
  const reproduce = () => {
    console.log(props.productDetail);
  };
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
      .productInfo {
        flex: 0 1 auto;
      }
      .container {
        flex: 1 1 auto;
        overflow-y: auto;
      }
    }
  }

  .productInfo {
    margin-bottom: 10px;
    .title {
      font-size: 18px;
      font-weight: 700;
      margin-bottom: 12px;
    }
    .content {
      display: flex;
      flex-wrap: wrap;
      padding: 0 20px;
      .item {
        width: 33.33%;
        font-size: 14px;
        color: #555;
        margin-bottom: 16px;
        display: flex;
        align-items: center;
        .item-tooltip {
          word-wrap: break-word;
          white-space: nowrap;
          text-overflow: ellipsis;
          overflow: hidden;
        }
        span {
          word-wrap: break-word;
          white-space: nowrap;
          word-break: keep-all;
        }
      }
      .item-textarea {
        width: 100%;
        display: flex;
        align-items: center;
        position: relative;
        span {
          word-wrap: break-word;
          white-space: nowrap;
          word-break: keep-all;
        }
        .ant-input {
          color: #555 !important;
          padding: 4px 11px 4px 24px;
        }
        .form-outlined-icon {
          position: absolute;
          left: 78px;
          color: #c4c4c4;
        }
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
    }
  }
  :deep(.ant-modal-footer) {
    position: relative;
    & > div {
      .ant-btn:nth-child(1) {
        position: absolute;
        left: 16px;
      }
      .ant-btn:nth-child(2) {
        position: absolute;
        left: 80px;
      }
    }
  }
</style>
