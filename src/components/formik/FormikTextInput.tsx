import { forwardRef } from 'react'
import { useField } from 'formik'
import { TextInput, type TextInputProps } from '../inputs/TextInput'

export interface FormikTextInputProps extends Omit<TextInputProps, 'name' | 'value' | 'defaultValue'> {
  name: string
}

export const FormikTextInput = forwardRef<HTMLInputElement, FormikTextInputProps>(
  ({ name, onChange, onBlur, onClear, error, ...props }, ref) => {
    const [field, meta, helpers] = useField(name)
    return (
      <TextInput
        {...props}
        ref={ref}
        name={name}
        value={field.value ?? ''}
        error={meta.touched && meta.error ? meta.error : error}
        onChange={(e) => {
          field.onChange(e)
          onChange?.(e)
        }}
        onBlur={(e) => {
          field.onBlur(e)
          onBlur?.(e)
        }}
        onClear={() => {
          helpers.setValue('')
          onClear?.()
        }}
      />
    )
  }
)

FormikTextInput.displayName = 'FormikTextInput'
