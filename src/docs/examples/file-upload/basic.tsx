import { FileUpload } from '@thepadhiar/ui-components'

export default function Example() {
  return (
    <FileUpload
      containerClassName="max-w-md"
      label="Evidence"
      accept="image/*,.pdf"
      maxSizeMB={5}
      maxFiles={3}
      required
    />
  )
}
