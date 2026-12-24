import { Plus, Settings, Star, Trash2 } from 'lucide-react'
import { IconButton } from '@thepadhiar/ui-components'

export default function Example() {
  return (
    <div className="flex items-center gap-4">
      <IconButton size="xs" icon={<Star />} tooltip="Extra small" />
      <IconButton size="sm" variant="outline" icon={<Settings />} tooltip="Small" />
      <IconButton size="md" variant="danger" shape="square" icon={<Trash2 />} tooltip="Medium, square" />
      <IconButton size="lg" variant="primary" shape="circle" icon={<Plus />} tooltip="Large, circle" />
    </div>
  )
}
