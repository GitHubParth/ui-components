import { ArrowRight, Download, UserPlus } from 'lucide-react'
import { Button } from '@thepadhiar/ui-components'

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary" leftIcon={<UserPlus />}>
        Invite member
      </Button>
      <Button variant="outline" leftIcon={<Download />}>
        Export log
      </Button>
      <Button variant="ghost" rightIcon={<ArrowRight />}>
        Review access
      </Button>
    </div>
  )
}
