import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('@/views/ProjectList.vue') },
  { path: '/editor/:id?', name: 'editor', component: () => import('@/views/Editor.vue') },
  { path: '/preview/:id', name: 'preview', component: () => import('@/views/Preview.vue') }
]

export default createRouter({ history: createWebHistory(), routes })
