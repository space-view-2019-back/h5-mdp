
declare module 'pako' {
  const content: {

    /**
     * @uint8Array:  你需要解压的字符串 类型是Uint8Array
     * @options:  // 解压配置 to：解压成字符串
     */
    ungzip: (uint8Array:  string | ArrayBuffer | null, options: { to?: string }) => {};
  };
  export = content;
}
