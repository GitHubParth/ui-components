import { Globe } from 'lucide-react'
import { Select, type SelectOption } from '@thepadhiar/ui-components'

const regions: SelectOption[] = [
  { value: 'us-east', label: 'Virginia', group: 'Americas', badge: '12 ms' },
  { value: 'us-west', label: 'Oregon', group: 'Americas', badge: '58 ms' },
  { value: 'sa-east', label: 'São Paulo', group: 'Americas', badge: '117 ms' },
  { value: 'eu-west', label: 'Dublin', group: 'Europe', badge: '76 ms' },
  { value: 'eu-central', label: 'Frankfurt', group: 'Europe', badge: '88 ms' },
  { value: 'ap-south', label: 'Mumbai', group: 'Asia Pacific', badge: '190 ms' },
  { value: 'ap-northeast', label: 'Tokyo', group: 'Asia Pacific', badge: '152 ms' },
]

export default function Example() {
  return (
    <Select
      containerClassName="max-w-sm"
      label="Region"
      placeholder="Choose a region"
      leftIcon={<Globe />}
      options={regions}
      searchable
      searchPlaceholder="Search regions"
    />
  )
}
