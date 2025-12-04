<script setup>
import { useWindowSize } from '@vueuse/core';
import { defineAsyncComponent } from 'vue';

const { width } = useWindowSize();
const DesktopComponent = defineAsyncComponent(() => import('@/views/PublicEventSidebar.vue'));
const MobileComponent = defineAsyncComponent(() => import('@/views/PublicEventView.vue'));
</script>

<template>
    <DesktopComponent v-if="width >= 640" />
    <MobileComponent v-else />
</template>
