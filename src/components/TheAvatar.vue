<script setup>
defineProps({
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
    <div class="dropdown relative inline-flex [--auto-close:inside]">
        <button
            id="dropdown-scrollable"
            type="button"
            aria-haspopup="menu"
            aria-expanded="false"
            aria-label="Dropdown Avatar"
            class="dropdown-toggle btn btn-text dropdown-open:btn-soft p-6"
        >
            <div class="avatar">
                <div class="size-7 rounded-full border-2 border-secondary dropdown-open:border-neutral">
                    <img :src="user.avatar" :alt="user.name" />
                </div>
            </div>
        </button>
        <ul class="dropdown-menu dropdown-open:opacity-100 hidden min-w-60 bg-white" role="menu" aria-orientation="vertical" aria-labelledby="dropdown-avatar">
            <li class="dropdown-header gap-2">
                <div class="avatar">
                    <div class="w-10 rounded-full">
                        <img src="https://cdn.flyonui.com/fy-assets/avatar/avatar-1.png" alt="avatar" />
                    </div>
                </div>
                <div>
                    <h6 class="text-base-content text-base font-semibold">John Doe</h6>
                    <small class="text-base-content/50">Admin</small>
                </div>
            </li>
            <li>
                <a class="dropdown-item" href="#">
                    <span class="icon-[tabler--user]"></span>
                    My Profile
                </a>
            </li>
            <li>
                <a class="dropdown-item" href="#">
                    <span class="icon-[tabler--settings]"></span>
                    Settings
                </a>
            </li>
            <li class="dropdown-footer gap-2">
                <a class="btn btn-error btn-soft btn-block" href="#">
                    <span class="icon-[tabler--logout]"></span>
                    Sign out
                </a>
            </li>
        </ul>
    </div>
</template>
