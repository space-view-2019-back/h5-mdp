export default {
  sleep(time: string | number | undefined) {
    return new Promise((resolve) => setTimeout(resolve, time));
  },
};
