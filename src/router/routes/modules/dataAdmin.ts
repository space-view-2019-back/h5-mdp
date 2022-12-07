import { AppRouteModule } from '/@/router/types';
import { LAYOUT } from '/@/router/constant';

import { t } from '/@/hooks/web/useI18n';

const router: AppRouteModule = {
  path: '/dataAdmin',
  name: '数据管理',
  redirect: '/dataAdmin/auxiliarydata',
  meta: {
    title: t('routes.dataAdmin.dataAdmin'),
    orderNo: 2,
  },
  component: LAYOUT,

  children: [
    {
      path: 'auxiliarydata',
      name: 'auxiliarydata',
      component: () => import('/@/views/auxiliaryData/index.vue'),
      meta: {
        orderNo: 1,
        title: t('routes.dataAdmin.auxiliaryData'),
      },
    },
    {
      path: 'dataTransmissionData',
      name: 'dataTransmissionData',
      component: () => import('/@/views/dataTransmissionData/index.vue'),
      meta: {
        orderNo: 2,
        title: t('routes.dataAdmin.dataTransmissionData'),
      },
    },
    {
      path: 'productManagement',
      name: 'productManagement',
      component: () => import('/@/views/productManagement/index.vue'),
      meta: {
        orderNo: 2,
        title: t('routes.dataAdmin.productManagement'),
      },
    },
  ],
};

export default router;
