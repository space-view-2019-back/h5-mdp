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
