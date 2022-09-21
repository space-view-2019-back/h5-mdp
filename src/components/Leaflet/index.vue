<template>
  <div class="box">
    <a-button @click="CreateGeoJsonFun" class="btn" id="btn"> 导出数据 </a-button>
    <div id="map"></div>
  </div>
</template>

<script lang="ts" setup>
  import { onMounted, reactive } from 'vue';
  import L from 'leaflet';
  import '@geoman-io/leaflet-geoman-free';
  import '@geoman-io/leaflet-geoman-free/dist/leaflet-geoman.css';
  import { setGeoJSON, CreateGeoJson } from './hooks/geojson';
  import { someFeatures } from './hooks/data';

  let map: any = reactive({ app: {} });

  const init = () => {
    map.app = L.map('map', {
      center: [40.02404009136253, 116.50641060224784], // 地图中心
      zoom: 3, //缩放比列
      zoomControl: true, //禁用 + - 按钮
      doubleClickZoom: true, // 禁用双击放大
      attributionControl: false, // 添加右下角leaflet标识
      minZoom: 3,
      maxZoom: 18,
    });
    // L.Icon.Default.imagePath = `https://www.baidu.com/img/flexible/logo/pc/peak-result.png`;
    L.Icon.Default.imagePath = '/src/views/setting/';

    L.tileLayer(
      'http://webrd01.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=7&x={x}&y={y}&z={z}',
    ).addTo(map.app);

    map.app.pm.addControls({
      position: 'topleft',
      drawPolygon: true, // 添加绘制多边形
      drawMarker: true, //添加按钮以绘制标记
      drawCircleMarker: true, //添加按钮以绘制圆形标记
      drawPolyline: true, //添加按钮绘制线条
      drawRectangle: true, //添加按钮绘制矩形
      drawCircle: true, //  添加按钮绘制圆圈
      editMode: true, //  添加按钮编辑多边形
      dragMode: true, //   添加按钮拖动多边形
      cutPolygon: true, // 添加一个按钮以删除图层里面的部分内容
      removalMode: true, // 清除图层
    });

    map.app.pm.setPathOptions({
      color: 'blue',
      fillColor: 'pink',
      fillOpacity: 0.4,
    });

    map.app.pm.setLang('zh');

    // setGeoJSON(map.app, someFeatures);

  };

  const CreateGeoJsonFun = () => {
    console.log(CreateGeoJson(map.app), 111);
  };

  onMounted(() => {
    init();

    console.log(map.pm);
  });
</script>

<style lang="less" scoped>
  .box {
    width: 100%;
    height: 100%;
    #map {
      width: 100%;
      height: 100%;
    }
  }
  .btn {
    position: absolute;
    top: 100px;
    left: 50px;
    z-index: 5;
  }
</style>
