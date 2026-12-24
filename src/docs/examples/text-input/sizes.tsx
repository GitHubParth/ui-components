import { TextInput } from '@thepadhiar/ui-components'

export default function Example() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      <TextInput size="sm" label="Small" placeholder="32px high" />
      <TextInput size="sm" variant="filled" label="Small, filled" placeholder="32px high" />
      <TextInput size="md" label="Medium" placeholder="36px high" />
      <TextInput size="md" variant="filled" label="Medium, filled" placeholder="36px high" />
      <TextInput size="lg" label="Large" placeholder="44px high" />
      <TextInput size="lg" variant="filled" label="Large, filled" placeholder="44px high" />
    </div>
  )
}
