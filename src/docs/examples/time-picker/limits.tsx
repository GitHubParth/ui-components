import { TimePicker } from '@thepadhiar/ui-components'

export default function Example() {
  return (
    <TimePicker
      containerClassName="max-w-xs"
      label="Shift starts"
      helperText="Between 09:00 and 17:30."
      defaultValue="09:15"
      minuteStep={15}
      minTime="09:00"
      maxTime="17:30"
      showNow={false}
    />
  )
}
