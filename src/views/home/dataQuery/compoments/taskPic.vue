<template>
  <div class="task-echar">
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
      text: '90%',
      left: 'center',
      top: 'center',
      textStyle: {
        color: '#1890fe',
      },
    },
    series: [
      {
        type: 'pie',
        //环形显示饼状图，实际上显示的是50-80之间的部分
        //上限不建议设置为100，echarts自带动画效果，设置为100动画效果很丑
        radius: ['50%', '80%'],
        center: ['50%', '50%'],
        data: [
          //itemSyle是单项的背景颜色设置。
          { value: 10, name: '未接收 X 圈次', itemStyle: { color: '#ffae00' } },
          { value: 90, name: '已接收 X 圈次', itemStyle: { color: '#29cc00' } },
        ],

        itemStyle: {
          //设置的是每项之间的留白
          borderWidth: 1,
          borderColor: '#fff',
        },
      },
    ],
  };

  onMounted(() => {
    setOptions(option);
  });
</script>

<style lang="less" scoped>
  .task-echar {
    position: relative;
    .title {
      font-size: 20px;
      user-select: none;
      border: 1px solid red;
    }
    .chart {
      padding-top: 10px;
      width: 100%;
      height: 200px;
    }
  }
</style>
