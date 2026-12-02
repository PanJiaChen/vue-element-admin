<template>
  <div class="app-container calendar-demo">
    <schedule-calendar v-model="selectedDate" :events="events" />
    <section class="agenda">
      <h2><time :datetime="selectedDay">{{ selectedDay }}</time></h2>
      <ul v-if="selectedEvents.length" class="agenda-events">
        <li v-for="event in selectedEvents" :key="event.id">{{ event.title }}</li>
      </ul>
      <p v-else>No events</p>
      <form class="event-form" @submit.prevent="addEvent">
        <el-input v-model="title" aria-label="Event title" placeholder="Event title" />
        <el-button type="primary" native-type="submit" :disabled="!title.trim()">Add event</el-button>
      </form>
    </section>
  </div>
</template>

<script>
import ScheduleCalendar from '@/components/ScheduleCalendar'
import { parseTime } from '@/utils'

export default {
  name: 'CalendarDemo',
  components: { ScheduleCalendar },
  data() {
    const selectedDate = new Date()
    return {
      selectedDate,
      title: '',
      events: [{ id: 1, day: parseTime(selectedDate, '{y}-{m}-{d}'), title: 'Project review' }]
    }
  },
  computed: {
    selectedDay() {
      return parseTime(this.selectedDate, '{y}-{m}-{d}')
    },
    selectedEvents() {
      return this.events.filter(event => event.day === this.selectedDay)
    }
  },
  methods: {
    addEvent() {
      const title = this.title.trim()
      if (!title) return
      this.events.push({ id: this.events.length + 1, day: this.selectedDay, title })
      this.title = ''
    }
  }
}
</script>

<style lang="scss" scoped>
.calendar-demo {
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;

  .el-calendar {
    flex: 2 1 560px;
    min-width: 0;
  }
}
.agenda {
  flex: 1 1 245px;
  min-width: 0;
  padding: 12px 20px;

  h2 { margin-top: 0; font-size: 20px; }
  .agenda-events { padding-left: 20px; line-height: 1.6; overflow-wrap: break-word; }
}
.event-form {
  display: flex;
  align-items: center;
  .el-button { margin-left: 8px; }
}
@media (max-width: 600px) {
  .agenda { padding: 8px 0; }
}
</style>
