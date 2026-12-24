import { DatePicker } from '@thepadhiar/ui-components'

export default function Example() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      <DatePicker
        label="British English, long"
        locale="en-GB"
        weekStartsOn={1}
        displayFormat={{ weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }}
        defaultValue="2026-09-15"
      />
      <DatePicker label="German" locale="de" weekStartsOn={1} defaultValue="2026-09-15" presets={false} />
    </div>
  )
}
