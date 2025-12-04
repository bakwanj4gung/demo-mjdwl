<script setup>
import TheLogo from '@/components/TheLogo.vue';

defineProps({
    menus: {
        type: Array,
        required: true,
        default: () => []
    },
})
</script>

<template>
    <div class="h-16 flex items-center px-4 border-b border-base-200">
        <TheLogo />
    </div>

    <div class="flex-1 overflow-y-auto p-2">
        <ul class="menu p-0 gap-1">
            <li v-for="(menu, index) in menus" :key="index">
                <RouterLink
                    :to="menu.route"
                    active-class="active bg-primary/10 text-primary"
                    class="rounded-lg"
                >
                    <span :class="[menu.icon, 'size-5']"></span>
                    {{ menu.label }}
                </RouterLink>
            </li>
        </ul>
    </div>
</template>
