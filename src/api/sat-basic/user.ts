


import { BasicModel, userSaveOrUpdateModel } from './model/userModel';
import { ContentTypeEnum } from '/@/enums/httpEnum';
import { baseHttp } from '/@/utils/http/axios';

enum Api {
  userSaveOrUpdate = '/basic/userInfo/saveOrUpdate',
  getUserListByPage = '/basic/userInfo/getUserListByPage'
}


/**
 * 用户添加修改
 */
 export const ApiUserSaveOrUpdate = (data) =>
 baseHttp.post<BasicModel<userSaveOrUpdateModel>>({
   url: Api.userSaveOrUpdate,
   headers: {
     'content-type': ContentTypeEnum.JSON,
   },
   data
 });

 /**
 * 用户列表
 */
  export const ApiGetUserListByPage = (data) =>
  baseHttp.post<BasicModel<userSaveOrUpdateModel>>({
    url: Api.getUserListByPage,
    headers: {
      'content-type': ContentTypeEnum.JSON,
    },
    data
  });