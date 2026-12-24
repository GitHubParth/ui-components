import { forwardRef } from 'react'
import { TimePicker, type TimePickerProps } from '../inputs/TimePicker'
import { useBoundField } from './useBoundField'

export interface FormikTimePickerProps extends Omit<TimePickerProps, 'name' | 'value' | 'defaultValue'> {
  name: string
}

export const FormikTimePicker = forwardRef<HTMLButtonElement, FormikTimePickerProps>(
  ({ name, onChange, onOpenChange, error, ...props }, ref) => {
    const bound = useBoundField<string>(name, error)
    return (
      <TimePicker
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

FormikTimePicker.displayName = 'FormikTimePicker'
