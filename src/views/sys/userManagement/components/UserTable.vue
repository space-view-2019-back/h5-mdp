<template>
  <div class="user-table">
    <vxe-table
      show-overflow
      ref="userListTableRef"
      stripe
      align="center"
      :loading="false"
      height="100%"
      :row-config="{ isHover: true, height: 80 }"
      :data="state.tableData"
      :sort-config="{ trigger: 'cell' }"
    >
      <vxe-column type="seq" title="序号"></vxe-column>
      <vxe-column title="头像">
        <template #default="{ row }">
          <el-avatar
            class="user-management-user-table__avatar"
            shape="square"
            :size="60"
            v-text="row.nickname"
          />
        </template>
      </vxe-column>
      <vxe-column field="username" title="用户名"></vxe-column>
      <vxe-column field="nickname" title="昵称"></vxe-column>
      <vxe-column field="department" title="部门"></vxe-column>
      <vxe-column field="position" title="职位"></vxe-column>
      <vxe-column field="mobile" title="手机号"></vxe-column>
      <vxe-column field="telephone" title="座机号"></vxe-column>
      <vxe-column title="角色" min-width="90">
        <template #default="{ row }">
          <div class="role-tag">
            <!-- <Tag
              v-for="(roleName, index) in row.roleNames.split(',')"
              v-text="roleName"
              :key="index"
              color="processing"
              style="margin-left: 3px"
            >
            </Tag> -->
          </div>
        </template>
      </vxe-column>
      <vxe-column title="在线状态">
        <template #default="{ row }">
          <Tag :color="row.onLine ? 'processing' : 'warning'">{{
            row.onLine ? '在线' : '离线'
          }}</Tag>
        </template>
      </vxe-column>
      <vxe-column title="管理" min-width="200">
        <template #default="{ row }">
          <Button type="primary" @click="openUserModifyDialog('modify', row)" class="mr-1"
            >修改</Button
          >

          <Dropdown @command="changeUserStatus($event, row)" trigger="click" class="mr-1">
            <!-- <Button :type="getType(row)"> {{ getButtonStatus(row) }} <DownOutlined /> </Button> -->
            <template #overlay>
              <Menu>
                <MenuItem
                  v-for="item in getStatusOptions(row.status)"
                  :command="item.value"
                  :key="item.value"
                  >{{ item.label }}</MenuItem
                >
              </Menu>
            </template>
          </Dropdown>

          <Popconfirm
            cancButton-text="取消"
            confirm-button-text="确定"
            title="是否确认注销此用户?"
            @confirm="userLogout(row)"
          >
            <template #icon><ExclamationCircleFilled style="color: red" /></template>
            <Button type="default">注销</Button>
          </Popconfirm>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script setup lang="ts">
  import { ref, defineEmits, reactive, onMounted } from 'vue';
  import { Tag, Button, Popconfirm, Dropdown, MenuItem, Menu, message } from 'ant-design-vue';
  import { VxeTableInstance } from 'vxe-table';
  import { ExclamationCircleFilled } from '@ant-design/icons-vue';
  import { ApiGetUserListByPage } from '/@/api/sat-basic/user';

  const Emits = defineEmits(['openUserModifyDialog']);
  const userListTableRef = ref<VxeTableInstance>();

  const state = reactive({
    statusOptions: [
      {
        value: '',
        label: '所有用户',
      },
      {
        value: '1',
        label: '正常',
      },
      {
        value: '0',
        label: '禁用',
      },
      {
        value: '2',
        label: '审核中',
      },
      {
        value: '3',
        label: '风险',
      },
    ],
    tableData: [
      {
        id: '1555087092698673153',
        username: 'Lucy',
        nickname: '庄春阳',
        gender: 2,
        mobile: '15252634595',
        telephone: '874',
        email: 'zhuangchunyang@szdfh.com',
        department: '千星',
        position: '卫星运管主管',
        createTime: '2022-08-04 15:03:49',
        lastLoginTime: '2022-10-24 08:56:19',
        status: 1,
        roleNames: '运管人员,微厘项目办',
        satellites: '1,2,3,4,5,6,7,8,9,10,11,12,13,14,15',
        onLine: true,
      },
    ],
  });

  onMounted(() => {
    getUserListByPage();
  });

  const getUserListByPage = async () => {
    const query = {
      size: 5000,
      current: 1,
    };
    const res = await ApiGetUserListByPage(query);
    console.log(res.info.records);

    (userListTableRef.value as VxeTableInstance).loadData(res.info.records);
  };

  const openUserModifyDialog = (mode, user) => {
    Emits('openUserModifyDialog', mode, user);
  };

  /**
   * 切换用户状态
   */
  const changeUserStatus = async (status, row) => {
    if (status === row.status) return;
    const promise = await UserModel.toggleUserStatus({
      userId: row.id,
      status,
    });
    if (promise.data.status) {
      this.$toastUtil.showMessage('状态修改成功!', 'success');
      this.getAllUserInfos();
    }
  };

  /**
   * 获取用户可选状态
   */
  const getStatusOptions = (status) => {
    let statusOptions = state.statusOptions.slice(1);
    if (status !== 2) {
      statusOptions.splice(2, 1);
      return statusOptions;
    } else {
      return statusOptions;
    }
  };

  /**
   * 注销用户
   */
  const userLogout = async (row) => {
    let res = await ApiRemoveEdition(row.id);
    if (res.success) {
      row.onLine = false;
      message.success('注销成功!');
    }
  };
</script>

<style></style>

<style rel="stylesheet/less" lang="less" scoped>
  .user-table {
    height: 100%;
    .vxe-table {
      height: 100%;
      background-color: #fff;
    }
    &__toolbar {
      display: flex;
      align-items: center;
      padding: 0 50px;
      height: 58px;
      margin-bottom: 3px;
      background-color: #fff;
      &-left {
        display: flex;
        flex-shrink: 0;
        align-items: center;
        color: #555;
        span:nth-child(n + 2) {
          margin-left: 20px;
        }
        /deep/.el-input {
          width: 207px;
        }
        /deep/.el-cascader {
          .el-input {
            width: 237px;
          }
        }
      }
      &-right {
        flex: 1;
        display: flex;
        justify-content: flex-end;
        .Button {
          background-color: #169bd5;
          border: none;
          &:hover {
            background-color: #3dacdb;
          }
        }
        .el-badge {
          margin-left: 20px;
          .el-badge-item {
            margin-top: 10px;
            margin-right: 40px;
          }
        }
      }
    }
    .el-dropdown {
      margin: 0 4px;
    }
    .user-management-user-table__avatar {
      background-color: #3e7eff !important;
      font-size: 15px !important;
      border-radius: 20% !important;
    }
    .role-tag {
      display: flex;
      flex-direction: column;
      align-items: center;
      span:nth-child(n + 1) {
        margin-top: 4px;
      }
    }
    /deep/.vxe-buttons--wrapper {
      display: flex;
      align-items: center;
      padding: 0 50px;
      .vxe-input {
        width: 230px;
        margin-right: 100px;
      }
    }

    /deep/.row-green {
      background-color: #00ff0024 !important;
    }

    /deep/.row-red {
      background-color: #ff000024 !important;
    }

    /deep/.row-yellow {
      background-color: #ffff0024 !important;
    }
  }
</style>
