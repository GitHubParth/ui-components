import { Table2 } from 'lucide-react'
import { FileUpload } from '@thepadhiar/ui-components'

export default function Example() {
  return (
    <FileUpload
      containerClassName="max-w-md"
      variant="compact"
      label="Import members"
      icon={<Table2 />}
      title="Choose a spreadsheet"
      hint="CSV with name and email columns"
      accept=".csv"
      multiple={false}
    />
  )
}
