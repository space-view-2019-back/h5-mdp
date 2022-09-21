<template>
  <div>
    <div ref="minichartRef" class="w-full h-full chart"></div>
  </div>
</template>

<script lang="ts" setup>
  import { onMounted, ref, Ref } from 'vue';
  import type { EChartsOption } from 'echarts';
  import { useECharts } from '/@/hooks/web/useECharts';

  const minichartRef = ref<HTMLDivElement | null>(null);
  const { setOptions, getInstance } = useECharts(minichartRef as Ref<HTMLDivElement>);

  const option: EChartsOption = {
    title: {
      left: 'center',
    },
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b} : {c} ({d}%)',
    },
    legend: {
      left: 'center',
      top: 'bottom',
      data: ['rose1', 'rose2'],
    },
    series: [
      {
        name: 'Radius Mode',
        type: 'pie',
        radius: [4, 30],
        center: ['50%', '50%'],
        roseType: 'radius',
        itemStyle: {
          borderRadius: 5,
        },
        label: {
          show: false,
        },
        data: [
          { value: 40, name: 'rose 1' },
          { value: 33, name: 'rose 2' },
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
    width: 30%;
    height: 100px;
  }
</style>
