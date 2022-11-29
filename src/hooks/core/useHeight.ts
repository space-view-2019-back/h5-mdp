import { Ref, ref } from 'vue';

export interface attributeType {
  height: Ref;
  width: Ref;
}

export default (container: HTMLElement, parent?: boolean): Promise<attributeType> => {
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
