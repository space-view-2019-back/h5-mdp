import { AppRouteModule } from '/@/router/types';

import { LAYOUT } from '/@/router/constant';
import { t } from '/@/hooks/web/useI18n';

const router: AppRouteModule = {
  path: '/setting',
  name: '',
  component: LAYOUT,
  redirect: '/setting/index',
  meta: {
    hideChildrenInMenu: true,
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
        hideMenu: true,
      },
    },
  ],
};

export default router;
