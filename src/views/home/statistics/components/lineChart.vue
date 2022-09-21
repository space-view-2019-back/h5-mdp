<template>
  <div>
    <Card>
      <div ref="lineChart" class="w-full h-full chart"></div>
    </Card>
  </div>
</template>

<script lang="ts" setup>
  import { onMounted, ref, Ref } from 'vue';
  import { Card } from 'ant-design-vue';
  import type { EChartsOption } from 'echarts';
  import { getNumberArr, Getday } from '../../hooks/index';
  import { useECharts } from '/@/hooks/web/useECharts';

  const lineChart = ref<HTMLDivElement | null>(null);
  const { setOptions } = useECharts(lineChart as Ref<HTMLDivElement>);

  const option: EChartsOption = {
    title: {
      text: '当日数据接收与推送',
      left: 'center',
    },
    tooltip: {
      trigger: 'axis',
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: getNumberArr(Getday()),
    },
    yAxis: {
      type: 'value',
    },
    series: [
      {
        name: '当日数据接收XX',
        type: 'line',
        stack: 'Total',
        data: [120, 132, 101, 134, 90, 230, 210],
      },
      {
        name: '当日产出数据产品XX',
        type: 'line',
        stack: 'Total',
        data: [220, 182, 191, 234, 290, 330, 310],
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
    height: 470px;
  }
</style>
