import { type } from 'os';

export interface GetAccountInfoModel {
  info: {
    size: number;
    sumSize: number;
  };
}

export interface getSelectVoApiModel {
  info: {
    srcSelect: [];
    typeSelect: [];
  };
}

export interface GetListApiModel {
  info: {
    records: [];
    total: number;
  };
}

export interface showDetailApiModel {
  info: [];
}

export interface BasicModel<T = any> {
  info: T;
  status: boolean;
  success: boolean;
}

export interface getSatelliteListModel {
  id: string;
  cnName: string;
}

export interface getFileTypeListModel {
  label: string;
  multiple: boolean;
  value: string;
}

export interface getTotalModel {
  failSize: string;
  handleSize: string;
  receiveSize: string;
  successSize: string;
  waitSize: string;
  waitReceiveSize: string;
}

export interface getDataListApiParams {
  satelliteId?: string;
  endTime?: string;
  handleStatusList?: string;
  parentId?: string;
  startTime?: string;
  type?: string;
  current?: number;
  size?: number;
}
export interface getDataListApiModel {
  records: [
    {
      id: string;
      insertTime: string;
      periodNum: number;
      satelliteId: string;
      status: number;
      type: string;
      updateTime: string;
      parentId: string;
    },
  ];
  total: number;
}

export interface getHandleRecordParams {
  dataId: string;
}

interface HandleRecordItem {
  children: {
    label: string;
    multiple: true;
    value: string;
    children: HandleRecordItem;
  };
}
export interface getHandleRecordModal {
  children: [
    {
      children: HandleRecordItem[];
      label: string;
      multiple: true;
      value: string;
    },
  ];
  label: string;
  multiple: boolean;
  value: string;
}

export interface getDataTransInfoParams {
  periodNum: string;
  satelliteId: string;
}
export interface getDataTransInfoModal {
  taskType: string;
  callUrl: string;
  error: boolean;
}
export interface getProductDataListModel {
  records: Record[];
  total: number;
  size: number;
  current: number;
  orders: any[];
  optimizeCountSql: boolean;
  hitCount: boolean;
  searchCount: boolean;
  pages: number;
}

export interface TaskLogList {
  description: string;
  groupId: number;
  handleConfig: string;
  id: number;
  insertTime: string;
  status: string;
  taskDataId: number;
}

export interface Record {
  dataEndTime: string;
  dataGeom: string;
  dataLevel: string;
  dataStartTime: string;
  dataType: string;
  ftpPath: string;
  groupId: number;
  id: number;
  insertTime: string;
  name: string;
  operationInfo: string;
  parentId: number;
  periodNum: number;
  remark: string;
  satelliteId: number;
  size: number;
  status: string;
  storageInfo: number;
  storageType: string;
  taskLogList: TaskLogList[];
  type: string;
  updateTime: string;
  loading?: boolean;
}

export interface getProductDataDetailModel {
  dataEndTime: string;
  dataGeom: string;
  dataLevel: string;
  dataStartTime: string;
  dataType: string;
  filePath: string;
  groupId: number;
  id: string;
  insertTime: string;
  name: string;
  operationInfo: string;
  parentId: number;
  periodNum: number;
  remark: string;
  satelliteId: number;
  size: number;
  status: string;
  storageInfo: number;
  storageType: string;
  taskLogList: TaskLogList[];
  type: string;
  updateTime: string;
}

export type LogList = {
  id: string;
  taskDataId: string;
  insertTime: string;
  description: string;
  status: number;
  groupId: string;
  operInfo: string;
};
export type DTLList = {
  id: string;
  name: string;
  size: string;
  type: string;
  dataType: number;
  filePath: string;
  insertTime: string;
  updateTime: string;
  status: number;
  storageType: number;
  periodNum: number;
  satelliteId: string;
  parentId: string;
  groupId: string;
  dataStartTime: string;
  dataEndTime: string;
};

export type getHandleRecordDetailModal = {
  logList: LogList[];
  dtlList: DTLList[];
};
