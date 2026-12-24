import React, { forwardRef, useId, useRef, useState } from 'react'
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

export interface MultiSelectOption extends BaseOption {
  /** Any CSS color. Draws a small dot on the selected tag. */
  badgeColor?: string
}

export interface MultiSelectOwnProps extends FieldProps, ControlProps {
  options: MultiSelectOption[]
  value?: string[]
  defaultValue?: string[]
  onChange?: (value: string[], options: MultiSelectOption[]) => void
  placeholder?: string
  leftIcon?: React.ReactNode
  searchable?: boolean
  searchPlaceholder?: string
  onSearchChange?: (query: string) => void
  filterOption?: (option: MultiSelectOption, query: string) => boolean
  clearable?: boolean
  /** Tags shown before the rest collapse into "+N". */
  maxVisibleTags?: number
  /** Upper limit on how many options can be chosen. */
  maxSelected?: number
  showSelectAll?: boolean
  isLoading?: boolean
  emptyMessage?: React.ReactNode
  renderOption?: (option: MultiSelectOption, state: { selected: boolean; active: boolean }) => React.ReactNode
  renderTag?: (option: MultiSelectOption, remove: () => void) => React.ReactNode
  /** Submits one entry per value with a native `<form>`. */
  name?: string
  maxMenuHeight?: number
  open?: boolean
  onOpenChange?: (open: boolean) => void
  buttonClassName?: string
  tagClassName?: string
  menuClassName?: string
}

export interface MultiSelectProps
  extends MultiSelectOwnProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof MultiSelectOwnProps | 'type' | 'children'> {}

const NONE: string[] = []

