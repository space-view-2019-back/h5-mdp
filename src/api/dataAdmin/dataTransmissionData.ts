import { baseHttp } from '/@/utils/http/axios';
import {
  BasicModel,
  getSatelliteListModel,
  getFileTypeListModel,
  getTotalModel,
} from './model/index';

enum Api {
  getSatelliteList = '/data-process/taskData/getSatelliteList',
  getFileTypeList = '/data-process/taskData/getFileTypeList',
  getTotal = '/data-process/taskData/total',
  getList = '/data-process/taskData/list',
}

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

// 任务数据统计
export const getTotalApi = (params) =>
  baseHttp.get<BasicModel<getTotalModel>>({
    url: Api.getTotal,
    params,
  });

// 任务数据列表查询
export const getListApi = (data) =>
  baseHttp.post<BasicModel<any>>({
    url: Api.getList,
    data,
  });
