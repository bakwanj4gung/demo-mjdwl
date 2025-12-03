<script setup>
import { RouterView } from 'vue-router';
import TheHeader from './components/TheHeader.vue';
import TheSidebar from './components/TheSidebar.vue';
import BottomMenu from './components/BottomMenu.vue';

const menus = [
    { label: 'Home', route: '/', icon: 'icon-[tabler--home]' },
];
</script>

<template>
    <div class="flex flex-col">
        <TheHeader />
        <main class="sm:ml-64 p-4">
            <TheSidebar :menus="menus" />
            <div class="w-full pb-14 sm:p-0">
                <RouterView />
                <BottomMenu :menus="menus" />
            </div>
        </main>
    </div>
</template>
