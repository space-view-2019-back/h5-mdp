<template>
  <div class="container">
    <div class="content">
      <!-- 编辑状态 -->
      <div v-if="isEdit">
        <a-input
          v-if="props.type === 'tag' || props.type === 'input'"
          v-model:value="editValue"
          @pressEnter="changeToShow"
          @blur="changeToShow"
          autofocus="autofocus"
          id="edit-input"
        />
        <DatePicker
          id="edit-date"
          v-if="props.type === 'time'"
          v-model:value="editValue"
          showTime
          open
          :allowClear="false"
          format="YYYY/MM/DD HH:mm:ss"
          @openChange="datePickerOpenChange"
          @ok="changeToShow"
        />
        <Select
          v-if="props.type === 'tagSelect' || props.type === 'select'"
          v-model:value="editValue"
          :options="options"
          @change="changeToShow"
          @select="changeToShow"
        ></Select>
      </div>
      <!-- 非编辑状态 -->
      <div v-else style="display: flex">
        <Tag v-if="props.type === 'tag'" color="processing">
          <div>{{ editValue }}</div>
        </Tag>
        <Tag v-if="props.type === 'tagSelect'" color="processing">
          <div>{{ getLabel(editValue) }}</div>
        </Tag>
        <div v-if="props.type === 'time'">{{ editValue.format('YYYY-MM-DD HH:mm:ss') }}</div>
        <div v-if="props.type === 'input'">
          <Tooltip>
            <template #title>{{ editValue }}</template>
            {{ editValue }}
          </Tooltip>
        </div>
      </div>
    </div>
    <form-outlined class="form-outlined-icon" @click="changeToEdit" />
  </div>
</template>

<script lang="ts" setup>
  import { ref, nextTick, toRaw, watch } from 'vue';
  import { Tag, DatePicker, Select,Tooltip } from 'ant-design-vue';
  import { FormOutlined } from '@ant-design/icons-vue';
  import moment from 'moment';
  const props = defineProps(['type', 'field', 'content', 'options']);
  // 初始状态下显示的值
  const editValue = ref();
  const firstChangedValue = ref(toRaw(props.content));
  // 是否显示编辑框
  const isEdit = ref<boolean>(false);
  watch(
    () => props.type,
    (newType) => {
      if (newType === 'time') {
        editValue.value = moment(props.content, 'YYYY-MM-DD HH:mm:ss');
      } else {
        editValue.value = props.content;
      }
    },
    {
      immediate: true,
    },
  );
  // 切换到编辑状态
  const changeToEdit = () => {
    isEdit.value = true;
    nextTick(() => {
      document.getElementById('edit-input')?.focus();
    });
  };
  // 数据变化时通知父组件
  const emits = defineEmits(['changeContent']);
  // 切换到显示状态
  const changeToShow = () => {
    isEdit.value = false;
    if (String(firstChangedValue.value).trim() !== String(editValue.value).trim()) {
      const params = {
        field: props.field,
        value: editValue.value,
      };
      if (props.type === 'time') {
        params.value = params.value.format('YYYY-MM-DD HH:mm:ss');
      }
      emits('changeContent', params);
      firstChangedValue.value = editValue.value;
    }
  };
  // 日期选择器面板状态
  const datePickerOpenChange = (status: boolean) => {
    if (!status) {
      changeToShow();
    }
  };
  // 根据value获取label值
  const getLabel = (value: number | string) => {
    let findItem = props.options.find((e) => e.value === value);
    return findItem?.label;
  };
</script>
<style lang="less" scoped>
  .container {
    display: flex;
    align-items: center;
    width: 100%;
    padding-right: 10px;
    .content {
      display: flex;
      align-items: center;
      max-width: calc(100% - 20px);
      overflow: hidden;
      div {
        word-wrap: break-word;
        white-space: nowrap;
        text-overflow: ellipsis;
        overflow: hidden;
      }
    }
    .form-outlined-icon {
      min-width: 20px;
      color: #c4c4c4;
    }
  }
</style>
