<script setup>
import { ref } from 'vue'
import FullCalendar from '@fullcalendar/vue3'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'

const eventDay = new Date();

const calendarOptions = ref({
    plugins: [ dayGridPlugin, interactionPlugin ],
    initialView: 'dayGridMonth',
    headerToolbar: {
        left: 'prev,next today',
        center: 'title',
        right: 'dayGridMonth,dayGridDay,dayGridWeek',
    },
    selectable: true,
    events: [
        {
            title: 'Makan',
            start: eventDay.toISOString().split('T')[0],
            classNames: ['fc-event-success']
        }
    ]
})
</script>

<template>
    <div class="overflow-auto">
        <div class="w-full min-w-xl">
            <FullCalendar :options="calendarOptions" />
        </div>
    </div>
</template>

