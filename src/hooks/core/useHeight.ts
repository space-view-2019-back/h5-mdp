import { Ref, ref, onMounted, reactive, computed } from 'vue';

export interface attributeType {
  height: Ref;
  width: Ref;
}

const useGetElementHeight = (container: HTMLElement, parent?: boolean): Promise<attributeType> => {
  return new Promise((resolve) => {
    let height = ref(0);
    let width = ref(0);
    window.addEventListener('resize', function () {
      height.value = container.offsetHeight;
      width.value = container.offsetWidth;
    });

    setTimeout(() => {
      height.value = container.offsetHeight;
      width.value = container.offsetWidth;
    }, 0);
    // 处理全屏状态下高度无法继承
    if (parent && height.value < 500) {
      setTimeout(() => {
        height.value = document.querySelector('.vben-layout-content')?.offsetHeight - 40;
        resolve({ height, width });
      }, 0);
    } else {
      resolve({ height, width });
    }
  });
};

export default useGetElementHeight


// 返回主体剩余高度
export const useHeight = (containerId:string, selectId:string) => {
  const container = reactive<{ container: attributeType; select: attributeType }>({
    container: { height: ref(0), width: ref(0) },
    select: { height: ref(0), width: ref(0) },
  });
  onMounted(async () => {
    const dataTransmission = await useGetElementHeight(
      document.getElementById(containerId) as HTMLElement,
      true,
    );

    const select = await useGetElementHeight(
      document.getElementById(selectId) as HTMLElement,
    );
    container.container = dataTransmission;
    container.select = select;
  })

  return container
}