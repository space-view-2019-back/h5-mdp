
import { getUserSourceListModel, getRoleAssignInfoModel, BasicModel } from './model/RoleModel';
import { ContentTypeEnum } from '/@/enums/httpEnum';
import { baseHttp } from '/@/utils/http/axios';

enum Api {
  getUserSourceList = '/basic/user/getUserSourceList',
  getRoleAssignInfo = '/basic/role/getRoleAssignInfo',
  toggleUserStatus = '/basic/user/changeUserStatus',
  userLogout = '/basic/user/userLogout',
  saveOrUpdate = '/basic/role/saveOrUpdate',
  getUserListByPage = '/basic/role/getRoleListByPage',
  removeEdition = '/basic/role/remove',
}


/**
 * 获取用户来源列表
 */
export const ApiGetUserSourceList = () =>
  baseHttp.post<getUserSourceListModel>({
    url: Api.getUserSourceList,
    headers: {
      'content-type': ContentTypeEnum.JSON,
    },
  });
/**
 * 强制注销用户
 */
export const ApiUserLogout = (userId) =>
  baseHttp.post<getUserSourceListModel>({
    url: Api.userLogout,
    data: { userId },
  });

/**
 * 添加或修改角色
 */
export const ApiSaveOrUpdate = (data) =>
  baseHttp.post<getUserSourceListModel>({
    url: Api.saveOrUpdate,
    data,
    headers: {
      'content-type': ContentTypeEnum.JSON,
    },
  });

/**
 * 获取所有用户的信息(id、用户名、昵称、部门、手机号、座机、email、状态、角色)
 */
export const ApiGetUserListByPage = (data) =>
  baseHttp.post<getUserSourceListModel>({
    url: Api.getUserListByPage,
    data,
    headers: {
      'content-type': ContentTypeEnum.JSON,
    },
  });

/**
 *  删除
 * @param messageId 用户已读的id
 */
export const ApiRemoveEdition = (id) =>
  baseHttp.post<getUserSourceListModel>({
    url: Api.removeEdition,
    data: { roleId: id },
  });


/**
 * 获取角色列表
 */
export const ApiGetRoleAssignInfo = (userId: string) =>
  baseHttp.get<BasicModel<getRoleAssignInfoModel>>({
    url: Api.getRoleAssignInfo,
    params: { userId },
  });
