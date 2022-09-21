<template>
  <div class="mt-5">
    <Card
      size="small"
      :loading="loading"
      :title="cartData.title"
      style="width: 100%"
      :canExpan="false"
      id="card"
    >
      <template #extra>
        <Tag :color="cartData.color">{{ cartData.action }}</Tag>
      </template>

      <div v-for="(row, index) in slotProcessArr.list" :key="index">
        <div class="row" :class="{ rowBack: index && (index + 1) % 2 === 0 }">
          <div
            class="process-item ml-8"
            v-for="(item, itemIndex) in row"
            :key="itemIndex"
            :class="{ 'process-item-none': item.none }"
          >
            <div class="content">
              {{ item.index }}

              <div class="pointBox" :class="getClassPoint(item)" v-if="!item.nonePoint">
                <div
                  class="point"
                  :class="{ s: index === 0 && itemIndex === 0, t: index === 0 && itemIndex === 1 }"
                />
                <span class="text">12346</span>
              </div>
            </div>
          </div>

          <!-- <div class="process-item ml-8" v-if="index === slotProcessArr.length - 1"></div> -->
        </div>
      </div>
    </Card>
  </div>
</template>

<script lang="ts" setup>
  import { Card, Tag } from 'ant-design-vue';
  import { ref, onMounted, reactive } from 'vue';

  interface ProcessType {
    point: Boolean; // 箭头指向 左、右
    isButtom: Boolean; // 箭头指向 是否向下
    index: number; // 节点序号
    nonePoint?: Boolean; // 是否隐藏箭头
    title: string; // 节点内容
    none?: Boolean; // 节点是否展示
  }

  const loading = ref(false);
  const cartData = ref({
    title: '当日任务数',
    color: 'purple',
    action: '总',
  });
  const processArr = ref([
    { title: 'Test' },
    { title: 'Test' },
    { title: 'Test' },
    { title: 'Test' },
    { title: 'Test' },
    { title: 'Test' },
    { title: 'Test' },
    { title: 'Test' },
  
  ]);

  let slotProcessArr = reactive<{ list: ProcessType[][] }>({ list: [[]] }); // 二维数组

  // 获取箭头指向 返回类名
  const getClassPoint = (item: ProcessType): string | undefined => {
    if (item.isButtom) {
      return 'buttom';
    }
    if (!item.point) {
      return 'left';
    }
  };

  const sortProcessFun = (): void => {
    slotProcessArr.list = [[]];
    const cardId = document.getElementById('card') as HTMLElement;
    const itemWidth = 380;
    const base = Math.floor(cardId.clientWidth / itemWidth);
    if (base === 1) slotProcessArr.list = [];

    let flag = true;
    let arrIndex = 0;
    processArr.value.forEach((item, index) => {
      // 只能放置一个的情况
      if (base === 1) {
        const currentData: ProcessType = {
          ...item,
          point: flag,
          isButtom: true,
          index,
          nonePoint: index === processArr.value.length - 1,
        };
        slotProcessArr.list.push([currentData]);
        arrIndex += 1;
        return;
      }

      // 往左排一次 往右排一次
      if (index && index % base === 0) {
        flag = !flag;
        const currentData: ProcessType = { ...item, point: flag, isButtom: false, index };
        slotProcessArr.list.push([currentData]);
        arrIndex += 1;
      } else {
        const currentData: ProcessType = {
          ...item,
          point: flag,
          isButtom: Boolean(index) && (index + 1) % base === 0,
          index,
        };
        slotProcessArr.list[arrIndex].push(currentData);
      }
    });

    if (base !== 1) {
      // 去除最后的箭头
      slotProcessArr.list[arrIndex][slotProcessArr.list[arrIndex].length - 1].nonePoint = true;
      // 余数 要加空盒子排序 显得整齐
      const remainder = Math.ceil(slotProcessArr.list[arrIndex].length % base);
      if (remainder) {
        for (let i = 0; i < base - remainder; i++) {
          slotProcessArr.list[arrIndex].push({
            none: true,
            title: '',
            point: false,
            isButtom: false,
            index: 0,
          });
        }
      }
    }
  };

  onMounted(() => {
    sortProcessFun();
    window.onresize = () => requestAnimationFrame(sortProcessFun);
  });
</script>

<style lang="less" scoped>
  // 默认箭头颜色
  @pointColor: #ebebeb;
  // 已完成箭头颜色
  @pointColorSuccess: #67c23a;
  // 进行中箭头颜色
  @pointColorProgress: #409eff;

  ::v-deep(.process-item) {
    margin: 0 0px 35px;
    display: inline-block;
    max-width: 33.33%;
    min-width: 260px;
    min-height: 200px;
    line-height: 200px;
    text-align: center;
    .content {
      display: inline-block;
      position: relative;
      padding: 20px;
      min-width: 120px;
      min-height: 100px;
      line-height: 20px;
      // transform: translate(1050%, -50%);
      border-radius: 4px;
      background-color: #c7ecff;

      .pointBox {
        position: absolute;
        top: 50%;
        right: 0;
        transform: translate(150%, -50%);
      }

      .point {
        // left: 50%;
        width: 140px;
        height: 5px;
        border: 0;
        background-color: @pointColor;

        &::before {
          content: '';
          position: absolute;
          top: 0;
          right: -23px;
          display: block;
          width: 0;
          height: 0;
          transform-origin: right top;
          transform: translate(0px, -50% + 9);
          border: 12px solid transparent;
          border-left-color: @pointColor;
        }
      }
      .text {
        display: block;
        transform-origin: center;
        text-align: center;
        transform: translate(0%, -140%);
      }
      .buttom {
        height: 1;
        transform-origin: left;
        transform: rotate(90deg) translate(66%, -80%);

        .point {
          width: 90px;
        }
        .text {
          transform: rotate(-90deg) translateX(40%);
        }
      }

      .top {
        transform-origin: left top;
        transform: rotate(-90deg) translate(70%, -50%);
        .text {
          transform: rotate(90deg) translateX(-12%);
        }
      }
      .left {
        transform-origin: left top;
        transform: rotate(180deg) translate(35%, -50%);
        .text {
          transform: rotate(180deg) translateY(-50%);
        }
      }

      .t {
        background-color: @pointColorProgress;
        animation: twinkling 2s ease-in-out infinite;

        &::before {
          border-left-color: @pointColorProgress;
          animation: twinklingBefore 2s ease-in-out infinite;
        }
      }

      .s {
        background-color: @pointColorSuccess;

        &::before {
          border-left-color: @pointColorSuccess;
        }
      }
    }
  }

  ::v-deep(.process-item-none) {
    opacity: 0;
  }

  ::v-deep(.row) {
    display: flex;
    justify-content: space-around;
  }

  ::v-deep(.rowBack) {
    display: flex;
    width: 100%;
    flex-direction: row-reverse;
  }

  @keyframes twinkling {
    0% {
      opacity: 0.3;
    }

    50% {
      opacity: 1;
    }

    100% {
      opacity: 0.3;
    }
  }

  @keyframes twinklingBefore {
    0% {
      opacity: 0.8;
    }

    50% {
      opacity: 1;
    }

    100% {
      opacity: 0.8;
    }
  }
</style>
