<template>
  <div>
    <div ref="analysisRef" class="w-full h-full chart"></div>
  </div>
</template>

<script setup lang="ts">
  import { onMounted, ref, Ref } from 'vue';
  import type { EChartsOption } from 'echarts';
  import { useECharts } from '/@/hooks/web/useECharts';

  const analysisRef = ref<HTMLElement | null>(null);

  const { setOptions, getInstance } = useECharts(analysisRef as Ref<HTMLDivElement>);

  const option: EChartsOption = {
    legend: {
      data: ['Allocated', 'Actual'],
      type: 'scroll',
      orient: 'vertical',
      right: 10,
      top: 20,
      bottom: 20,
    },
    radar: {
      // shape: 'circle',
      indicator: [
        { name: 'Sales', max: 6500 },
        { name: 'Administration', max: 16000 },
        { name: 'Information Technology', max: 30000 },
        { name: 'Customer Support', max: 38000 },
        { name: 'Development', max: 52000 },
        { name: 'Marketing', max: 25000 },
      ],
    },
    series: [
      {
        name: 'Budget vs spending',
        type: 'radar',
        data: [
          {
            value: [4200, 3000, 20000, 35000, 50000, 18000],
            name: 'Allocated',
          },
          {
            value: [5000, 14000, 28000, 26000, 42000, 21000],
            name: 'Actual',
          },
        ],
      },
    ],
  };

  onMounted(() => {
    setOptions(option);
  });
</script>

<style lang="less" scoped>
  .chart {
    position: relative;
    width: 100%;
    height: 220px;
  }
</style>
