<script setup>
import { ref } from 'vue'
import FullCalendar from '@fullcalendar/vue3'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'

const getAspectRatio = () => {
    return window.innerWidth < 1024 ? 0.55 : window.innerWidth < 1280 ? 0.65 : 0.90;
}

const eventDay = new Date();

const calendarOptions = ref({
    plugins: [ dayGridPlugin, interactionPlugin ],
    initialView: 'dayGridMonth',
    // Tambahkan aspectRatio di sini.
    // Default 1.35. Coba naikkan ke 1.5 atau 2 agar kalender lebih pendek (wide).
    aspectRatio: getAspectRatio(),
    headerToolbar: {
        left: 'prev,next',
        center: null,
        right: 'today'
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
    <FullCalendar :options="calendarOptions" />
</template>
