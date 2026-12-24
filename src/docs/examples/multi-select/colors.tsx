import { MultiSelect } from '@thepadhiar/ui-components'

const labels = [
  { value: 'prod', label: 'Production', badgeColor: '#E11D48' },
  { value: 'staging', label: 'Staging', badgeColor: '#D97706' },
  { value: 'dev', label: 'Development', badgeColor: '#059669' },
  { value: 'sandbox', label: 'Sandbox', badgeColor: '#0284C7' },
]

export default function Example() {
  return (
    <MultiSelect
      containerClassName="max-w-md"
      label="Environments"
      options={labels}
      defaultValue={['prod', 'staging', 'dev']}
      searchable={false}
      variant="filled"
    />
  )
}
