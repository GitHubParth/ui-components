import { forwardRef } from 'react'
import { Select, type SelectProps } from '../inputs/Select'
import { useBoundField } from './useBoundField'

export interface FormikSelectProps extends Omit<SelectProps, 'name' | 'value' | 'defaultValue'> {
  name: string
}

export const FormikSelect = forwardRef<HTMLButtonElement, FormikSelectProps>(
  ({ name, onChange, onOpenChange, error, ...props }, ref) => {
    const bound = useBoundField<string>(name, error)
    return (
      <Select
        {...props}
        ref={ref}
        name={name}
        value={bound.value ?? ''}
        error={bound.error}
        onChange={(value, option) => {
          bound.set(value)
          onChange?.(value, option)
        }}
        onOpenChange={(open) => {
          bound.settle(open)
          onOpenChange?.(open)
        }}
      />
    )
  }
)

FormikSelect.displayName = 'FormikSelect'
