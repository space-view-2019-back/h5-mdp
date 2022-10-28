import * as L from 'leaflet';
import type { Map } from 'leaflet';
import { computed, ref, toRaw } from 'vue';
import { useDataStore } from '/@/store/modules/productManagement';
import shipPath from '/@/assets/images/ship-direction70.png';

const dataStore = useDataStore();
const map = computed(() => dataStore.map);
const markersCanvas = computed(() => dataStore.markersCanvas);

export const useMarkerCanvas = () => {
  const drawLayersArr = ref<any[]>([]);

  // 添加船舶
  const addShip = (shipArr: any[]) => {
    let icon = L.icon({
      iconUrl: shipPath,
      iconSize: [20, 32],
      iconAnchor: [10, 0],
    });
    let markers: any[] = [];
    for (var i = 0; i < shipArr.length; i++) {
      let latlng = L.latLng(shipArr[i].lat, shipArr[i].lng);
      let marker = L.marker(latlng, {
        icon,
      }).bindPopup(shipArr[i].name);
      // marker.on('click', () => {
      //   marker.setPopupContent('测试popup');
      // });
      markers.push(marker);
    }
    toRaw(markersCanvas.value).addMarkers(markers);
    let bounds = toRaw(markersCanvas.value).getBounds();
    toRaw(map.value)?.fitBounds(bounds, {
      maxZoom: 10,
      animate: true,
    });
  };

  // 删除船舶
  const clearShip = () => {
    toRaw(markersCanvas.value)?.clear();
  };

  // 画多边形
  const drawPolygon = () => {
    let randomNum = Math.random() * 10;
    let latlngs: any = [
      [58 + randomNum, 28 + randomNum],
      [63 + randomNum, 28 + randomNum],
      [63 + randomNum, 32 + randomNum],
      [58 + randomNum, 32 + randomNum],
    ];
    let polygon = L.polygon(latlngs, { color: 'blue' }).addTo(toRaw(map.value) as Map);
    drawLayersArr.value.push(polygon);
    // map.value?.fitBounds(polygon.getBounds());
  };

  // 清除绘制图形
  const clearDrawLayer = () => {
    drawLayersArr.value.forEach((e: any) => {
      e.remove();
    });
  };

  return {
    addShip,
    clearShip,
    drawPolygon,
    clearDrawLayer,
  };
};
