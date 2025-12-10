import { createRouter, createWebHistory } from 'vue-router'

import Todo from '@/views/Todo.vue'
import Input from '@/views/Input.vue'
import Completed from '@/views/Completed.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Todo },
    { path: '/input', component: Input },
    { path: '/completed', component: Completed }
  ]
})

export default router
