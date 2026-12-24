import { forwardRef } from 'react'
import { Switch, type SwitchProps } from '../inputs/Switch'
import { useBoundField } from './useBoundField'

export interface FormikSwitchProps extends Omit<SwitchProps, 'name' | 'checked' | 'defaultChecked'> {
  name: string
}

export const FormikSwitch = forwardRef<HTMLButtonElement, FormikSwitchProps>(({ name, onChange, error, ...props }, ref) => {
  const bound = useBoundField<boolean>(name, error)
  return (
    <Switch
      {...props}
      ref={ref}
      name={name}
      checked={Boolean(bound.value)}
      error={bound.error}
      onChange={(checked) => {
        bound.set(checked)
        onChange?.(checked)
      }}
    />
  )
})

FormikSwitch.displayName = 'FormikSwitch'
