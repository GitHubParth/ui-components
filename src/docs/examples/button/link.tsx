import { ExternalLink } from 'lucide-react'
import { Button } from '@thepadhiar/ui-components'

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button href="#/theming" variant="primary">
        Read the theming guide
      </Button>
      <Button href="https://react.dev" target="_blank" variant="outline" rightIcon={<ExternalLink />}>
        React docs
      </Button>
    </div>
  )
}
