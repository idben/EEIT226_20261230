import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import Test01View from '@/views/Test01View.vue'
import Test02View from '@/views/Test02View.vue'
import Test03View from '@/views/Test03View.vue'
import Test04View from '@/views/Test04View.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/test01',
      name: 'test01',
      component: Test01View
    },
    {
      path: '/test02',
      name: 'test02',
      component: Test02View
    },
    {
      path: '/test03',
      name: 'test03',
      component: Test03View
    },
    {
      path: '/test04',
      name: 'test04',
      component: Test04View
    }
  ],
})

export default router
