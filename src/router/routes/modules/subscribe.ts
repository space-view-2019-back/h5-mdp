import { AppRouteModule } from '/@/router/types';

import { LAYOUT } from '/@/router/constant';
import { t } from '/@/hooks/web/useI18n';

const router: AppRouteModule = {
  name: 'subscribe',
  path: '/subscribe',
  component: LAYOUT,
  redirect: '/subscribe/test',
  meta: {
    title: t('routes.subscribe.subscribe'),
    hideChildrenInMenu: true,
    orderNo: 3,
  },
  children: [
    {
      path: 'test',
      name: 'subscribe',
      component: () => import('/@/views/sys/about/index.vue'),
      meta: {
        title: t('routes.subscribe.subscribe'),
        hideMenu: true,
      },
    },
  ],
};

export default router;
