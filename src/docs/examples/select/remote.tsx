import { useRef, useState } from 'react'
import { Select, type SelectOption } from '@thepadhiar/ui-components'

const directory = ['Elena Rostova', 'David Zhao', 'Priya Patel', 'Marcus Lee', 'Amara Okafor', 'Yuki Tanaka', 'Noah Kim']

function searchPeople(query: string): Promise<SelectOption[]> {
  const found = directory.filter((name) => name.toLowerCase().includes(query.toLowerCase()))
  return new Promise((resolve) => setTimeout(() => resolve(found.map((name) => ({ value: name, label: name }))), 600))
}

export default function Example() {
  const [options, setOptions] = useState<SelectOption[]>([])
  const [loading, setLoading] = useState(false)
  const latest = useRef(0)

  const load = async (query: string) => {
    const request = ++latest.current
    setLoading(true)
    const result = await searchPeople(query)
    if (request !== latest.current) return // a newer search has started
    setOptions(result)
    setLoading(false)
  }

  return (
    <Select
      containerClassName="max-w-sm"
      label="Manager"
      placeholder="Find a person"
      options={options}
      searchable
      isLoading={loading}
      onOpenChange={(open) => open && load('')}
      onSearchChange={load}
      filterOption={() => true}
    />
  )
}
