<script setup>
import MainSidebar from '@/views/MainSidebar.vue';
import { useWindowSize } from '@vueuse/core';
import { useRoute } from 'vue-router';

defineProps({
    user: {
        type: Object,
        default: () => ({
            name: 'User',
            avatar: 'https://cdn.flyonui.com/fy-assets/avatar/avatar-1.png'
        })
    }
})

const { width } = useWindowSize();
const route = useRoute();
</script>

<template>
    <aside
        id="logo-sidebar"
        class="hidden sm:flex sm:shadow-sm flex-col w-64 md:w-72 xl:w-80 h-screen fixed left-0 top-0 border-r border-base-200 bg-base-100 z-20"
        aria-label="Sidebar"
    >
        <div class="flex-1 flex flex-col min-h-0 overflow-hidden">
            <template v-if="width >= 640">
                <MainSidebar v-if="route.name === 'detail'" />
                <RouterView v-else />
            </template>
        </div>

        <div class="p-4 border-t border-base-200 shrink-0 mt-auto">
            <RouterLink
                to="/profile"
                class="flex items-center gap-3 p-2 rounded-lg hover:bg-base-200 transition"
            >
                <div class="avatar">
                    <div class="size-9 rounded-full">
                        <img :src="user.avatar" :alt="user.name" />
                    </div>
                </div>
                <div class="flex flex-col">
                    <span class="text-sm font-medium">{{ user.name }}</span>
                    <span class="text-xs text-base-content/60">View Profile</span>
                </div>
            </RouterLink>
        </div>
    </aside>
</template>
