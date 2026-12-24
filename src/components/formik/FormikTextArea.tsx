import { forwardRef } from 'react'
import { useField } from 'formik'
import { TextArea, type TextAreaProps } from '../inputs/TextArea'

export interface FormikTextAreaProps extends Omit<TextAreaProps, 'name' | 'value' | 'defaultValue'> {
  name: string
}

export const FormikTextArea = forwardRef<HTMLTextAreaElement, FormikTextAreaProps>(
  ({ name, onChange, onBlur, error, ...props }, ref) => {
    const [field, meta] = useField(name)
    return (
      <TextArea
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
      />
    )
  }
)

FormikTextArea.displayName = 'FormikTextArea'
