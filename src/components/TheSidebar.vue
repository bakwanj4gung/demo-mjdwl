<script setup>
import TheLogo from './TheLogo.vue';

defineProps({
    menus: {
        type: Array,
        required: true,
        default: () => []
    },
    // Menambahkan prop user agar avatar dinamis
    user: {
        type: Object,
        default: () => ({
            name: 'User',
            avatar: 'https://cdn.flyonui.com/fy-assets/avatar/avatar-1.png'
        })
    }
})
</script>

<template>
    <aside
        id="logo-sidebar"
        class="hidden sm:flex flex-col w-64 h-screen fixed left-0 top-0 border-r border-base-200 bg-base-100 z-20"
        aria-label="Sidebar"
    >
        <div class="h-16 flex items-center px-4 border-b border-base-200">
            <TheLogo />
        </div>

        <div class="flex-1 overflow-y-auto py-4 px-2">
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

        <div class="p-4 border-t border-base-200">
            <RouterLink
                to="/profile"
                class="flex items-center gap-3 p-2 rounded-lg hover:bg-base-200 transition"
            >
                <div class="avatar">
                    <div class="size-9 rounded-full">
                        <img :src="user.avatar" :alt="user.name" />
                    </div>
                </div>
                <div class="flex flex-col">
                    <span class="text-sm font-medium">{{ user.name }}</span>
                    <span class="text-xs text-base-content/60">View Profile</span>
                </div>
            </RouterLink>
        </div>
    </aside>
</template>
