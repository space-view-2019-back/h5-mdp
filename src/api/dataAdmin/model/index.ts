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

export interface BasicModel<T> {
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
}


export interface getDataListApiParams {
  satelliteId: string,
  endTime?: string,
  handleStatusList?: string,
  parentId?: string,
  startTime?: string,
  type?: string,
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
  dataId: string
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
  periodNum: string
  satelliteId: string
}
export interface getDataTransInfoModal {
  taskType: string,
  callUrl: string,
  error: boolean
}