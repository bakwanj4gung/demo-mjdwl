<script setup lang="ts">
import TheHeaderSidebar from '@/components/TheHeaderSidebar.vue';

</script>

<template>
    <TheHeaderSidebar title="My Events" />
    <div class="flex-1 overflow-y-auto p-4 space-y-2">
        <div class="bg-neutral/10 p-2 rounded">
            <button class="flex items-center-safe justify-start w-full hover:bg-neutral-300">
                <span class="icon-[tabler--chevron-right] mt-0.5 size-5"></span>
                <p class="text-base-content font-semibold">Today</p>
            </button>
            <ul class="menu p-0 gap-1">
            </ul>
        </div>
        <div class="bg-neutral/10 p-2 rounded">
            <button class="flex items-center-safe justify-start w-full hover:bg-neutral-300">
                <span class="icon-[tabler--chevron-right] mt-0.5 size-5"></span>
                <p class="text-base-content font-semibold">All Events</p>
            </button>
            <ul class="menu p-0 gap-1">
            </ul>
        </div>
    </div>
</template>
