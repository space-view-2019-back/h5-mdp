import { AppRouteModule } from '/@/router/types';
import { LAYOUT } from '/@/router/constant';

import { t } from '/@/hooks/web/useI18n';

const router: AppRouteModule = {
  path: '/dataAdmin',
  name: '数据管理',
  redirect: '/dataAdmin/index',
  meta: {
    hideChildrenInMenu: true,
    title: t('routes.dataAdmin.dataAdmin'),
    orderNo: 2,
  },
  component: LAYOUT,

  children: [
    {
      path: 'index',
      name: 'dataAdminPage',
      component: () => import('/@/views/dashboard/analysis/index.vue'),
      meta: {
        title: t('routes.dataAdmin.dataAdmin'),
        hideMenu: true,
      },
    },
  ],
};

export default router;
