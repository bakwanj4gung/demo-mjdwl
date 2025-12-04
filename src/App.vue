<script setup>
import { useWindowSize } from '@vueuse/core';
import { useRoute } from 'vue-router'; // Import useRoute
import TheHeader from '@/components/TheHeader.vue'; // Sesuaikan path
import TheSidebar from '@/components/TheSidebar.vue'; // Sesuaikan path
import BottomMenu from '@/components/BottomMenu.vue'; // Sesuaikan path
import MainView from '@/views/MainView.vue';
import menus from './assets/menu';

const { width } = useWindowSize();
const route = useRoute(); // Akses informasi route saat ini
</script>

<template>
    <div class="flex flex-col h-screen">
        <TheHeader />

        <main class="flex-1 relative sm:ml-64 md:ml-72 xl:ml-80 p-4">
            <TheSidebar />

            <div class="w-full pb-20 lg:pb-6 sm:p-0 h-full">

                <template v-if="width >= 640">
                    <RouterView v-if="route.name === 'detail'" />
                    <MainView v-else />
                </template>

                <RouterView v-else />

                <BottomMenu :menus="menus" class="sm:hidden" />
            </div>
        </main>
    </div>
</template>
