import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: () => import('../components/Home.vue')
    },
    {
      path: '/voice-recognition',
      name: 'VoiceRecognition',
      component: () => import('../components/VoiceRecognition.vue')
    },
    {
      path: '/gallery',
      name: 'Gallery',
      component: () => import('../components/Gallery.vue')
    },
    {
      path: '/cover-selection',
      name: 'CoverSelection',
      component: () => import('../components/CoverSelection.vue')
    },
    {
      path: '/submit',
      name: 'Submit',
      component: () => import('../components/Submit.vue')
    },
    {
      path: '/order-management',
      name: 'OrderManagement',
      component: () => import('../components/OrderManagement.vue')
    }
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router