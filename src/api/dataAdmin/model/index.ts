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
