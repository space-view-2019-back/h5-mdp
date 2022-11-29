<template>
  <div>
    <!-- 菜单列表 -->
    <MenuTable class="menu-management" />
    <!-- 修改菜单 -->
    <MenuModifyDialog />
    <!-- 添加菜单 -->
    <CornerButton :icons="['/png/save.png']" :click-event-names="['showCreateDialog']" />
  </div>
</template>

<script setup lang="ts">
  import CornerButton from '/@/components/CornerButton/index.vue';
  import MenuModifyDialog from './components/MenuModifyDialog.vue';
  import MenuTable from './components/MenuTable.vue';


  
</script>

<style>
  .menu-management {
    width: 100%;
    height: 100%;
  }
</style>
