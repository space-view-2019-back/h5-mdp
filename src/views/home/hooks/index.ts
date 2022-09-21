// 生成x轴时间刻度
export const getNumberArr = (length: number): number[] => {
  const arr: number[] = [];
  for (let i = 1; i <= length; i++) {
    arr.push(i);
  }
  return arr;
};

// 获取当月天数
export const Getday = (): number => {
  let d = new Date();
  //所以这里月份给他加一
  let data = new Date(d.getFullYear(), d.getMonth() + 1, 0);
  let day = data.getDate();
  return day;
};
