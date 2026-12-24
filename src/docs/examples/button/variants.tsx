import { Button } from '@thepadhiar/ui-components'

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Default</Button>
      <Button variant="primary">Primary</Button>
      <Button variant="soft">Soft</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button variant="success">Success</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="info">Info</Button>
      <Button variant="glass">Glass</Button>
      <Button variant="shimmer">Shimmer</Button>
      <Button variant="primary" disabled>
        Disabled
      </Button>
    </div>
  )
}
