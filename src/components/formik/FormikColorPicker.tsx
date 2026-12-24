import { forwardRef } from 'react'
import { ColorPicker, type ColorPickerProps } from '../inputs/ColorPicker'
import { useBoundField } from './useBoundField'

export interface FormikColorPickerProps extends Omit<ColorPickerProps, 'name' | 'value' | 'defaultValue'> {
  name: string
}

export const FormikColorPicker = forwardRef<HTMLButtonElement, FormikColorPickerProps>(
  ({ name, onChange, onOpenChange, error, ...props }, ref) => {
    const bound = useBoundField<string>(name, error)
    return (
      <ColorPicker
        {...props}
        ref={ref}
        name={name}
        value={bound.value ?? '#2563EB'}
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

FormikColorPicker.displayName = 'FormikColorPicker'
