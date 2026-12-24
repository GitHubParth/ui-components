import { forwardRef } from 'react'
import { MultiSelect, type MultiSelectProps } from '../inputs/MultiSelect'
import { useBoundField } from './useBoundField'

export interface FormikMultiSelectProps extends Omit<MultiSelectProps, 'name' | 'value' | 'defaultValue'> {
  name: string
}

export const FormikMultiSelect = forwardRef<HTMLButtonElement, FormikMultiSelectProps>(
  ({ name, onChange, onOpenChange, error, ...props }, ref) => {
    const bound = useBoundField<string[]>(name, error)
    return (
      <MultiSelect
        {...props}
        ref={ref}
        name={name}
        value={bound.value ?? []}
        error={bound.error}
        onChange={(value, options) => {
          bound.set(value)
          onChange?.(value, options)
        }}
        onOpenChange={(open) => {
          bound.settle(open)
          onOpenChange?.(open)
        }}
      />
    )
  }
)

FormikMultiSelect.displayName = 'FormikMultiSelect'
