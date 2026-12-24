import { Form, Formik } from 'formik'
import { Button } from '@thepadhiar/ui-components'
import {
  FormikCheckbox,
  FormikDatePicker,
  FormikMultiSelect,
  FormikSelect,
  FormikSwitch,
  FormikTextArea,
  FormikTextInput,
} from '@thepadhiar/ui-components/formik'

const roles = ['Org admin', 'Compliance officer', 'Manager', 'Viewer'].map((r) => ({ value: r, label: r }))
const teams = ['Platform', 'Finance', 'Support', 'Legal'].map((t) => ({ value: t, label: t }))

const initialValues = {
  name: '',
  role: '',
  teams: [] as string[],
  start: '',
  note: '',
  twoFactor: true,
  policy: false,
}

function validate(values: typeof initialValues) {
  const errors: Partial<Record<keyof typeof initialValues, string>> = {}
  if (!values.name) errors.name = 'Enter a name.'
  if (!values.role) errors.role = 'Choose a role.'
  if (values.teams.length === 0) errors.teams = 'Choose at least one team.'
  if (!values.start) errors.start = 'Pick a start date.'
  if (!values.policy) errors.policy = 'Confirm this before continuing.'
  return errors
}

export default function Example() {
  return (
    <Formik
      initialValues={initialValues}
      validate={validate}
      onSubmit={async (values) => {
        await new Promise((resolve) => setTimeout(resolve, 1000))
        alert(JSON.stringify(values, null, 2))
      }}
    >
      {({ isSubmitting, handleReset }) => (
        <Form noValidate className="grid w-full gap-5 sm:grid-cols-2">
          <FormikTextInput name="name" label="Full name" required />
          <FormikSelect name="role" label="Role" options={roles} required />
          <FormikMultiSelect name="teams" label="Teams" options={teams} required />
          <FormikDatePicker name="start" label="Start date" required />
          <FormikTextArea name="note" label="Note" rows={2} autoResize containerClassName="sm:col-span-2" />
          <FormikSwitch
            name="twoFactor"
            variant="card"
            label="Require two-factor"
            description="At every sign-in."
          />
          <FormikCheckbox name="policy" variant="card" label="Policy accepted" description="Signed by the member." />
          <div className="flex justify-end gap-2 sm:col-span-2">
            <Button variant="outline" onClick={handleReset}>Reset</Button>
            <Button type="submit" variant="primary" isLoading={isSubmitting}>Add member</Button>
          </div>
        </Form>
      )}
    </Formik>
  )
}
