import { Button } from '@thepadhiar/ui-components'

export default function Example() {
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button size="xs">Extra small</Button>
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button variant="outline" shape="rounded">Rounded</Button>
        <Button variant="outline" shape="pill">Pill</Button>
        <Button variant="outline" shape="square">Square</Button>
      </div>
    </div>
  )
}
