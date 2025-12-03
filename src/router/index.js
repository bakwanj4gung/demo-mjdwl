import HomeView from '@/views/HomeView.vue';
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
    { path: "/", component: HomeView }
];

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
})

router.afterEach(async (to, from, failure) => {
    if (!failure) setTimeout(() => window.HSStaticMethods.autoInit(), 100);
})

export default router
