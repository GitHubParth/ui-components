import { forwardRef } from 'react'
import { FileUpload, type FileUploadProps } from '../inputs/FileUpload'
import { useBoundField } from './useBoundField'

export interface FormikFileUploadProps extends Omit<FileUploadProps, 'name' | 'value' | 'defaultValue'> {
  name: string
}

const NONE: File[] = []

export const FormikFileUpload = forwardRef<HTMLInputElement, FormikFileUploadProps>(
  ({ name, onChange, error, ...props }, ref) => {
    const bound = useBoundField<File[]>(name, error)
    return (
      <FileUpload
        {...props}
        ref={ref}
        name={name}
        value={bound.value ?? NONE}
        error={bound.error}
        onChange={(files) => {
          bound.set(files)
          onChange?.(files)
        }}
      />
    )
  }
)

FormikFileUpload.displayName = 'FormikFileUpload'
