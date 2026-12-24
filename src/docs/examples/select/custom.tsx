import { ProfileAvatar, Select } from '@thepadhiar/ui-components'

const people = ['Elena Rostova', 'David Zhao', 'Priya Patel', 'Marcus Lee', 'Amara Okafor']
const options = people.map((name) => ({ value: name, label: name }))

export default function Example() {
  return (
    <Select
      containerClassName="max-w-sm"
      label="Approver"
      options={options}
      defaultValue="Priya Patel"
      renderOption={(option) => (
        <span className="flex items-center gap-2.5">
          <ProfileAvatar name={option.label} size="xs" color="auto" />
          {option.label}
        </span>
      )}
      renderValue={(option) => (
        <span className="flex items-center gap-2">
          <ProfileAvatar name={option.label} size={20} color="auto" />
          {option.label}
        </span>
      )}
    />
  )
}
