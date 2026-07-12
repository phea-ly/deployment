// router/index.js — Vue Router configuration
// Defines which component to show for each URL path.

import { createRouter, createWebHistory } from 'vue-router'
import UsersView from '../views/UsersView.vue'

const routes = [
  {
    path: '/',
    redirect: '/users',  // Redirect root to the users page
  },
  {
    path: '/users',
    name: 'Users',
    component: UsersView,
    // meta can store extra info like page title
    meta: { title: 'User Management' },
  },
]

const router = createRouter({
  // createWebHistory uses the HTML5 History API (clean URLs without #)
  history: createWebHistory(),
  routes,
})

// Update the browser tab title on each route change
router.afterEach((to) => {
  document.title = to.meta.title || 'User Management'
})

export default router
