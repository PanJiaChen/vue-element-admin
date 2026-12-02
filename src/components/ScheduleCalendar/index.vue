<template>
  <el-calendar class="schedule-calendar" :value="value" @input="selectDay">
    <template slot="dateCell" slot-scope="{ data }">
      <button type="button" class="day-button" :aria-label="data.day" :aria-pressed="data.isSelected">
        <time :datetime="data.day">{{ Number(data.day.slice(-2)) }}</time>
      </button>
      <ul v-if="eventsByDay[data.day]" class="calendar-events">
        <li v-for="event in eventsByDay[data.day]" :key="event.id" :title="event.title">{{ event.title }}</li>
      </ul>
    </template>
  </el-calendar>
</template>

<script>
export default {
  name: 'ScheduleCalendar',
  props: {
    value: { type: Date, required: true },
    events: { type: Array, default: () => [] }
  },
  computed: {
    eventsByDay() {
      const byDay = Object.create(null)
      this.events.forEach(event => {
        if (!byDay[event.day]) byDay[event.day] = []
        byDay[event.day].push(event)
      })
      return byDay
    }
  },
  methods: {
    selectDay(day) {
      // Element UI 2.13 parses its YYYY-MM-DD selection at UTC midnight.
      const selected = new Date(day.getTime())
      selected.setHours(0, 0, 0, 0)
      selected.setFullYear(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate())
      this.$emit('input', selected)
    }
  }
}
</script>

<style lang="scss" scoped>
.day-button {
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
.calendar-events {
  margin: 5px 0 0;
  padding: 0;
  max-height: 36px;
  overflow: hidden;
  list-style: none;
  color: #426181;
  font-size: 12px;

  li {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
@media (max-width: 600px) {
  .schedule-calendar {
    ::v-deep .el-calendar__header { display: block; padding: 8px 0; }
    ::v-deep .el-calendar__button-group { margin-top: 8px; }
    ::v-deep .el-calendar__body { padding: 8px 0; }
    ::v-deep .el-calendar-day { height: 48px; padding: 4px; }
  }
  .calendar-events {
    display: flex;
    max-height: 6px;
    li { flex: 0 0 6px; height: 6px; margin-right: 2px; border-radius: 50%; background: #426181; font-size: 0; }
  }
}
</style>
