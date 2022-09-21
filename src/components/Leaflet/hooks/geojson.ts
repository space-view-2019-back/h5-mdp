import L, { Map } from 'leaflet';

import { myStyle } from './data';

// 渲染GeoJSON数据方法
export const setGeoJSON = (map: Map, options) => {
  const layerGeo = L.geoJSON(options, {
    style: myStyle,
  }).addTo(map);
  // 添加点击事件
  layerGeo.on('click', function (e) {
    console.log(e.layer.feature.properties.name); // 当前点击的物体的名称
  });
};

// 生成geojson数据
export const CreateGeoJson = (map: Map) => {
  const layerArray = [];
  // 遍历地图的图层
  map.eachLayer(function (layer: any) {
    if (layer.pm != 'undefined' && layer.pm != null && layer.pm != '') {
      if (layer.pm._enabled == false && layer.pm.options.draggable == true) {
        layerArray.push(layer);
      }
    }
  });

  const geojson: any = L.layerGroup(layerArray).toGeoJSON();


  for (let n = 0; n < geojson.features.length; n++) {
    const nowJson = JSON.stringify(geojson.features[n]);
    for (let m = n + 1; m < geojson.features.length; m++) {
      const nextJson = JSON.stringify(geojson.features[m]);
      if (nowJson == nextJson) {
        geojson.features.splice(n, 1);
      }
    }
  }
  return geojson;
};
