

import * as geojson from 'geojson';

type someFeature =
  | geojson.FeatureCollection<geojson.GeometryObject, any>
  | geojson.Feature<geojson.MultiPoint, any>
  | geojson.GeometryCollection;


// geojson数据
const someFeatures: someFeature[] = [
  {
    type: 'FeatureCollection', // GeoJSON对象必须有个type属性，这里值是 特征集合
    features: [
      {
        type: 'Feature', // Feature<Point>
        geometry: { type: 'Point', coordinates: [102.0, 0.5] }, // Geometry<Point>
        properties: { prop0: 'value0' },
      },
      {
        type: 'Feature', // 线数据
        geometry: {
          type: 'LineString',
          coordinates: [
            [102.0, 0.0],
            [103.0, 1.0],
            [104.0, 0.0],
            [105.0, 1.0],
          ],
        },
        properties: {
          prop0: 'value0',
          prop1: 0.0,
        },
      },
      {
        type: 'Feature',
        geometry: {
          type: 'Polygon', // 多边形数据
          coordinates: [
            [
              [100.0, 0.0],
              [101.0, 0.0],
              [101.0, 1.0],
              [100.0, 1.0],
              [100.0, 0.0],
            ],
          ],
        },
        properties: {
          prop0: 'value0',
          prop1: { this: 'that' },
        },
      },
    ],
  },
];



const myStyle = {
  color: '#00f',
  weight: 3,
  opacity: 0.5,
};



export { someFeatures, myStyle }