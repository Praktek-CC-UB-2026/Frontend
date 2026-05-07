import { createRouter, createWebHistory } from 'vue-router'
import auth from '../services/auth'

import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import TaskList from '../views/TaskList.vue'

const routes = [
  {
    path: '/',
    redirect: '/tasks'
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { guest: true }
  },
  {
    path: '/register',
    name: 'Register',
    component: Register,
    meta: { guest: true }
  },
  {
    path: '/tasks',
    name: 'Tasks',
    component: TaskList,
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach(function (to, from, next) {
  if (to.meta.requiresAuth && !auth.isAuthenticated()) {
    next({ name: 'Login' })
  } else if (to.meta.guest && auth.isAuthenticated()) {
    next({ name: 'Tasks' })
  } else {
    next()
  }
})

export default router
