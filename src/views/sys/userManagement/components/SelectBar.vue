<template>
  <div class="select">
    <div class="search">
      <BasicForm @register="register" ref="basicForm">
        <template #field3="{ model, field }">
          <div>
            <el-cascader
              v-model="model[field]"
              :options="options"
              :props="cascaderProps"
              clearable
              collapse-tags
              style="width: 100%"
            />
          </div>
        </template>
      </BasicForm>
    </div>
    <div class="btns">
      <Button class="mr-3" @click="openUserModifyDialog('create')">添加用户</Button>
      <Button @click="showPermListDialog">权限审批</Button>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { defineEmits, ref, nextTick } from 'vue';
  import { Button } from 'ant-design-vue';
  import { useSearchBar } from '../hooks/index';

  const Emits = defineEmits(['openUserModifyDialog', 'showPermListDialog']);

  const cascaderProps = { multiple: true };

  const options = [
    {
      value: 1,
      label: 'Asia',
      children: [
        {
          value: 2,
          label: 'China',
          children: [
            { value: 3, label: 'Beijing' },
            { value: 4, label: 'Shanghai' },
            { value: 5, label: 'Hangzhou' },
          ],
        },
        {
          value: 6,
          label: 'Japan',
          children: [
            { value: 7, label: 'Tokyo' },
            { value: 8, label: 'Osaka' },
            { value: 9, label: 'Kyoto' },
          ],
        },
        {
          value: 10,
          label: 'Korea',
          children: [
            { value: 11, label: 'Seoul' },
            { value: 12, label: 'Busan' },
            { value: 13, label: 'Taegu' },
          ],
        },
      ],
    },
    {
      value: 14,
      label: 'Europe',
      children: [
        {
          value: 15,
          label: 'France',
          children: [
            { value: 16, label: 'Paris' },
            { value: 17, label: 'Marseille' },
            { value: 18, label: 'Lyon' },
          ],
        },
        {
          value: 19,
          label: 'UK',
          children: [
            { value: 20, label: 'London' },
            { value: 21, label: 'Birmingham' },
            { value: 22, label: 'Manchester' },
          ],
        },
      ],
    },
    {
      value: 23,
      label: 'North America',
      children: [
        {
          value: 24,
          label: 'US',
          children: [
            { value: 25, label: 'New York' },
            { value: 26, label: 'Los Angeles' },
            { value: 27, label: 'Washington' },
          ],
        },
        {
          value: 28,
          label: 'Canada',
          children: [
            { value: 29, label: 'Toronto' },
            { value: 30, label: 'Montreal' },
            { value: 31, label: 'Ottawa' },
          ],
        },
      ],
    },
  ];

  // 表单数据监听
  const basicForm = ref(null);
  const changeFrom = () => {
    nextTick(async () => {
      const values = basicForm.value.getFieldsValue();

    });
  };
  const [register] = useSearchBar(changeFrom);


  const openUserModifyDialog = (mode) => {
    Emits('openUserModifyDialog', mode);
  };

  const showPermListDialog = () => {
    Emits('showPermListDialog');
  };
</script>

<style lang="less" scoped>
  .select {
    margin-bottom: 20px;
    position: relative;
    padding: 10px;
    z-index: 20;
    background-color: #fff;
    .ant-form {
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

    .btns {
      position: absolute;
      top: 0;
      right: 0;
      height: 100%;
      padding: 10px;
    }
  }
</style>
