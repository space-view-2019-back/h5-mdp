import { AppRouteModule } from '/@/router/types';

import { LAYOUT } from '/@/router/constant';
import { t } from '/@/hooks/web/useI18n';

const router: AppRouteModule = {
  path: '/user',
  name: 'user',
  component: LAYOUT,
  redirect: '/user/test',
  meta: {
    title: t('routes.user.user'),
    hideChildrenInMenu: true,
    orderNo: 4,
  },
  children: [
    {
      name: 'userPage',
      component: () => import('/@/views/sys/about/index.vue'),
      path: 'test',
      meta: {
        title: t('routes.user.user'),
        hideMenu: true,
      },
    },
  ],
};

export default router;




