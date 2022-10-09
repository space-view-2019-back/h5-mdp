import { useGlobSetting } from '/@/hooks/setting';
import { defHttp, baseHttp } from '/@/utils/http/axios';
import { GetAccountInfoModel, showDetailApiModel, getSelectVoApiModel, GetListApiModel } from './model/index';

enum Api {
  fileTotal = '/data-process/assistFile/total',
  download = '/data-process/assistFile/download',
  getSelectVo = '/data-process/assistFile/getSelectVo',
  getList = '/data-process/assistFile/list',
  showDetail = '/data-process/assistFile/showDetail',
}

const globSetting = useGlobSetting();

// 辅助文件数目统计
export const fileTotalApi = () =>
  baseHttp.post<GetAccountInfoModel>({
    url: Api.fileTotal,
  });

// 文件下载
export const downloadUrl = globSetting.devUrl + Api.download;

// 辅助文件类型列表
export const getSelectVoApi = () => baseHttp.get<getSelectVoApiModel>({ url: Api.getSelectVo });

// 辅助文件列表查询
export const getListApi = (data) => baseHttp.post<GetListApiModel>({ url: Api.getList, data });

// NCEP文件夹详情
export const showDetailApi = (data) =>
  baseHttp.post<showDetailApiModel>({
    url: Api.showDetail,
    data,
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
  });
