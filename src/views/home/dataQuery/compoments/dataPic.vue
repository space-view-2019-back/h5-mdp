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
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b} : {c} ({d}%)',
    },
    series: [
      {
        name: '访问来源',
        type: 'pie',
        radius: '85%',
        center: ['50%', '50%'],
        data: [
          { value: 100, name: '直接访问' },
          { value: 300, name: '邮件营销' },
          { value: 600, name: '搜索引擎' },
        ],
        label: {
          show: true,
          formatter: (ietm: any) => {
            return `${ietm.name}${ (ietm.value / 1000 * 100).toFixed(1)}%`;
          },
        },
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
    height: 200px;
  }
</style>
