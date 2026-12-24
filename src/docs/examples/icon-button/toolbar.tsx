import { Bold, Italic, Link, List, Underline } from 'lucide-react'
import { IconButton } from '@thepadhiar/ui-components'

export default function Example() {
  return (
    <div role="toolbar" aria-label="Formatting" className="flex gap-1 rounded-ui-lg border border-ui-line p-1">
      <IconButton variant="ghost" size="sm" icon={<Bold />} tooltip="Bold" />
      <IconButton variant="ghost" size="sm" icon={<Italic />} tooltip="Italic" />
      <IconButton variant="ghost" size="sm" icon={<Underline />} tooltip="Underline" />
      <IconButton variant="ghost" size="sm" icon={<List />} tooltip="Bulleted list" />
      <IconButton variant="ghost" size="sm" icon={<Link />} tooltip="Add link" />
    </div>
  )
}
