import React, { forwardRef, useEffect, useId, useRef } from 'react'
import { Clock } from 'lucide-react'
import { cn } from '../internal/cn'
import { Field } from '../internal/Field'
import { splitFieldProps } from '../internal/fieldProps'
import type { ControlProps, FieldProps } from '../internal/fieldStyles'
import { PickerTrigger } from '../internal/PickerTrigger'
import { Popover } from '../internal/Popover'
import { useControllable } from '../internal/useControllable'
import { useForwardedRef } from '../internal/useForwardedRef'

export interface TimePickerOwnProps extends FieldProps, ControlProps {
  /** 24-hour `HH:mm`, or `''` for empty. */
  value?: string
  defaultValue?: string
  onChange?: (time: string) => void
  placeholder?: string
  leftIcon?: React.ReactNode
  /** Shows AM/PM. The value is 24-hour either way. */
  use12Hours?: boolean
  /** Gap between the minutes on offer. */
  minuteStep?: number
  /** Earliest allowed time, `HH:mm`. */
  minTime?: string
  /** Latest allowed time, `HH:mm`. */
  maxTime?: string
  /** Shortcut that fills in the current time. */
  showNow?: boolean
  clearable?: boolean
  name?: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  inputClassName?: string
  menuClassName?: string
}

export interface TimePickerProps
  extends TimePickerOwnProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof TimePickerOwnProps | 'type' | 'children'> {}

const pad = (n: number) => String(n).padStart(2, '0')

function parseTime(value: string) {
  const match = /^(\d{1,2}):(\d{2})/.exec(value)
  return match ? { hour: Number(match[1]), minute: Number(match[2]) } : null
}

export const TimePicker = forwardRef<HTMLButtonElement, TimePickerProps>((props, ref) => {
  const autoId = useId()
  const id = props.id ?? autoId
  const { field, aria, control } = splitFieldProps(props, id)
  const {
    value: valueProp,
    defaultValue = '',
    onChange,
    placeholder = 'Pick a time',
    leftIcon = <Clock />,
    use12Hours = true,
    minuteStep = 5,
    minTime,
    maxTime,
    showNow = true,
    clearable = true,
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

  const time = parseTime(value)
  const hour = time?.hour ?? 9
  const minute = time?.minute ?? 0
  const pm = hour >= 12

  const inRange = (t: string) => (!minTime || t >= minTime) && (!maxTime || t <= maxTime)
  // An hour is reachable when any part of it is in range; the minute is then nudged into range.
  const hourAllowed = (h: number) => inRange(`${pad(h)}:00`) || inRange(`${pad(h)}:59`) || [minTime, maxTime].some((t) => t?.startsWith(pad(h)))
  const set = (h: number, m: number) => {
    let next = `${pad(h)}:${pad(m)}`
    if (minTime && next < minTime) next = minTime
    if (maxTime && next > maxTime) next = maxTime
    setValue(next)
  }

  const step = Math.max(1, Math.min(60, Math.floor(minuteStep)))
  const minutes = Array.from({ length: Math.ceil(60 / step) }, (_, i) => i * step)
  if (time && !minutes.includes(minute)) {
    minutes.push(minute)
    minutes.sort((a, b) => a - b)
  }

  const display = time
    ? use12Hours
      ? `${hour % 12 || 12}:${pad(minute)} ${pm ? 'PM' : 'AM'}`
      : `${pad(hour)}:${pad(minute)}`
    : placeholder

  const hours = use12Hours ? [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] : Array.from({ length: 24 }, (_, i) => i)
  const to24 = (h: number, isPM: boolean) => (use12Hours ? (h % 12) + (isPM ? 12 : 0) : h)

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
          display={display}
          isPlaceholder={!time}
          onClear={
            clearable && time && !field.disabled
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
          aria-label="Choose a time"
          className={cn('min-w-44', menuClassName)}
        >
          <div className="flex h-54 divide-x divide-ui-line">
            <Column
              label="Hour"
              autoFocus
              items={hours.map((h) => ({
                key: h,
                text: pad(h),
                selected: Boolean(time) && to24(h, pm) === hour,
                disabled: !hourAllowed(to24(h, pm)),
                pick: () => set(to24(h, pm), minute),
              }))}
            />
            <Column
              label="Minute"
              items={minutes.map((m) => ({
                key: m,
                text: pad(m),
                selected: Boolean(time) && m === minute,
                disabled: !inRange(`${pad(hour)}:${pad(m)}`),
                pick: () => set(hour, m),
              }))}
            />
            {use12Hours && (
              <Column
                label="AM or PM"
                items={['AM', 'PM'].map((text, i) => ({
                  key: text,
                  text,
                  selected: Boolean(time) && pm === Boolean(i),
                  disabled: i ? maxTime !== undefined && maxTime < '12:00' : minTime !== undefined && minTime >= '12:00',
                  pick: () => set((hour % 12) + i * 12, minute),
                }))}
              />
            )}
          </div>
          <div className="flex items-center justify-between border-t border-ui-line p-2">
            {showNow ? (
              <button
                type="button"
                onClick={() => {
                  const now = new Date()
                  set(now.getHours(), now.getMinutes())
                }}
                className="cursor-pointer rounded-ui-sm px-2 py-1 text-[13px] text-ui-ink-2 outline-none hover:bg-ui-muted hover:text-ui-ink focus-visible:ring-2 focus-visible:ring-ui-accent/50"
              >
                Now
              </button>
            ) : (
              <span />
            )}
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                trigger.current?.focus()
              }}
              className="cursor-pointer rounded-ui-sm px-2 py-1 text-[13px] font-medium text-ui-accent-ink outline-none hover:bg-ui-accent-soft focus-visible:ring-2 focus-visible:ring-ui-accent/50"
            >
              Done
            </button>
          </div>
        </Popover>
      </div>
    </Field>
  )
})

