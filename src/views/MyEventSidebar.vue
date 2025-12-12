<script setup>
import { ref } from 'vue';
import TheHeaderSidebar from '@/components/TheHeaderSidebar.vue';
/**
 * format events: {
 *  id: ,
 *  title: ,
 *  date: ,
 *  start: ,
 *  status:
 * }
*/
const sections = ref([
    {
        title: 'Today',
        events: [
            {
                id: 1,
                title: "ki ki ki ki ki ki ik ik ik i ki k kj k hjkj hkj hk jhk jh kjh",
                date: "2025-10-10",
                start: "09:00",
                end: "10:00"
            },
            {
                id: 1,
                title: "ki ki ki ki ki ki ik ik ik i ki k kj k hjkj hkj hk jhk jh kjh",
                date: "2025-10-10",
                start: "09:00",
                end: "10:00"
            },
            {
                id: 1,
                title: "ki ki ki ki ki ki ik ik ik i ki k kj k hjkj hkj hk jhk jh kjh",
                date: "2025-10-10",
                start: "09:00",
                end: "10:00"
            },
            {
                id: 1,
                title: "ki ki ki ki ki ki ik ik ik i ki k kj k hjkj hkj hk jhk jh kjh",
                date: "2025-10-10",
                start: "09:00",
                end: "10:00"
            },
            {
                id: 1,
                title: "ki ki ki ki ki ki ik ik ik i ki k kj k hjkj hkj hk jhk jh kjh",
                date: "2025-10-10",
                start: "09:00",
                end: "10:00"
            },
            {
                id: 1,
                title: "ki ki ki ki ki ki ik ik ik i ki k kj k hjkj hkj hk jhk jh kjh",
                date: "2025-10-10",
                start: "09:00",
                end: "10:00"
            },
            {
                id: 1,
                title: "ki ki ki ki ki ki ik ik ik i ki k kj k hjkj hkj hk jhk jh kjh",
                date: "2025-10-10",
                start: "09:00",
                end: "10:00"
            },
            {
                id: 1,
                title: "ki ki ki ki ki ki ik ik ik i ki k kj k hjkj hkj hk jhk jh kjh",
                date: "2025-10-10",
                start: "09:00",
                end: "10:00"
            },
            {
                id: 1,
                title: "ki ki ki ki ki ki ik ik ik i ki k kj k hjkj hkj hk jhk jh kjh",
                date: "2025-10-10",
                start: "09:00",
                end: "10:00"
            },
            {
                id: 1,
                title: "ki ki ki ki ki ki ik ik ik i ki k kj k hjkj hkj hk jhk jh kjh",
                date: "2025-10-10",
                start: "09:00",
                end: "10:00"
            },
            {
                id: 1,
                title: "ki ki ki ki ki ki ik ik ik i ki k kj k hjkj hkj hk jhk jh kjh",
                date: "2025-10-10",
                start: "09:00",
                end: "10:00"
            },
            {
                id: 1,
                title: "ki ki ki ki ki ki ik ik ik i ki k kj k hjkj hkj hk jhk jh kjh",
                date: "2025-10-10",
                start: "09:00",
                end: "10:00"
            },
            {
                id: 1,
                title: "ki ki ki ki ki ki ik ik ik i ki k kj k hjkj hkj hk jhk jh kjh",
                date: "2025-10-10",
                start: "09:00",
                end: "10:00"
            },
            {
                id: 1,
                title: "ki ki ki ki ki ki ik ik ik i ki k kj k hjkj hkj hk jhk jh kjh",
                date: "2025-10-10",
                start: "09:00",
                end: "10:00"
            },
            {
                id: 1,
                title: "ki ki ki ki ki ki ik ik ik i ki k kj k hjkj hkj hk jhk jh kjh",
                date: "2025-10-10",
                start: "09:00",
                end: "10:00"
            },
            {
                id: 1,
                title: "ki ki ki ki ki ki ik ik ik i ki k kj k hjkj hkj hk jhk jh kjh",
                date: "2025-10-10",
                start: "09:00",
                end: "10:00"
            },
        ],
        isOpen: true
    },
    {
        title: 'All Events',
        events: [
            {
                id: 1,
                title: "ki ki ki ki ki ki ik ik ik i ki k kj k hjkj hkj hk jhk jh kjh",
                date: "2025-10-10",
                start: "09:00",
                end: "10:00"
            },
            {
                id: 1,
                title: "ki ki ki ki ki ki ik ik ik i ki k kj k hjkj hkj hk jhk jh kjh",
                date: "2025-10-10",
                start: "09:00",
                end: "10:00"
            },
            {
                id: 1,
                title: "ki ki ki ki ki ki ik ik ik i ki k kj k hjkj hkj hk jhk jh kjh",
                date: "2025-10-10",
                start: "09:00",
                end: "10:00"
            },
            {
                id: 1,
                title: "ki ki ki ki ki ki ik ik ik i ki k kj k hjkj hkj hk jhk jh kjh",
                date: "2025-10-10",
                start: "09:00",
                end: "10:00"
            },
            {
                id: 1,
                title: "ki ki ki ki ki ki ik ik ik i ki k kj k hjkj hkj hk jhk jh kjh",
                date: "2025-10-10",
                start: "09:00",
                end: "10:00"
            },
            {
                id: 1,
                title: "ki ki ki ki ki ki ik ik ik i ki k kj k hjkj hkj hk jhk jh kjh",
                date: "2025-10-10",
                start: "09:00",
                end: "10:00"
            },
            {
                id: 1,
                title: "ki ki ki ki ki ki ik ik ik i ki k kj k hjkj hkj hk jhk jh kjh",
                date: "2025-10-10",
                start: "09:00",
                end: "10:00"
            },
            {
                id: 1,
                title: "ki ki ki ki ki ki ik ik ik i ki k kj k hjkj hkj hk jhk jh kjh",
                date: "2025-10-10",
                start: "09:00",
                end: "10:00"
            },
            {
                id: 1,
                title: "ki ki ki ki ki ki ik ik ik i ki k kj k hjkj hkj hk jhk jh kjh",
                date: "2025-10-10",
                start: "09:00",
                end: "10:00"
            },
            {
                id: 1,
                title: "ki ki ki ki ki ki ik ik ik i ki k kj k hjkj hkj hk jhk jh kjh",
                date: "2025-10-10",
                start: "09:00",
                end: "10:00"
            },
        ],
        isOpen: false }
])

