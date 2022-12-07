import { useGlobSetting } from '/@/hooks/setting';
import { baseHttp } from '/@/utils/http/axios';
import {
  getDataListApiParams,
  getHandleRecordParams,
  getDataTransInfoParams,
  BasicModel,
  getSatelliteListModel,
  getFileTypeListModel,
  getTotalModel,
  getDataListApiModel,
  getHandleRecordModal,
  getDataTransInfoModal,
  getHandleRecordDetailModal,
} from './model/index';

// POST获取处理记录详情
enum Api {
  getSatelliteList = '/data-manage/taskData/getSatelliteList',
  getFileTypeList = '/data-manage/taskData/getFileTypeList',
  getTotal = '/data-manage/taskData/total',
  getList = '/data-manage/taskData/list',
  download = '/data-manage/taskData/download',
  getHandleRecord = '/data-manage/taskData/getHandleRecord',
  getDataTransInfo = '/data-manage/taskData/getDataTransInfo',
  getHandleRecordDetail = '/data-manage/taskData/getHandleRecordDetail',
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

/**
 * 任务数据统计
 * @param satelliteId? 卫星Id
 */
export const getTotalApi = (satelliteId: string) =>
  baseHttp.get<BasicModel<getTotalModel>>({
    url: `${Api.getTotal}?satelliteId=${satelliteId}`,
  });

/**
 * 任务数据列表查询
 * @param satelliteId 卫星Id
 * @param endTime 结束时间
 * @param handleStatusList 处理状态
 * @param parentId 上层ID
 * @param startTime 开始时间
 * @param type 数据类型
 */
export const getListApi = (data: getDataListApiParams) =>
  baseHttp.post<BasicModel<getDataListApiModel>>({
    url: Api.getList,
    data,
    headers: {
      'Content-Type': 'application/json',
    },
  });

/**
 * 获取处理记录
 * @param dataId 数据Id
 */
export const getHandleRecord = (data: getHandleRecordParams) =>
  baseHttp.post<BasicModel<getHandleRecordModal>>({
    url: Api.getHandleRecord,
    data,
  });

/**
 * 获取数传任务信息
 * @param periodNum 圈号
 * @param satelliteId 卫星ID
 */
export const getDataTransInfo = (data: getDataTransInfoParams) =>
  baseHttp.post<BasicModel<getDataTransInfoModal>>({
    url: Api.getDataTransInfo,
    data,
  });

/**
 * 获取处理记录详情
 * @param dataId 数据Id
 */
export const getHandleRecordDetail = (dataId: number | string) => {
  return baseHttp.post<BasicModel<getHandleRecordDetailModal>>({
    url: Api.getHandleRecordDetail,
    data: {
      dataId,
    },
  });
};
