import { AppRouteModule } from '/@/router/types';

import { LAYOUT } from '/@/router/constant';
import { t } from '/@/hooks/web/useI18n';

const router: AppRouteModule = {
  path: '/setting',
  name: '',
  component: LAYOUT,
  redirect: '/setting/index',
  meta: {
    title: t('routes.setting.setting'),
    orderNo: 5,
  },
  children: [
    {
      name: 'settingPage',
      component: () => import('/@/views/setting/index.vue'),
      path: 'index',
      meta: {
        title: t('routes.setting.setting'),
      },
    },
    {
      name: 'usermanagement',
      component: () => import('/@/views/sys/userManagement/index.vue'),
      path: '/usermanagement',
      meta: {
        title: t('routes.setting.userManage'),
      },
    },
  ],
};

export default router;
