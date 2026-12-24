import { useState } from 'react'
import { ProfileAvatar } from '@thepadhiar/ui-components'

export default function Example() {
  const [clicks, setClicks] = useState(0)

  return (
    <div className="flex items-center gap-4">
      <ProfileAvatar name="Elena Rostova" size="xl" color="blue" isEditable onEditClick={() => setClicks(clicks + 1)} />
      <p className="text-sm text-ui-ink-2">
        {clicks === 0 ? 'Hover the photo and click.' : `Open your upload dialog here. Clicked ${clicks} times.`}
      </p>
    </div>
  )
}
