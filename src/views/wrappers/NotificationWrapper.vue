<script setup>
import { useWindowSize } from '@vueuse/core';
import { defineAsyncComponent } from 'vue';

const { width } = useWindowSize();
const DesktopComponent = defineAsyncComponent(() => import('@/views/NotificationSidebar.vue'));
const MobileComponent = defineAsyncComponent(() => import('@/views/NotificationView.vue'));
</script>

<template>
    <DesktopComponent v-if="width >= 640" />
    <MobileComponent v-else />
</template>
