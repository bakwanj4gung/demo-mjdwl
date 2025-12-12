<script setup>
import TheHeaderSidebar from '@/components/TheHeaderSidebar.vue';
import { computed, ref } from 'vue';
import { VueDatePicker } from '@vuepic/vue-datepicker';
import '@vuepic/vue-datepicker/dist/main.css'

const isOpenAdvance = ref(false);
const yearOptions = ref(new Date().getFullYear());
const monthOptions = computed(() => {
    const formatter = new Intl.DateTimeFormat('en-US', { month: 'long' })

    return Array.from({ length: 12 }, (_, index) => {
        const date = new Date(2025, index, 1)

        return {
        label: formatter.format(date),
        value: index + 1
        }
    })
})

const events = [];
const search = ref(null);
const place = ref(null);
const year = ref(null);
const month = ref(null);

function toggleAdvanceSearch() {
    isOpenAdvance.value = !isOpenAdvance.value;
}

function resetFilter() {
    place.value = null;
    year.value = null;
    month.value = null;
}
</script>

<template>
    <TheHeaderSidebar title="Public Events" />
    <div class="flex-1 overflow-y-auto p-4">
        <div class="bg-neutral/10 p-2 rounded">
            <input type="text" placeholder="Search an event" class="input input-xs w-full" />
            <div class="flex mt-1" :class="isOpenAdvance ? 'justify-between' : 'justify-end'">
                <button v-if="isOpenAdvance" @click="resetFilter()" class="text-[10px] underline">Reset</button>
                <button @click="toggleAdvanceSearch()" class="text-[10px] underline">Advance search</button>
            </div>
            <div v-show="isOpenAdvance" class="">
                <div class="input input-xs w-full">
                    <input type="text" class="grow" placeholder="Search a place" id="searchPlace" />
                    <label class="sr-only" for="searchPlace">Search a place</label>
                    <button>
                        <span class="icon-[tabler--search] text-base-content/80 my-auto size-3 shrink-0"></span>
                    </button>
                </div>
                <VueDatePicker v-model="yearOptions" auto-apply year-picker :year-range="[1945, 2100]">
                    <template #dp-input="{ value }">
                        <input type="text" readonly placeholder="Pick a year" :value="value" class="input input-xs w-full" />
                    </template>
                </VueDatePicker>
                <select class="select select-xs w-full" aria-label="select">
                    <option disabled selected>Pick a month</option>
                    <option
                        v-for="month in monthOptions"
                        :key="month.value"
                        :value="month.value"
                    >
                        {{ month.label }}
                    </option>
                </select>
            </div>
            <div v-if="search" class="bg-neutral/10 p-2 rounded w-full py-1 overflow-y-auto pr-2 mt-2">
                <p v-if="events.length ==  0" class="text-sm px-2 w-full text-neutral-500">
                    No data
                </p>
                <ul v-else class="space-y-1 text-xs">
                    <li
                        v-for="ev in events"
                        :key="ev.id"
                        class="w-full cursor-pointer px-2 py-1 bg-neutral/20 rounded hover:bg-neutral/30 flex items-center gap-2"
                    >
                        <p class="truncate max-w-1/3">{{ ev.title }}</p>
                        <p class="grow border-b-2 border-dotted h-1"></p>
                        <p class=""> {{ ev.date }} · {{ ev.start }}</p>
                    </li>
                </ul>
            </div>
        </div>
    </div>
</template>
