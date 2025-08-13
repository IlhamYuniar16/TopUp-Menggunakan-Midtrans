import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../view/homepage.vue')
    },
    {
      path: '/payment-mobile-legends',
      name: 'payment',
      component: () => import('../view/payment.vue')
    },
    {
      path: '/payment-mobile-legends-irit',
      name: 'payment',
      component: () => import('../view/payment-ml-irit.vue')
    },
  ],
})

export default router