export const MultiSelect = forwardRef<HTMLButtonElement, MultiSelectProps>((props, ref) => {
  const autoId = useId()
  const id = props.id ?? autoId
  const { field, aria, control } = splitFieldProps(props, id)
  const {
    options,
    value: valueProp,
    defaultValue = NONE,
    onChange,
    placeholder = 'Select options',
    leftIcon,
    searchable = true,
    searchPlaceholder = 'Search',
    onSearchChange,
    filterOption,
    clearable = true,
    maxVisibleTags = 3,
    maxSelected,
    showSelectAll = maxSelected === undefined,
    isLoading,
    emptyMessage = 'No options found',
    renderOption,
    renderTag,
    name,
    maxMenuHeight = 280,
    open: openProp,
    onOpenChange,
    size,
    variant,
    className,
    buttonClassName,
    tagClassName,
    menuClassName,
    onClick,
    onKeyDown,
    ...rest
  } = control

  const box = useRef<HTMLDivElement>(null)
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

  const isFull = maxSelected !== undefined && value.length >= maxSelected
  const selected = options.filter((o) => value.includes(o.value))
  // At the limit, only already-chosen options stay clickable (to be removed).
  const visible = visibleOptions(options, searchable ? query : '', filterOption).map((o) =>
    isFull && !value.includes(o.value) ? { ...o, disabled: true } : o
  )

  const commit = (next: string[]) => {
    setValue(next)
    onChange?.(next, options.filter((o) => next.includes(o.value)))
  }
  const remove = (v: string) => commit(value.filter((x) => x !== v))
  const toggle = (option: MultiSelectOption) =>
    value.includes(option.value) ? remove(option.value) : commit([...value, option.value])

  const enabled = options.filter((o) => !o.disabled).map((o) => o.value)
  const allSelected = enabled.length > 0 && enabled.every((v) => value.includes(v))
  const toggleAll = () => {
    // Disabled options keep whatever state they have.
    const locked = value.filter((v) => !enabled.includes(v))
    commit(allSelected ? locked : [...locked, ...enabled])
  }

  const list = useListbox({
    items: visible,
    open,
    setOpen,
    onPick: toggle,
    initialIndex: () => visible.findIndex((o) => value.includes(o.value)),
    typeahead: !searchable,
  })

  const hidden = selected.length - maxVisibleTags
  const showClear = clearable && selected.length > 0 && !field.disabled

  return (
    <Field {...field}>
      <div
        ref={box}
        className={cn(
          controlClass({ size, variant, invalid: Boolean(field.error), disabled: field.disabled, open }),
          'relative flex items-center gap-2 py-1 has-[[role=combobox]:focus-visible]:border-ui-accent has-[[role=combobox]:focus-visible]:ring-3 has-[[role=combobox]:focus-visible]:ring-ui-accent/20',
          buttonClassName,
          className
        )}
      >
        {/* Covers the whole box; tags and icons sit above it and let clicks through. */}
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
            if (e.defaultPrevented) return
            if (e.key === 'Backspace' && value.length > 0) commit(value.slice(0, -1))
            else list.onKeyDown(e)
          }}
          className="absolute inset-0 cursor-pointer rounded-[inherit] outline-none"
        >
          <span className="sr-only">
            {selected.length > 0 ? selected.map((o) => o.label).join(', ') : placeholder}
          </span>
        </button>

        {leftIcon && (
          <span className="pointer-events-none relative inline-flex shrink-0 text-ui-ink-3 [&_svg]:size-4">{leftIcon}</span>
        )}
        <div className="pointer-events-none relative flex min-w-0 flex-1 flex-wrap items-center gap-1">
          {selected.length === 0 && (
            <span aria-hidden="true" className="truncate text-ui-ink-3">
              {placeholder}
            </span>
          )}
          {selected.slice(0, maxVisibleTags).map((o) =>
            renderTag ? (
              <span key={o.value} className="pointer-events-auto inline-flex">
                {renderTag(o, () => remove(o.value))}
              </span>
            ) : (
              <span
                key={o.value}
                className={cn(
                  'inline-flex max-w-full items-center gap-1.5 rounded-ui-sm bg-ui-muted py-0.5 pr-0.5 pl-2 text-[13px] leading-5 text-ui-ink',
                  variant === 'filled' && 'bg-ui-surface',
                  field.disabled && 'pr-2',
                  tagClassName
                )}
              >
                {o.badgeColor && (
                  <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: o.badgeColor }} />
                )}
                {o.icon && <span className="inline-flex shrink-0 text-ui-ink-3 [&_svg]:size-3.5">{o.icon}</span>}
                <span className="truncate">{o.label}</span>
                {!field.disabled && (
                  <button
                    type="button"
                    aria-label={`Remove ${o.label}`}
                    onClick={() => remove(o.value)}
                    className={cn(INNER_BUTTON, 'pointer-events-auto p-0.75')}
                  >
                    <X className="size-3" />
                  </button>
                )}
              </span>
            )
          )}
          {hidden > 0 && (
            <span className="px-1 text-[13px] text-ui-ink-2 tabular-nums">+{hidden} more</span>
          )}
        </div>
        {showClear && (
          <button
            type="button"
            aria-label="Clear all"
            onClick={() => {
              commit(value.filter((v) => options.find((o) => o.value === v)?.disabled))
              trigger.current?.focus()
            }}
            className={cn(INNER_BUTTON, 'relative')}
          >
            <X className="size-3.5" />
          </button>
        )}
        <ChevronDown
          aria-hidden="true"
          className={cn(
            'pointer-events-none relative size-4 shrink-0 text-ui-ink-3 transition-transform duration-200',
            open && 'rotate-180'
          )}
        />

        {name &&
          value.map((v) => <input key={v} type="hidden" name={name} value={v} disabled={field.disabled} />)}

        <Popover
          open={open}
          onClose={() => setOpen(false)}
          anchorRef={box}
          returnFocusRef={trigger}
          matchWidth
          className={cn('min-w-56', menuClassName)}
        >
          <OptionList
            id={`${id}-list`}
            labelledBy={field.label ? `${id}-label` : undefined}
            multiple
            options={visible}
            isSelected={(o) => value.includes(o.value)}
            activeIndex={list.activeIndex}
            setActiveIndex={list.setActiveIndex}
            onPick={toggle}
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
            header={
              (showSelectAll || maxSelected !== undefined) && (
                <div className="flex items-center justify-between border-b border-ui-line px-3.5 py-2 text-[13px] text-ui-ink-3">
                  <span className="tabular-nums">
                    {value.length}
                    {maxSelected !== undefined ? ` of ${maxSelected}` : ''} selected
                  </span>
                  {showSelectAll && (
                    <button
                      type="button"
                      onClick={toggleAll}
                      className="cursor-pointer rounded-ui-sm font-medium text-ui-accent-ink outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ui-accent/50"
                    >
                      {allSelected ? 'Deselect all' : 'Select all'}
                    </button>
                  )}
                </div>
              )
            }
          />
        </Popover>
      </div>
    </Field>
  )
})

MultiSelect.displayName = 'MultiSelect'
