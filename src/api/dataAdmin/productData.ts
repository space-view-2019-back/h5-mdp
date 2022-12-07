import { baseHttp } from '/@/utils/http/axios';
import { Record } from '/@/api/dataAdmin/model';
import {
  BasicModel,
  getSatelliteListModel,
  getFileTypeListModel,
  getProductDataListModel,
  getProductDataDetailModel,
} from './model/index';
import { useGlobSetting } from '/@/hooks/setting';

enum Api {
  getSatelliteList = '/data-manage/taskData/getSatelliteList',
  getFileTypeList = '/data-manage/productData/getFileTypeList',
  getProductDataList = '/data-manage/productData/list',
  getDataTrans = '/data-manage/productData/getDataTrans',
  update = '/data-manage/productData/update',
  download = '/data-manage/taskData/download',
}

const globSetting = useGlobSetting();

// 文件下载
export const downloadUrl = globSetting.devUrl + Api.download;

// 获取卫星列表
export const getSatelliteListApi = () =>
  baseHttp.post<BasicModel<getSatelliteListModel[]>>({
    url: Api.getSatelliteList,
  });

// 获取文件类型列表
export const getFileTypeListApi = () =>
  baseHttp.post<BasicModel<getFileTypeListModel[]>>({
    url: Api.getFileTypeList,
  });

// 产品数据列表查询
export const getProductDataListApi = (data) =>
  baseHttp.post<BasicModel<getProductDataListModel>>({
    url: Api.getProductDataList,
    data,
    headers: {
      'Content-Type': 'application/json',
    },
  });

// 根据产品ID查询数传信息
export const getDataTransApi = (data) =>
  baseHttp.post<BasicModel<getProductDataDetailModel>>({
    url: Api.getDataTrans,
    data,
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
    },
  });

// 更新产品信息
export const updateApi = (data: Partial<Record>) =>
  baseHttp.post<BasicModel>({
    url: Api.update,
    data,
  });
