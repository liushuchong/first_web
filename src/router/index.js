import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import GuideView from '../views/GuideView.vue'
import VideosView from '../views/VideosView.vue'
import MindmapView from '../views/MindmapView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView, meta: { title: '首页' } },
  { path: '/guide', name: 'guide', component: GuideView, meta: { title: '使用指南' } },
  { path: '/videos', name: 'videos', component: VideosView, meta: { title: '学习视频' } },
  { path: '/mindmap', name: 'mindmap', component: MindmapView, meta: { title: '思维导图' } }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth', top: 80 }
    return { top: 0 }
  }
})

export default router
