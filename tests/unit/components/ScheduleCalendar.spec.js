import { createLocalVue, mount } from '@vue/test-utils'
import ElementUI from 'element-ui'
import ScheduleCalendar from '@/components/ScheduleCalendar'
import CalendarDemo from '@/views/components-demo/calendar'

const localVue = createLocalVue()
localVue.use(ElementUI)

function dayCell(wrapper, day) {
  return wrapper.findAll('td').wrappers.find(cell => cell.find(`time[datetime="${day}"]`).exists())
}

describe('ScheduleCalendar', () => {
  it('renders each event on its local calendar day', async() => {
    const wrapper = mount(ScheduleCalendar, {
      localVue,
      propsData: {
        value: new Date(2024, 1, 29),
        events: [{ id: 1, day: '2024-02-29', title: 'Review' }]
      }
    })
    expect(dayCell(wrapper, '2024-02-29').find('time').text()).toBe('29')
    expect(dayCell(wrapper, '2024-02-29').text()).toContain('Review')
    expect(dayCell(wrapper, '2024-02-28').text()).not.toContain('Review')
    wrapper.setProps({ events: [{ id: 2, day: '2024-02-28', title: 'Planning' }] })
    await wrapper.vm.$nextTick()
    expect(dayCell(wrapper, '2024-02-29').text()).not.toContain('Review')
    expect(dayCell(wrapper, '2024-02-28').text()).toContain('Planning')
    wrapper.destroy()
  })

  it('adds an event to the selected day without changing other days', async() => {
    const wrapper = mount(CalendarDemo, { localVue })
    wrapper.setData({ selectedDate: new Date(2024, 1, 28), events: [] })
    await wrapper.vm.$nextTick()
    dayCell(wrapper, '2024-02-29').trigger('click')
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.agenda time').text()).toBe('2024-02-29')
    wrapper.find('input').setValue('  Leap day review  ')
    wrapper.find('form').trigger('submit')
    await wrapper.vm.$nextTick()
    expect(dayCell(wrapper, '2024-02-29').text()).toContain('Leap day review')
    expect(wrapper.find('.agenda li').text()).toBe('Leap day review')
    expect(wrapper.find('button[type="submit"]').element.disabled).toBe(true)
    dayCell(wrapper, '2024-03-01').trigger('click')
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.agenda time').text()).toBe('2024-03-01')
    expect(wrapper.find('.agenda').text()).toContain('No events')
    wrapper.destroy()
  })
})