TimePicker.displayName = 'TimePicker'

interface ColumnItem {
  key: string | number
  text: string
  selected: boolean
  disabled: boolean
  pick: () => void
}

/** One scrolling list. Up/Down moves inside it, Left/Right moves to the neighbouring list. */
function Column({ label, items, autoFocus }: { label: string; items: ColumnItem[]; autoFocus?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const selectedIndex = items.findIndex((i) => i.selected)
  const tabStop = selectedIndex >= 0 ? selectedIndex : items.findIndex((i) => !i.disabled)

  useEffect(() => {
    const el = ref.current
    const current = el?.querySelector<HTMLElement>('[tabindex="0"]')
    if (!el || !current) return
    el.scrollTop = current.offsetTop - el.clientHeight / 2 + current.clientHeight / 2
    if (autoFocus) current.focus({ preventScroll: true })
  }, [autoFocus])

  const onKeyDown = (e: React.KeyboardEvent) => {
    const buttons = [...e.currentTarget.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')]
    const i = buttons.indexOf(document.activeElement as HTMLButtonElement)
    let target: HTMLElement | null | undefined
    if (e.key === 'ArrowDown') target = buttons[(i + 1) % buttons.length]
    else if (e.key === 'ArrowUp') target = buttons[(i - 1 + buttons.length) % buttons.length]
    else if (e.key === 'ArrowRight') target = e.currentTarget.nextElementSibling?.querySelector<HTMLElement>('[tabindex="0"]')
    else if (e.key === 'ArrowLeft') target = e.currentTarget.previousElementSibling?.querySelector<HTMLElement>('[tabindex="0"]')
    else return
    e.preventDefault()
    target?.focus()
  }

  return (
    <div
      ref={ref}
      role="listbox"
      aria-label={label}
      onKeyDown={onKeyDown}
      className="ui-scroll relative flex flex-1 flex-col gap-0.5 overflow-y-auto overscroll-contain p-1.5"
    >
      {items.map((item, i) => (
        <button
          key={item.key}
          type="button"
          role="option"
          aria-selected={item.selected}
          tabIndex={i === tabStop ? 0 : -1}
          disabled={item.disabled}
          onClick={item.pick}
          className={cn(
            'shrink-0 cursor-pointer rounded-ui-sm px-3 py-1.5 text-center text-[13px] tabular-nums outline-none transition-colors hover:bg-ui-muted focus-visible:ring-2 focus-visible:ring-ui-accent disabled:pointer-events-none disabled:opacity-30',
            item.selected && 'bg-ui-accent font-medium text-ui-accent-fg hover:bg-ui-accent-hover'
          )}
        >
          {item.text}
        </button>
      ))}
    </div>
  )
}
