import { defineStore } from 'pinia';
import { store } from '/@/store';
import type { Map, GeoJSON, TileLayer } from 'leaflet';

interface UserState {
  checkedDataBag: string[];
  checkedImageKeys: string[];
  checkedJsonLayerObjs: {
    [key: string]: GeoJSON;
  };
  jsonLayerObjs: {
    [key: string]: GeoJSON;
  };
  map: Nullable<Map>;
  markersCanvas: any, //海量点图层
  wmsLayers: {
    [key: string]: TileLayer.WMS;
  };
}

export const useDataStore = defineStore({
  id: 'app-data-manage',
  state: (): UserState => ({
    checkedDataBag: [], //选中的数据包的key值
    checkedImageKeys: [], //选中的key值,初始值为全不选
    jsonLayerObjs: {}, //添加到leaflet中的影像轮廓图层对象
    checkedJsonLayerObjs: {}, //添加到leaflet中的影像轮廓图层对象
    map: null, //leaflet地图实例
    markersCanvas: null, //海量点图层
    wmsLayers: {}, //wms图层
  }),
  getters: {
    getCheckedImageKeys(): string[] {
      return this.checkedImageKeys || [];
    },
    getCheckedDataBag(): string[] {
      return this.checkedDataBag;
    },
    getWmsLayers(): {} {
      return this.wmsLayers;
    },
  },
  actions: {
    setInitQuery() {
      this.checkedImageKeys = [];
      this.jsonLayerObjs = {};
      this.wmsLayers = {};
    },
    setCheckedDataBag(value: string[]) {
      this.checkedDataBag = value;
    },
    setCheckedImageKeys(value: []) {
      this.checkedImageKeys = value;
    },
    addCheckedImageKeyOrNot(value: string) {
      const index = this.checkedImageKeys.indexOf(value);
      if (index === -1) {
        this.checkedImageKeys.push(value);
      } else {
        this.checkedImageKeys.splice(index, 1);
      }
    },
    setJsonLayerObjs(value: {}) {
      this.jsonLayerObjs = value;
    },
    addCheckedJsonLayerObjs(value: { key: string; val: GeoJSON }) {
      this.checkedJsonLayerObjs[value.key] = value.val;
    },
    addWmsLayers(key: string, value: TileLayer.WMS) {
      this.wmsLayers[key] = value;
    },
    setMap(value: Map) {
      this.map = value;
    },
    setMarkersCanvas(value: any) {
      this.markersCanvas = value;
    },
  },
});

// Need to be used outside the setup
export function useUserStoreWithOut() {
  return useDataStore(store);
}
