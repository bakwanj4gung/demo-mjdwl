<script setup>
import TheAvatar from './TheAvatar.vue';

defineProps({
    menus: {
        type: Array,
        required: true,
        default: () => []
    }
})
</script>

<template>
    <footer class="fixed bottom-0 left-0 z-50 w-full items-center bg-base-100 p-0 sm:hidden border-t border-base-content/20 rounded-t-box shadow-[0_-1px_3px_0_rgba(0,0,0,0.1)]">
        <ul class="flex p-0 justify-around items-center w-full">
            <li>
                <RouterLink
                    to="/"
                    custom
                    v-slot="{ isActive, href, navigate }"
                >
                    <a
                        :href="href"
                        @click="navigate"
                        class="btn p-6"
                        :class="isActive ? 'btn-soft btn-neutral' : 'btn-text btn-secondary'"
                        aria-label="Home Link"
                    >
                        <span class="icon-[tabler--home] size-6"></span>
                    </a>
                </RouterLink>
            </li>
            <li v-for="(menu, index) in menus" :key="index">
                <RouterLink
                    :to="menu.route"
                    custom
                    v-slot="{ isActive, href, navigate }"
                >
                    <a
                        :href="href"
                        @click="navigate"
                        class="btn p-6"
                        :class="isActive ? 'btn-soft btn-neutral' : 'btn-text btn-secondary'"
                        :aria-label="`${menu.label} Link`"
                    >
                    <span :class="[menu.icon, 'size-6']"></span>
                    </a>
                </RouterLink>
            </li>
            <li>
                <TheAvatar/>
            </li>
        </ul>
    </footer>
</template>
