import { ColorPicker } from '@thepadhiar/ui-components'

const brand = ['#0F172A', '#2563EB', '#0284C7', '#0F766E', '#059669', '#D97706', '#E11D48', '#64748B']

export default function Example() {
  return (
    <ColorPicker
      containerClassName="max-w-xs"
      label="Team color"
      swatches={brand}
      swatchesOnly
      closeOnSelect
      defaultValue="#0284C7"
    />
  )
}