function toggleSection(index) {
    sections.value[index].isOpen = !sections.value[index].isOpen
}

</script>

    <template>
        <TheHeaderSidebar title="My Events" />
        <div class="flex flex-col h-full overflow-hidden p-4 gap-2">
            <div
                v-for="(section, i) in sections"
                :key="i"
                class="bg-neutral/10 p-2 rounded w-full flex flex-col"
                :class="[section.isOpen ? 'flex-auto min-h-0' : 'flex-none']"
            >
                <button @click="toggleSection(i)" class="flex items-center-safe justify-start w-full hover:bg-neutral-300">
                    <span
                        class="icon-[tabler--chevron-right] mt-0.5 size-5 transition-transform duration-100"
                        :class="section.isOpen ? 'rotate-90' : ''"
                    ></span>
                    <p class="text-base-content font-semibold">{{ section.title }}</p>
                </button>

                <div v-show="section.isOpen" class="ms-4 py-1 w-11/12 overflow-y-auto h-full pr-2">
                    <p v-if="section.events.length ==  0" class="text-sm px-2 w-full text-neutral-500">
                        No data
                    </p>
                    <ul v-else class="space-y-1 text-xs">
                        <li
                            v-for="ev in section.events"
                            :key="ev.id"
                            class="w-full cursor-pointer px-2 py-1 bg-neutral/20 rounded hover:bg-neutral/30 flex items-center gap-2"
                        >
                            <p class="truncate" :class="section.title != 'Today' ? 'max-w-1/3' : 'max-w-2/3'">{{ ev.title }}</p>
                            <p class="grow border-b-2 border-dotted h-1"></p>
                            <p class="">
                                <span v-if="section.title != 'Today'">{{ ev.date }} · </span>
                                {{ ev.start }}
                            </p>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </template>
