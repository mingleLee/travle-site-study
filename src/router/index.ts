import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import Booking from '@/views/Booking.vue'
import NotFound from '@/views/NotFound.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/booking/:id',
      name: 'booking',
      component: Booking
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFound
    }
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router

