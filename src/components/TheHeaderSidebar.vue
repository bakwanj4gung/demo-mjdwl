<script setup>
defineProps({
    title: {
        type: String,
        required: true,
        default: () => "Title"
    }
})
</script>

<template>
    <div class="h-16 flex items-center justify-between px-4 border-b border-base-200">
        <button @click="$router.back()" class="text-secondary transition hover:text-neutral">
            <span class="icon-[tabler--square-rounded-arrow-left] size-8 shrink-0"></span>
        </button>
        <h3 class="rounded bg-neutral/10 text-base-content p-2 text-sm">{{ title }}</h3>
    </div>
</template>
