<script setup lang="ts">
import TheHeaderSidebar from '@/components/TheHeaderSidebar.vue';

</script>

<template>
    <TheHeaderSidebar title="Public Events" />
    <div class="flex-1 overflow-y-auto p-4 space-y-2">
        <div class="bg-neutral/10 p-2 rounded">
            <input type="text" placeholder="Search an event" class="input input-xs w-full" />
        </div>
    </div>
</template>
