import { MultiSelect } from '@thepadhiar/ui-components'

const reviewers = ['Elena Rostova', 'David Zhao', 'Priya Patel', 'Marcus Lee', 'Amara Okafor'].map((name) => ({
  value: name,
  label: name,
}))

export default function Example() {
  return (
    <MultiSelect
      containerClassName="max-w-md"
      label="Reviewers"
      helperText="Two people have to approve."
      options={reviewers}
      defaultValue={['Priya Patel']}
      maxSelected={2}
    />
  )
}
