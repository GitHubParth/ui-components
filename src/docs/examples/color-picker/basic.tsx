import { ColorPicker } from '@thepadhiar/ui-components'

export default function Example() {
  return (
    <ColorPicker
      containerClassName="max-w-xs"
      label="Accent color"
      helperText="Used for buttons and links."
      defaultValue="#0F766E"
    />
  )
}
