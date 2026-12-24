import { DatePicker } from '@thepadhiar/ui-components'

const isWeekend = (date: string) => [0, 6].includes(new Date(`${date}T00:00`).getDay())

export default function Example() {
  return (
    <DatePicker
      containerClassName="max-w-xs"
      label="Review meeting"
      helperText="Weekdays in September 2026."
      defaultValue="2026-09-16"
      minDate="2026-09-01"
      maxDate="2026-09-30"
      isDateDisabled={isWeekend}
      weekStartsOn={1}
      presets={[{ label: 'End of month', value: '2026-09-30' }]}
    />
  )
}
