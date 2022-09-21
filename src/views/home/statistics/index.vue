<template>
  <div class="p-5">
    <div class="flex justify-between"> <Category /> <TotalCard /></div>
    <div class="mt-5">
      <LineCahrt />
    </div>
  </div>
</template>

<script lang="ts" setup>
  import Category from './components/category.vue';
  import TotalCard from './components/totalCart.vue';
  import LineCahrt from './components/lineChart.vue';
</script>

<style></style>
