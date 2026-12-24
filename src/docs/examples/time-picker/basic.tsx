import { useState } from 'react'
import { TimePicker } from '@thepadhiar/ui-components'

export default function Example() {
  const [time, setTime] = useState('14:30')

  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      <TimePicker label="12-hour" value={time} onChange={setTime} />
      <TimePicker label="24-hour" value={time} onChange={setTime} use12Hours={false} />
    </div>
  )
}
