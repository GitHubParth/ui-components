import React, { forwardRef, useEffect, useId, useRef, useState } from 'react'
import { Calendar, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '../internal/cn'
import { addDays, addMonths, parseISODate, toISODate } from '../internal/dates'
import { Field } from '../internal/Field'
import { splitFieldProps } from '../internal/fieldProps'
import { INNER_BUTTON, type ControlProps, type FieldProps } from '../internal/fieldStyles'
import { PickerTrigger } from '../internal/PickerTrigger'
import { Popover } from '../internal/Popover'
import { useControllable } from '../internal/useControllable'
import { useForwardedRef } from '../internal/useForwardedRef'

export interface DatePreset {
  label: string
  /** `YYYY-MM-DD`, or a function so relative dates are worked out when clicked. */
  value: string | (() => string)
}

export interface DatePickerOwnProps extends FieldProps, ControlProps {
  /** `YYYY-MM-DD`, or `''` for empty. */
  value?: string
  defaultValue?: string
  onChange?: (date: string) => void
  placeholder?: string
  leftIcon?: React.ReactNode
  minDate?: string
  maxDate?: string
  /** Extra days to block, on top of `minDate` / `maxDate`. */
  isDateDisabled?: (date: string) => boolean
  /** BCP 47 tag, e.g. `en-GB`. Defaults to the browser's language. */
  locale?: string
  /** How the chosen date reads in the field. The value itself stays `YYYY-MM-DD`. */
  displayFormat?: Intl.DateTimeFormatOptions
  /** 0 is Sunday, 1 is Monday. */
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6
  /** `false` hides the shortcut row. */
  presets?: DatePreset[] | false
  clearable?: boolean
  closeOnSelect?: boolean
  name?: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  inputClassName?: string
  menuClassName?: string
}

export interface DatePickerProps
  extends DatePickerOwnProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof DatePickerOwnProps | 'type' | 'children'> {}

const DEFAULT_PRESETS: DatePreset[] = [
  { label: 'Today', value: () => toISODate(new Date()) },
  { label: 'Tomorrow', value: () => toISODate(addDays(new Date(), 1)) },
  { label: 'In a week', value: () => toISODate(addDays(new Date(), 7)) },
]

export const DatePicker = forwardRef<HTMLButtonElement, DatePickerProps>((props, ref) => {
  const autoId = useId()
  const id = props.id ?? autoId
  const { field, aria, control } = splitFieldProps(props, id)
  const {
    value: valueProp,
    defaultValue = '',
    onChange,
    placeholder = 'Pick a date',
    leftIcon = <Calendar />,
    minDate,
    maxDate,
    isDateDisabled,
    locale,
    displayFormat = { dateStyle: 'medium' },
    weekStartsOn = 0,
    presets = DEFAULT_PRESETS,
    clearable = true,
    closeOnSelect = true,
    name,
    open: openProp,
    onOpenChange,
    className,
    inputClassName,
    menuClassName,
    onClick,
    ...rest
  } = control

  const trigger = useForwardedRef<HTMLButtonElement>(ref)
  const [value, setValue] = useControllable(valueProp, onChange, defaultValue)
  const [open, setOpen] = useControllable(openProp, onOpenChange, false)

  const parsed = parseISODate(value)
  const isBlocked = (iso: string) =>
    (minDate !== undefined && iso < minDate) ||
    (maxDate !== undefined && iso > maxDate) ||
    Boolean(isDateDisabled?.(iso))

  const pick = (iso: string) => {
    setValue(iso)
    if (closeOnSelect) {
      setOpen(false)
      trigger.current?.focus()
    }
  }

  return (
    <Field {...field}>
      <div className="relative">
        <PickerTrigger
          {...rest}
          {...aria}
          buttonRef={trigger}
          id={id}
          open={open}
          invalid={Boolean(field.error)}
          disabled={field.disabled}
          icon={leftIcon}
          display={parsed ? new Intl.DateTimeFormat(locale, displayFormat).format(parsed) : placeholder}
          isPlaceholder={!parsed}
          onClear={
            clearable && parsed && !field.disabled
              ? () => {
                  setValue('')
                  trigger.current?.focus()
                }
              : undefined
          }
          onClick={(e) => {
            onClick?.(e)
            setOpen(!open)
          }}
          className={cn(inputClassName, className)}
        />
        {name && <input type="hidden" name={name} value={value} disabled={field.disabled} />}
        <Popover
          open={open}
          onClose={() => setOpen(false)}
          anchorRef={trigger}
          role="dialog"
          aria-label="Choose a date"
          className={cn('w-74 p-3', menuClassName)}
        >
          <CalendarPanel
            value={value}
            onPick={pick}
            isBlocked={isBlocked}
            locale={locale}
            weekStartsOn={weekStartsOn}
          />
          {presets && presets.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5 border-t border-ui-line pt-3">
              {presets.map((preset) => {
                const iso = typeof preset.value === 'function' ? preset.value() : preset.value
                return (
                  <button
                    key={preset.label}
                    type="button"
                    disabled={isBlocked(iso)}
                    onClick={() => pick(iso)}
                    className="cursor-pointer rounded-ui-sm bg-ui-muted px-2.5 py-1 text-[13px] text-ui-ink-2 outline-none transition-colors hover:bg-ui-muted-hover hover:text-ui-ink focus-visible:ring-2 focus-visible:ring-ui-accent/50 disabled:pointer-events-none disabled:opacity-40"
                  >
                    {preset.label}
                  </button>
                )
              })}
            </div>
          )}
        </Popover>
      </div>
    </Field>
  )
})

