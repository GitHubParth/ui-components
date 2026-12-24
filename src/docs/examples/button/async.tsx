import { useState } from 'react'
import { Button } from '@thepadhiar/ui-components'

const save = () => new Promise((resolve) => setTimeout(resolve, 1400))

export default function Example() {
  const [manual, setManual] = useState(false)

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Handles loading and the result by itself */}
      <Button variant="primary" autoLoading loadingText="Saving" successText="Saved" onClick={save}>
        Save changes
      </Button>

      {/* Loading state you control */}
      <Button
        variant="outline"
        isLoading={manual}
        onClick={async () => {
          setManual(true)
          await save()
          setManual(false)
        }}
      >
        Sync directory
      </Button>
    </div>
  )
}
