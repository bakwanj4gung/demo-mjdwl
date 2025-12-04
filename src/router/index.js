import { createRouter, createWebHistory } from 'vue-router';

// Import Wrappers
import HomeWrapper from '@/views/wrappers/HomeWrapper.vue';
import MyEventWrapper from '@/views/wrappers/MyEventWrapper.vue';
import PublicEventWrapper from '@/views/wrappers/PublicEventWrapper.vue';
import EventDetailView from '@/views/EventDetailView.vue';
import NotificationWrapper from '@/views/wrappers/NotificationWrapper.vue';

const routes = [
    {
        path: "/",
        component: HomeWrapper
    },
    {
        path: "/my-events",
        component: MyEventWrapper
    },
    {
        path: "/public-events",
        component: PublicEventWrapper
    },
    {
        path: "/notifications",
        component: NotificationWrapper
    },
    {
        path: "/detail/:id",
        name: "detail", // Penting untuk deteksi logika di App.vue
        component: EventDetailView
    },
];

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
});

router.afterEach(async (to, from, failure) => {
    if (!failure) setTimeout(() => window.HSStaticMethods.autoInit(), 100);
});

export default router;
