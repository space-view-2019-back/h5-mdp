import { AppRouteModule } from '/@/router/types';
import { LAYOUT } from '/@/router/constant';
import { t } from '/@/hooks/web/useI18n';

const router: AppRouteModule = {
  path: '/home',
  name: 'home',
  component: LAYOUT,
  redirect: '/home/statistics',
  meta: {
    orderNo: 1,
    title: t('routes.home.home'),
    icon: 'ion:grid-outline',
  },
  children: [
    {
      path: 'statistics',
      name: 'homePage',
      component: () => import('/@/views/home/statistics/index.vue'),
      meta: {
        orderNo: 1,
        title: t('routes.home.statistics'),
      },
    },
    {
      path: 'dataquery',
      name: 'dataqueryPage',
      component: () => import('/@/views/home/dataQuery/index.vue'),
      meta: {
        orderNo: 2,
        title: t('routes.home.dataquery'),
      },
    },
  ],
};

export default router;
