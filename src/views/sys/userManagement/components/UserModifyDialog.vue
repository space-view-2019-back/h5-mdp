<template>
  <div id="user-management-UserModifyDialog">
    <BasicModal
      width="40%"
      :minHeight="400"
      :title="modeDescMap[mode]"
      :helpMessage="['提示1', '提示2']"
      :getContainer="() => getElement()"
      ref="basicModal"
      v-bind="$attrs"
      @visible-change="visibleChange"
    >
      <Tabs v-model:activeTab="activeTab">
        <TabPane key="info" tab="用户信息">
          <BasicForm ref="userInfoRef" @register="register" @submit="handleSubmit">
            <template #avatar="{ model }">
              <div v-if="model['nickname']">
                <Avatar
                  shape="square"
                  :size="64"
                  style="background-color: #3e7eff; vertical-align: middle"
                  >{{ model['nickname'] }}</Avatar
                >
              </div>
            </template>
            <template #password="{ model, field }">
              <FormItem
                v-if="mode === 'create'"
                label="密码"
                name="password"
                :rules="[
                  { required: true, message: '必须为数字、字母、特殊字符任意两种组合，且至少6位' },
                ]"
                class="form-item"
              >
                <InputPassword v-model:value="model[field]" placeholder="请输入密码" />
              </FormItem>
              <FormItem v-else label="新密码" name="password" class="form-item">
                <InputPassword v-model:value="model[field]" placeholder="不填则表示不修改" />
              </FormItem>
            </template>
          </BasicForm>
        </TabPane>
        <TabPane key="role" class="role" tab="用户角色">
          <CommonVxeTable v-bind="roleTableConfig" />
          <div class="apply" style="text-align: left; margin: 5px 10px 0">
            <Button type="primary" plain @click="() => {}">应用</Button>
          </div>
        </TabPane>
        <TabPane key="param" tab="用户参数">
          <span>卫星选择：</span>
          <Select
            v-model="satelliteCheckKeys"
            placeholder="请选择卫星"
            multiple
            collapse-tags
            style="width: 200px"
            @visible-change="updateParamAssignInfo"
          >
            <SelectOptGroup v-for="group in satelliteOptions" :key="group.id" :label="group.label">
              <SelectOption
                v-for="item in group.children"
                :key="item.id"
                :label="item.label"
                :value="item.id"
              >
                <span style="float: left">{{ item.label }}</span>
                <span style="float: right; color: #8492a6; font-size: 13px">{{
                  resetLabel(item.id)
                }}</span>
              </SelectOption>
            </SelectOptGroup>
          </Select>

          <CommonVxeTable v-bind="paramTableConfig" />
        </TabPane>
        <TabPane key="resource" tab="用户资源">
          <CommonVxeTable v-bind="resourceTableConfig" />
        </TabPane>
      </Tabs>

      <template #footer>
        <div>
          <Button type="ghost" @click="props.closeModal()">取消</Button>
          <Button type="primary" v-if="props.mode === 'create'">创建</Button>
          <Button type="ghost" style="background: #409eff; color: #fff" v-else @click="updateUser"
            >修改</Button
          >
        </div>
      </template>
    </BasicModal>
  </div>
</template>

<script setup lang="ts">
  import { ref, withDefaults, defineProps, reactive, nextTick } from 'vue';
  import {
    InputPassword,
    Tabs,
    TabPane,
    Button,
    Select,
    SelectOptGroup,
    SelectOption,
    FormItem,
    Avatar,
  } from 'ant-design-vue';
  import { BasicModal } from '/@/components/Modal';
  import CommonVxeTable from '/@/components/CommonVxeTable/index.vue';
  import { ApiUserSaveOrUpdate } from '/@/api/sat-basic/user';
  import { useFormOptions } from '../hooks/UserModifyDialogHooks';
  import { paramTableConfig, resourceTableConfig, roleTableConfig } from './config/index';


  type Props = {
    mode: string;
    currentUser: any;
    closeModal: Function;
  };
  const props = withDefaults(defineProps<Props>(), {
    mode: 'create',
    currentUser: {},
    closeModal: () => {},
  });

  const state = reactive({
    assignRoles: [],
    gender: 0,
  });

  const modeDescMap = {
    create: '用户添加',
    modify: '用户编辑',
  };

  const activeTab = ref('1');
  const [register] = useFormOptions();
  const handleSubmit = (values: any) => {
    console.log(values);
  };
  const getElement = () => {
    return document.getElementById('user-management-UserModifyDialog');
  };

  const satelliteOptions = [
    {
      id: '微景星座',
      label: '微景星座',
      children: [
        {
          id: '1',
          label: '苏丹一号',
        },
        {
          id: '2',
          label: '京师一号',
        },
        {
          id: '7',
          label: '仰望一号',
        },
        {
          id: '9',
          label: '海丝二号',
        },
        {
          id: '10',
          label: '海丝一号',
        },
        {
          id: '12',
          label: '海南一号01星',
        },
        {
          id: '13',
          label: '海南一号02星',
        },
      ],
    },
    {
      id: '其他星座',
      label: '其他星座',
      children: [
        {
          id: '3',
          label: '鸿雁一号',
        },
        {
          id: '4',
          label: '开拓1A',
        },
        {
          id: '5',
          label: '开拓1B',
        },
        {
          id: '6',
          label: '四号卫星',
        },
        {
          id: '11',
          label: '大气密度探测实验星',
        },
      ],
    },
    {
      id: '微厘星座',
      label: '微厘星座',
      children: [
        {
          id: '14',
          label: '微厘S5',
        },
        {
          id: '15',
          label: '微厘S6',
        },
      ],
    },
    {
      id: '凌云星座',
      label: '凌云星座',
      children: [
        {
          id: '8',
          label: '滨湖号',
        },
      ],
    },
  ];

  const satelliteCheckKeys = ref('');

  // from组件
  const userInfoRef = ref(null) as any;
  // 初始化事件
  const visibleChange = (visible) => {
    if (visible) {
      // 打开
      nextTick(() => {
        if (props.mode !== 'create') {
          userInfoRef.value.setFieldsValue({
            ...props.currentUser,
            gender: String(props.currentUser.gender),
          });
        }
      });
    } else {
      // 关闭
      userInfoRef.value.resetFields();
    }
  };

  // 卫星选择
  const updateParamAssignInfo = () => {};

  // 用户修改
  const updateUser = async () => {
    const values = userInfoRef.value.getFieldsValue();
    console.log(values, 'values ---');
    const res = await ApiUserSaveOrUpdate(values);
    console.log(res, 'res sverp');
    
    if (res.success) {
    }
  };

  const resetLabel = (id: string) => {
    return props.mode === 'modify' && ['1'].includes(id) ? '已设' : '';
  };
</script>

<style lang="less" scoped>
  :deep(.ant-modal-body) {
    position: relative;
    .scrollbar__wrap {
      margin-bottom: 0 !important;
    }
    .ant-tabs {
      position: static;
      .ant-tabs-bar {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        z-index: 1;
        background-color: #fff;
      }
      .ant-tabs-top-content {
        margin-top: 50px;
      }
    }
    .form-item {
      width: auto;
      .ant-col {
        width: 120px;
      }
    }

    .role {
      position: relative;
      height: 100%;
      border: 1px solid red;

      .apply {
        position: absolute;
        bottom: 0;
        left: 0;
        border: 1px solid red;
      }
    }
  }
</style>
