<script setup>
import { useWindowSize } from '@vueuse/core';
import { defineAsyncComponent } from 'vue';

const { width } = useWindowSize();
// Desktop: Tampilkan List Event di Sidebar
const DesktopComponent = defineAsyncComponent(() => import('@/views/MyEventSidebar.vue'));
// Mobile: Tampilkan List Event Full Page
const MobileComponent = defineAsyncComponent(() => import('@/views/MyEventView.vue'));
</script>

<template>
    <DesktopComponent v-cloak v-if="width >= 640" />
    <MobileComponent v-cloak v-else />
</template>
