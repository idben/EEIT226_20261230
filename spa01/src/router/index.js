import { createRouter, createWebHashHistory, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import NewsView from '@/views/NewsView.vue'
import ArticleView from '@/views/ArticleView.vue'
import NotFoundView from '@/views/NotFoundView.vue'
import EditView from '@/views/EditView.vue'
import NavTestView from '@/views/NavTestView.vue'
import ExamView from '@/views/ExamView.vue'
import UserView from '@/views/UserView.vue'
import UserProfileView from '@/views/UserProfileView.vue'
import UserPostsView from '@/views/UserPostsView.vue'
import UserSettingsView from '@/views/UserSettingsView.vue'
import AdminView from '@/views/AdminView.vue'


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
      path: '/news',
      name: 'news',
      component: NewsView,
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('../views/ContactView.vue'),
    },
    {
      path: '/article/:id',
      name: 'article',
      component: ArticleView,
    },
    {
      path: '/exam/:sub/:ch',
      name: 'exam',
      component: ExamView,
    },
    {
      path: '/edit',
      name: 'edit',
      component: EditView,
    },
    {
      path: '/nav-test',
      name: 'navtest',
      component: NavTestView,
    },
    {
      path: '/user',
      component: UserView,
      children: [
        {
          path: '',
          component: UserProfileView
        },
        {
          path: 'posts',
          component: UserPostsView
        },
        {
          path: 'settings',
          component: UserSettingsView
        }
      ]
    },
    {
      path: '/admin',
      component: AdminView,
      beforeEnter: () => {
        const isAdmin = localStorage.getItem('isAdmin')
        console.log(isAdmin, typeof isAdmin);
        if(!isAdmin){
          alert('沒有權限!!')
          // return false // 停在當前面
          // 轉跳到指定頁
          // return '/about'
          return {name: 'edit'}
        }
        // localStorage.setItem(key, value)
        // localStorage.clear()
        // localStorage.removeItem(key)
      }
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'notfound',
      component: NotFoundView,
    }, 
  ],
})

export default router