DatePicker.displayName = 'DatePicker'

type View = 'days' | 'months' | 'years'

const CELL =
  'flex cursor-pointer items-center justify-center rounded-ui-sm text-[13px] tabular-nums outline-none transition-colors hover:bg-ui-muted focus-visible:ring-2 focus-visible:ring-ui-accent disabled:pointer-events-none disabled:opacity-30'
const CELL_ON = 'bg-ui-accent font-medium text-ui-accent-fg hover:bg-ui-accent-hover'

/** Mounted each time the popover opens, so it always starts from the current value. */
function CalendarPanel({
  value,
  onPick,
  isBlocked,
  locale,
  weekStartsOn,
}: {
  value: string
  onPick: (iso: string) => void
  isBlocked: (iso: string) => boolean
  locale?: string
  weekStartsOn: number
}) {
  const [cursor, setCursor] = useState(() => parseISODate(value) ?? new Date())
  const [view, setView] = useState<View>('days')
  const grid = useRef<HTMLDivElement>(null)
  // Bumped whenever keyboard focus should follow the cursor to its new cell.
  const [focusRequest, setFocusRequest] = useState(0)

  const year = cursor.getFullYear()
  const month = cursor.getMonth()
  const cursorISO = toISODate(cursor)
  const today = toISODate(new Date())

  useEffect(() => {
    grid.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus()
  }, [focusRequest])

  const go = (next: Date, focus = false) => {
    setCursor(next)
    if (focus) setFocusRequest((n) => n + 1)
  }
  const show = (next: View, date = cursor) => {
    setCursor(date)
    setView(next)
    setFocusRequest((n) => n + 1)
  }

  const step = { days: 1, months: 12, years: 144 }[view]
  const firstYear = year - (((year % 12) + 12) % 12)

  const onKeyDown = (e: React.KeyboardEvent) => {
    const columns = view === 'days' ? 7 : 3
    const shift = (n: number) =>
      view === 'days' ? addDays(cursor, n) : addMonths(cursor, view === 'months' ? n : n * 12)
    const weekday = (cursor.getDay() - weekStartsOn + 7) % 7
    const next = {
      ArrowLeft: () => shift(-1),
      ArrowRight: () => shift(1),
      ArrowUp: () => shift(-columns),
      ArrowDown: () => shift(columns),
      PageUp: () => addMonths(cursor, -step),
      PageDown: () => addMonths(cursor, step),
      Home: () => (view === 'days' ? addDays(cursor, -weekday) : cursor),
      End: () => (view === 'days' ? addDays(cursor, 6 - weekday) : cursor),
    }[e.key]
    if (!next) return
    e.preventDefault()
    go(next(), true)
  }

  const monthName = (m: number, style: 'long' | 'short') =>
    new Intl.DateTimeFormat(locale, { month: style }).format(new Date(2024, m, 1))

  const start = addDays(new Date(year, month, 1), -((new Date(year, month, 1).getDay() - weekStartsOn + 7) % 7))
  const days = Array.from({ length: 42 }, (_, i) => addDays(start, i))

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <button
          type="button"
          onClick={() => show(view === 'days' ? 'months' : view === 'months' ? 'years' : 'days')}
          className="inline-flex cursor-pointer items-center gap-1 rounded-ui-sm px-2 py-1 text-sm font-medium outline-none transition-colors hover:bg-ui-muted focus-visible:ring-2 focus-visible:ring-ui-accent/50"
        >
          <span aria-live="polite">
            {view === 'days' && `${monthName(month, 'long')} ${year}`}
            {view === 'months' && year}
            {view === 'years' && `${firstYear} to ${firstYear + 11}`}
          </span>
          <ChevronDown
            aria-hidden="true"
            className={cn('size-3.5 text-ui-ink-3 transition-transform', view !== 'days' && 'rotate-180')}
          />
        </button>
        <div className="flex gap-1">
          <button type="button" aria-label="Previous" onClick={() => go(addMonths(cursor, -step))} className={cn(INNER_BUTTON, 'p-1.5')}>
            <ChevronLeft className="size-4" />
          </button>
          <button type="button" aria-label="Next" onClick={() => go(addMonths(cursor, step))} className={cn(INNER_BUTTON, 'p-1.5')}>
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>

      {view === 'days' && (
        <div aria-hidden="true" className="mb-1 grid grid-cols-7 text-center text-xs text-ui-ink-3">
          {days.slice(0, 7).map((d) => (
            <div key={d.getDay()} className="py-1">
              {new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(d).slice(0, 2)}
            </div>
          ))}
        </div>
      )}

      <div
        ref={grid}
        role="group"
        onKeyDown={onKeyDown}
        className={cn('grid gap-0.5', view === 'days' ? 'grid-cols-7' : 'h-53 grid-cols-3 gap-1.5')}
      >
        {view === 'days' &&
          days.map((d) => {
            const iso = toISODate(d)
            return (
              <button
                key={iso}
                type="button"
                tabIndex={iso === cursorISO ? 0 : -1}
                aria-label={new Intl.DateTimeFormat(locale, { dateStyle: 'full' }).format(d)}
                aria-pressed={iso === value}
                aria-current={iso === today ? 'date' : undefined}
                aria-disabled={isBlocked(iso) || undefined}
                onClick={() => !isBlocked(iso) && onPick(iso)}
                className={cn(
                  CELL,
                  'relative h-8.5',
                  d.getMonth() !== month && 'text-ui-ink-3',
                  iso === today &&
                    'font-semibold text-ui-accent-ink after:absolute after:bottom-1 after:size-1 after:rounded-full after:bg-current',
                  iso === value && CELL_ON,
                  isBlocked(iso) && 'cursor-not-allowed line-through opacity-35 hover:bg-transparent'
                )}
              >
                {d.getDate()}
              </button>
            )
          })}
        {view === 'months' &&
          Array.from({ length: 12 }, (_, m) => (
            <button
              key={m}
              type="button"
              tabIndex={m === month ? 0 : -1}
              onClick={() => show('days', addMonths(cursor, m - month))}
              className={cn(CELL, m === month && CELL_ON)}
            >
              {monthName(m, 'short')}
            </button>
          ))}
        {view === 'years' &&
          Array.from({ length: 12 }, (_, i) => firstYear + i).map((y) => (
            <button
              key={y}
              type="button"
              tabIndex={y === year ? 0 : -1}
              onClick={() => show('months', addMonths(cursor, (y - year) * 12))}
              className={cn(CELL, y === year && CELL_ON)}
            >
              {y}
            </button>
          ))}
      </div>
    </div>
  )
}
