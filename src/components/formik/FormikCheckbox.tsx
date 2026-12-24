import { forwardRef } from 'react'
import { Checkbox, type CheckboxProps } from '../inputs/Checkbox'
import { useBoundField } from './useBoundField'

export interface FormikCheckboxProps extends Omit<CheckboxProps, 'name' | 'checked' | 'defaultChecked'> {
  name: string
}

export const FormikCheckbox = forwardRef<HTMLInputElement, FormikCheckboxProps>(({ name, onChange, error, ...props }, ref) => {
  const bound = useBoundField<boolean>(name, error)
  return (
    <Checkbox
      {...props}
      ref={ref}
      name={name}
      checked={Boolean(bound.value)}
      error={bound.error}
      onChange={(checked, event) => {
        bound.set(checked)
        onChange?.(checked, event)
      }}
    />
  )
})

FormikCheckbox.displayName = 'FormikCheckbox'
