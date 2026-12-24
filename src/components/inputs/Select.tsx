import React, { forwardRef, useId, useState } from 'react'
import { ChevronDown, X } from 'lucide-react'
import { cn } from '../internal/cn'
import { Field } from '../internal/Field'
import { splitFieldProps } from '../internal/fieldProps'
import { controlClass, INNER_BUTTON, type ControlProps, type FieldProps } from '../internal/fieldStyles'
import { visibleOptions } from '../internal/filterOptions'
import { OptionList, type BaseOption } from '../internal/OptionList'
import { Popover } from '../internal/Popover'
import { useControllable } from '../internal/useControllable'
import { useListbox } from '../internal/useListbox'
import { useForwardedRef } from '../internal/useForwardedRef'

export type SelectOption = BaseOption

export interface SelectOwnProps extends FieldProps, ControlProps {
  options: SelectOption[]
  value?: string
  defaultValue?: string
  /** Called with the new value (`''` when cleared) and the matching option. */
  onChange?: (value: string, option?: SelectOption) => void
  placeholder?: string
  leftIcon?: React.ReactNode
  searchable?: boolean
  searchPlaceholder?: string
  /** Fires as the user types, for loading options from a server. */
  onSearchChange?: (query: string) => void
  /** Replaces the built-in "label or description contains" match. */
  filterOption?: (option: SelectOption, query: string) => boolean
  clearable?: boolean
  isLoading?: boolean
  emptyMessage?: React.ReactNode
  renderOption?: (option: SelectOption, state: { selected: boolean; active: boolean }) => React.ReactNode
  renderValue?: (option: SelectOption) => React.ReactNode
  /** Submits the value with a native `<form>`. */
  name?: string
  maxMenuHeight?: number
  open?: boolean
  onOpenChange?: (open: boolean) => void
  buttonClassName?: string
  menuClassName?: string
}

export interface SelectProps
  extends SelectOwnProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof SelectOwnProps | 'type' | 'children'> {}

export const Select = forwardRef<HTMLButtonElement, SelectProps>((props, ref) => {
  const autoId = useId()
  const id = props.id ?? autoId
  const { field, aria, control } = splitFieldProps(props, id)
  const {
    options,
    value: valueProp,
    defaultValue = '',
    onChange,
    placeholder = 'Select an option',
    leftIcon,
    searchable = false,
    searchPlaceholder = 'Search',
    onSearchChange,
    filterOption,
    clearable = false,
    isLoading,
    emptyMessage = 'No options found',
    renderOption,
    renderValue,
    name,
    maxMenuHeight = 280,
    open: openProp,
    onOpenChange,
    size,
    variant,
    className,
    buttonClassName,
    menuClassName,
    onClick,
    onKeyDown,
    ...rest
  } = control

  const trigger = useForwardedRef<HTMLButtonElement>(ref)
  const [value, setValue] = useControllable(valueProp, undefined, defaultValue)
  const [open, setOpenState] = useControllable(openProp, onOpenChange, false)
  const [query, setQueryState] = useState('')

  const setQuery = (next: string) => {
    setQueryState(next)
    onSearchChange?.(next)
  }
  const setOpen = (next: boolean) => {
    if (next === open) return
    if (!next && query) setQuery('')
    setOpenState(next)
  }

  const selected = options.find((o) => o.value === value)
  const visible = visibleOptions(options, searchable ? query : '', filterOption)

  const pick = (option: SelectOption) => {
    setValue(option.value)
    onChange?.(option.value, option)
    setOpen(false)
    trigger.current?.focus()
  }

  const list = useListbox({
    items: visible,
    open,
    setOpen,
    onPick: pick,
    initialIndex: () => visible.findIndex((o) => o.value === value),
    typeahead: !searchable,
  })

  const showClear = clearable && selected && !field.disabled

  return (
    <Field {...field}>
      <div className="relative">
        <button
          {...rest}
          {...aria}
          ref={trigger}
          id={id}
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={open ? `${id}-list` : undefined}
          aria-required={field.required || undefined}
          aria-activedescendant={open && !searchable && list.activeIndex >= 0 ? `${id}-list-${list.activeIndex}` : undefined}
          disabled={field.disabled}
          onClick={(e) => {
            onClick?.(e)
            if (open) setOpen(false)
            else list.show()
          }}
          onKeyDown={(e) => {
            onKeyDown?.(e)
            if (!e.defaultPrevented) list.onKeyDown(e)
          }}
          className={cn(
            controlClass({ size, variant, invalid: Boolean(field.error), disabled: field.disabled, open }),
            'flex cursor-pointer items-center gap-2',
            showClear ? 'pr-15' : 'pr-9',
            buttonClassName,
            className
          )}
        >
          {(selected?.icon ?? leftIcon) && (
            <span className="inline-flex shrink-0 text-ui-ink-3 [&_svg]:size-4">{selected?.icon ?? leftIcon}</span>
          )}
          <span className={cn('min-w-0 flex-1 truncate', !selected && 'text-ui-ink-3')}>
            {selected ? (renderValue?.(selected) ?? selected.label) : placeholder}
          </span>
          <ChevronDown
            aria-hidden="true"
            className={cn(
              'absolute top-1/2 right-3 size-4 -translate-y-1/2 text-ui-ink-3 transition-transform duration-200',
              open && 'rotate-180'
            )}
          />
        </button>
        {showClear && (
          <button
            type="button"
            aria-label="Clear selection"
            onClick={() => {
              setValue('')
              onChange?.('')
              trigger.current?.focus()
            }}
            className={cn(INNER_BUTTON, 'absolute top-1/2 right-8.5 -translate-y-1/2')}
          >
            <X className="size-3.5" />
          </button>
        )}
        {name && <input type="hidden" name={name} value={value} disabled={field.disabled} />}
        <Popover
          open={open}
          onClose={() => setOpen(false)}
          anchorRef={trigger}
          matchWidth
          className={cn('min-w-48', menuClassName)}
        >
          <OptionList
            id={`${id}-list`}
            labelledBy={field.label ? `${id}-label` : undefined}
            options={visible}
            isSelected={(o) => o.value === value}
            activeIndex={list.activeIndex}
            setActiveIndex={list.setActiveIndex}
            onPick={pick}
            onKeyDown={list.onKeyDown}
            search={
              searchable
                ? {
                    value: query,
                    placeholder: searchPlaceholder,
                    onChange: (q) => {
                      setQuery(q)
                      list.setActiveIndex(0)
                    },
                  }
                : undefined
            }
            isLoading={isLoading}
            emptyMessage={emptyMessage}
            maxHeight={maxMenuHeight}
            renderOption={renderOption}
          />
        </Popover>
      </div>
    </Field>
  )
})

Select.displayName = 'Select'
