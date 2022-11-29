<template>
  <div id="user-management">
    <!-- 筛选栏 -->
    <SelectBar
      @openUserModifyDialog="openUserModifyDialog"
      @showPermListDialog="showPermListDialog"
      id="user-management-select"
    />
    <!-- 表格 -->
    <UserTable
      id="user-management-table"
      :style="{ height: getHeight }"
      @openUserModifyDialog="openUserModifyDialog"
    />
    <!-- 修改用户 -->
    <UserModifyDialog
      @register="register"
      :mode="operateMode"
      :currentUser="currentUser"
      :closeModal="closeModal"
    />
    <!-- 权限审批 -->
    <ApprovalDialog @register="registerPermList" />
  </div>
</template>

<script setup lang="ts">
  import { computed, ref } from 'vue';
  import { useModal } from '/@/components/Modal';
  import SelectBar from './components/SelectBar.vue';
  import UserModifyDialog from './components/UserModifyDialog.vue';
  import ApprovalDialog from './components/ApprovalDialog.vue';
  import UserTable from './components/UserTable.vue';
  import { useHeight } from '/@/hooks/core/useHeight';

  const [register, { openModal, closeModal }] = useModal();
  const [registerPermList, { openModal: openPermListModal }] = useModal();
  const operateMode = ref('');
  const currentUser = ref({});
  const openUserModifyDialog = (mode, user) => {
    operateMode.value = mode;
    currentUser.value = user;
    openModal(true);
  };
  const showPermListDialog = () => {
    openPermListModal(true);
  };
  const container = useHeight('user-management', 'user-management-select');

  const getHeight = computed(() => {
    return container.container.height - (container.select.height + 27) + 'px';
  });
</script>

<style rel="stylesheet/less" lang="less" scoped>
  .user-management {
    width: 100%;
    height: 100%;
  }
</style>
