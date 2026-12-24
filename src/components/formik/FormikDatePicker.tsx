import { forwardRef } from 'react'
import { DatePicker, type DatePickerProps } from '../inputs/DatePicker'
import { useBoundField } from './useBoundField'

export interface FormikDatePickerProps extends Omit<DatePickerProps, 'name' | 'value' | 'defaultValue'> {
  name: string
}

export const FormikDatePicker = forwardRef<HTMLButtonElement, FormikDatePickerProps>(
  ({ name, onChange, onOpenChange, error, ...props }, ref) => {
    const bound = useBoundField<string>(name, error)
    return (
      <DatePicker
        {...props}
        ref={ref}
        name={name}
        value={bound.value ?? ''}
        error={bound.error}
        onChange={(value) => {
          bound.set(value)
          onChange?.(value)
        }}
        onOpenChange={(open) => {
          bound.settle(open)
          onOpenChange?.(open)
        }}
      />
    )
  }
)

FormikDatePicker.displayName = 'FormikDatePicker'
