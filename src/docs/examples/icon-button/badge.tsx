import { Bell, Inbox, MessageSquare } from 'lucide-react'
import { IconButton } from '@thepadhiar/ui-components'

export default function Example() {
  return (
    <div className="flex items-center gap-5">
      <IconButton icon={<Inbox />} badge={4} tooltip="4 access requests" />
      <IconButton icon={<MessageSquare />} badge="99+" tooltip="Messages" />
      <IconButton icon={<Bell />} badge tooltip="New notifications" shape="circle" />
    </div>
  )
}
