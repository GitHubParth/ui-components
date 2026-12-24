import { TextArea } from '@thepadhiar/ui-components'

export default function Example() {
  return (
    <TextArea
      containerClassName="max-w-md"
      label="Comment"
      placeholder="Keep typing, or press Enter a few times"
      rows={2}
      autoResize
      maxRows={8}
    />
  )
}
