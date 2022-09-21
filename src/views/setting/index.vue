<template>
  <div class="box">
    <Leaflet class="Leaflet" />

    <!-- <Earth class="Earth" /> -->
  </div>
</template>

<script lang="ts" setup>
  import Leaflet from '/@/components/Leaflet/index.vue';
  import Earth from '/@/components/earth/index.vue';

</script>

<style lang="less" scoped>
  .box {
    display: flex;
    flex-wrap: wrap;
    height: 100%;
    .Earth,
    .Leaflet {
      flex: 1;
      height: 100%;
    }
  }
</style>

