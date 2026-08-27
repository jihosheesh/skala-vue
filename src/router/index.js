import { createRouter, createWebHistory } from 'vue-router'

// 앱 전체 라우터 설정: 각 경로와 그에 대응하는 화면 컴포넌트를 연결한다
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      // 메인 날씨 대시보드
      path: '/',
      name: 'weather-home',
      component: () => import('../views/WeatherHomeView.vue'),
    },
    {
      // 도시별 상세 날씨 정보 (cityId를 라우트 파라미터로 전달)
      path: '/weather/:cityId',
      name: 'weather-detail',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/WeatherDetailView.vue'),
    },
    {
      // 서비스 소개 페이지
      path: '/about',
      name: 'weather-about',
      component: () => import('../views/WeatherAboutView.vue'),
    },
    {
      // 주간 대기 리포트 페이지
      path: '/tips',
      name: 'weather-tips',
      component: () => import('../views/TipsView.vue'),
    },
    {
      // 위 경로들에 해당하지 않는 모든 경로 처리 (404)
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
    },
  ],
})

export default router
