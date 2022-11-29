export interface BasicModel<T> {
  data: {
    info: T;
    status: boolean;
    success: boolean;
    gzipped?: boolean;
  };
}

export interface getUserSourceListModel {}

export type AllRoles = {
  customized: boolean;
  editStatus: number;
  id: string;
  name: string;
  required: boolean;
  status: number;
  checked?: boolean;
};
export interface getRoleAssignInfoModel {
  allRoles: AllRoles[];
  assignRoles: [];
}
