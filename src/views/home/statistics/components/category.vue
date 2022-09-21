<template>
  <Card :style="{ height, width }">
    <div ref="chartRef" class="w-full h-full"></div>
  </Card>
</template>
<script lang="ts" setup>
  import { onMounted, ref, Ref } from 'vue';
  import type { EChartsOption } from 'echarts';
  import { Card } from 'ant-design-vue';
  import { useECharts } from '/@/hooks/web/useECharts';
  import { getNumberArr } from "../../hooks/index";
  import { basicProps } from './props';

  defineProps({
    ...basicProps,
  });
  const chartRef = ref<HTMLDivElement | null>(null);
  const { setOptions, getInstance } = useECharts(chartRef as Ref<HTMLDivElement>);

  const data = {
    fenzhong: [0, 1, 2, 3, 4, 5, 1],
    xiaoshi: [1, 1, 2, 1000, 2000, 2000, 1000, 1000, 4000, 1000, 1000],
    minutes: getNumberArr(60),
    hours: getNumberArr(24),
  };
  const option: EChartsOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
        label: {
          show: true,
        },
      },
    },
    calculable: true,
    legend: {
      data: ['分钟', '小时'],
      selectedMode: 'single',
    },
    grid: {
      top: '12%',
      left: '1%',
      right: '10%',
      containLabel: true,
    },
    xAxis: [
      {
        type: 'category',
        data: data.minutes,
      },
    ],
    yAxis: [
      {
        type: 'value',
        name: '每分钟',
      },
    ],
    series: [
      {
        name: '分钟',
        type: 'bar',
        data: data.fenzhong,
      },
      {
        name: '小时',
        type: 'bar',
        data: data.xiaoshi,
      },
    ],
  };

  const changeSelectItem = (obj: { name: string }) => {
    const { setOptions } = useECharts(chartRef as Ref<HTMLDivElement>);
    switch (obj.name) {
      case '小时':
        option.xAxis = [
          {
            type: 'category',
            data: data.hours,
          },
        ];
        option.yAxis = [
          {
            type: 'value',
            name: '每小时',
          },
        ];
        option.legend = {
          data: ['分钟', '小时'],
          selectedMode: 'single',
          selected: {
            小时: true,
            分钟: false,
          },
        };
        setOptions(option);
        break;

      case '分钟':
        option.xAxis = [
          {
            type: 'category',
            data: data.minutes,
          },
        ];
        option.yAxis = [
          {
            type: 'value',
            name: '每分钟',
          },
        ];
        option.legend = {
          data: ['分钟', '小时'],
          selectedMode: 'single',
          selected: {
            小时: false,
            分钟: true,
          },
        };
        setOptions(option);
        break;

      default:
        break;
    }
  };

  onMounted(() => {
    setOptions(option);
    const myChar = getInstance();
    myChar?.on('legendselectchanged', (obj: any) => changeSelectItem(obj));
  });
</script>

<style scoped lang="less">
  ::v-deep(.ant-card-body ){
    padding-bottom: 0;
    padding-right: 0;
    height: 115%;
  }
</style>
