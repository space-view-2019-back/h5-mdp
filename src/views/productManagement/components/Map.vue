<template>
  <div id="map">
    <div class="lnglat" v-show="lng">
      <span>{{ lat }}</span>
      <span>{{ lng }}</span>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import { ref, onMounted } from 'vue';
  import * as L from 'leaflet';
  import { Map, TileLayer, LatLng } from 'leaflet';
  import 'leaflet/dist/leaflet.css';
  import { useDataStore } from '/@/store/modules/productManagement';
  const dataStore = useDataStore();
  let map: Map | null = null;
  const lng = ref<string>('');
  const lat = ref<string>('');
  const TDTLayer: TileLayer = L.tileLayer(
    'https://t5.tianditu.gov.cn/DataServer?T=vec_w&x={x}&y={y}&l={z}&tk=d5bfee021b7bd548a4c24cd3fe22031c', //T=vec_w矢量
  );
  const TDTLabel: TileLayer = L.tileLayer(
    'https://t5.tianditu.gov.cn/DataServer?T=cva_w&x={x}&y={y}&l={z}&tk=d5bfee021b7bd548a4c24cd3fe22031c', //T=cva_w注记
  );
  //初始化地图
  const initMap = () => {
    map = new Map('map', {
      center: [0, 20], // 地图中心
      zoom: 2, //缩放比列
      maxZoom: 20,
      minZoom: 1,
      layers: [TDTLayer, TDTLabel],
      zoomControl: true, //不禁用 + - 按钮
      doubleClickZoom: false, // 禁用双击放大
      attributionControl: false, // 移除右下角leaflet标识
    });
    L.control.scale().addTo(map);
    getLonlat();
    dataStore.setMap(map);
  };

  // 初始化canvas图层
  const initMarkersCanvas = () => {
    let markersCanvas = new L.MarkersCanvas();
    markersCanvas.addTo(map);
    markersCanvas.clear();
    dataStore.setMarkersCanvas(markersCanvas);
  };

  //获取经纬度
  function getLonlat() {
    map?.on('mousemove', (e: { latlng: LatLng }) => {
      lng.value =
        e.latlng.lng > 0 ? e.latlng.lng.toFixed(4) + '° E' : -e.latlng.lng.toFixed(4) + '° W';
      lat.value =
        e.latlng.lat > 0 ? e.latlng.lat.toFixed(4) + '° N' : -e.latlng.lat.toFixed(4) + '° S';
    });
  }
  onMounted(() => {
    initMap();
    initMarkersCanvas();
  });
</script>

<style lang="less" scoped>
  #map {
    width: 100%;
    height: 100%;
    z-index: 1;
    .lnglat {
      position: absolute;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      bottom: 5px;
      right: 4px;
      z-index: 999;
      color: #fff;
      padding: 2px 6px;
      background-color: #0960bd;
      border-radius: 0px;
    }
  }
</style>
