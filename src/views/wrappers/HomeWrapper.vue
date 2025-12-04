<script setup>
import menus from '@/assets/menu';
import { useWindowSize } from '@vueuse/core';
import { defineAsyncComponent } from 'vue';

const { width } = useWindowSize();
// Desktop: Tampilkan Sidebar Menu
const DesktopComponent = defineAsyncComponent(() => import('@/views/MainSidebar.vue'));
// Mobile: Tampilkan Main View (Peta/Home)
const MobileComponent = defineAsyncComponent(() => import('@/views/MainView.vue'));
</script>

<template>
    <DesktopComponent v-cloak :menus="menus" v-if="width >= 640" />
    <MobileComponent v-cloak v-else />
</template>
