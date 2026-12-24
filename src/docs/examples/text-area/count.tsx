import { TextArea } from '@thepadhiar/ui-components'

export default function Example() {
  return (
    <TextArea
      containerClassName="max-w-md"
      label="Reason for access"
      helperText="The reviewer sees this with your request."
      defaultValue="I am covering for David on the billing rota until the end of the month."
      showCount
      maxLength={80}
    />
  )
}
