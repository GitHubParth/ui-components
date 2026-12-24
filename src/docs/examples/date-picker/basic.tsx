import { useState } from 'react'
import { DatePicker } from '@thepadhiar/ui-components'

export default function Example() {
  const [date, setDate] = useState('2026-09-15')

  return (
    <DatePicker
      containerClassName="max-w-xs"
      label="Access expires"
      helperText={date ? `Stored as ${date}` : 'Never expires'}
      value={date}
      onChange={setDate}
    />
  )
}
