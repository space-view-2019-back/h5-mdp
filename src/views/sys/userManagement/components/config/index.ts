import { AllRoles } from '/@/api/sat-basic/model/RoleModel';

export const getStatusType = (status) => {
  switch (status) {
    case 0:
      return 'info';
    case 1:
      return 'success';
    case 2:
      return 'danger';
    default:
      break;
  }
};
export const getStatusLabel = (status) => {
  switch (status) {
    case 0:
      return '正常';
    case 1:
      return '新增';
    case 2:
      return '删除';
    default:
      break;
  }
};

export const roleTableConfig = {
  height: 420,
  loading: false,
  isShowStatus: true,
  tableData: [] as AllRoles[],
  getStatusType,
  getStatusLabel,
};
export const paramTableConfig = {
  height: 430,
  loading: false,
  tableData: [] as AllRoles[],
  isShowStatus: true,
  isShowEditStatus: () => false,
  getStatusType,
  getStatusLabel,
};
export const resourceTableConfig = {
  height: 430,
  refs: 'resourceRef',
  loading: false,
  tableData: [] as AllRoles[],
  isShowStatus: true,
  isShowEditStatus: () => false,
  getStatusType,
  getStatusLabel,
};
export const detailTableConfig = {
  height: 400,
  refs: 'detailsRef',
  loading: false,
  tableData: [] as AllRoles[],
  isShowStatus: true,
  isShowEditStatus: false,
  getStatusType: (status) => {
    switch (status) {
      case 0:
        return 'info';
      case 1:
        return '';
      case 2:
        return 'success';
      case 3:
        return 'danger';
      default:
        return '';
    }
  },
  getStatusLabel: (status) => {
    switch (status) {
      case 0:
        return '默认';
      case 1:
        return '未审批';
      case 2:
        return '通过';
      case 3:
        return '拒绝';
      default:
        return '未知';
    }
  },
};

/**
 * 获取申请种类
 * @param {1|2|3} applyType
 */
export const getApplyType = (applyType) => {
  switch (applyType) {
    case 1:
      return '角色申请';
    case 2:
      return '卫星/参数申请';
    case 3:
      return '资源申请';
    default:
      return '未知类型';
  }
};

export const getHandleType = (handleStatus) => {
  switch (handleStatus) {
    case 0:
      return '';
    case 1:
      return 'warning';
    case 2:
      return 'success';
    case 3:
      return 'danger';
    case 4:
      return 'info';
    default:
      return '-';
  }
};

/**
 * 获取审批结果
 * @param {0|1|2|3|4} handleStatus
 */
export const getHandleStatus = (handleStatus) => {
  switch (handleStatus) {
    case 0:
      return '审批中';
    case 1:
      return '部分同意';
    case 2:
      return '同意';
    case 3:
      return '拒绝';
    case 4:
      return '撤销';
    default:
      return '-';
  }
};

/**
 * 获取按钮风格
 */
export const getType = (row) => {
  switch (row.status) {
    case 0:
      return 'warning';
    case 1:
      return 'success';
    case 2:
      return 'info';
    case 3:
      return 'danger';
    default:
      return '';
  }
};

/**
 * 获取按钮状态
 */
export const getButtonStatus = (row) => {
  switch (row.status) {
    case 0:
      return '禁用';
    case 1:
      return '正常';
    case 2:
      return '审核中';
    case 3:
      return '风险';
    default:
      return '';
  }
};
