<script setup>
defineProps({
    menus: {
        type: Array,
        required: true,
        default: () => []
    }
})
</script>

<template>
    <footer class="navbar fixed bottom-0 left-0 z-50 w-full items-center bg-base-100 p-0 sm:hidden border-t border-base-content/20 rounded-t-box shadow-[0_-1px_3px_0_rgba(0,0,0,0.1)]">
        <ul class="menu menu-horizontal justify-between items-center w-full">
            <li v-for="(menu, index) in menus" :key="index">
                <RouterLink :to="menu.route" aria-label="Home Link">
                    <span :class="[menu.icon, 'size-5']"></span>
                </RouterLink>
            </li>
        </ul>
    </footer>
</template>
