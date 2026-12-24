import React, { forwardRef, useId, useState } from 'react'
import { Check, ChevronDown, Copy } from 'lucide-react'
import { cn } from '../internal/cn'
import { hexToHsv, hsvToHex, normalizeHex, readableOn, type HSV } from '../internal/color'
import { Field } from '../internal/Field'
import { splitFieldProps } from '../internal/fieldProps'
import { INNER_BUTTON, type ControlProps, type FieldProps } from '../internal/fieldStyles'
import { PickerTrigger } from '../internal/PickerTrigger'
import { Popover } from '../internal/Popover'
import { useControllable } from '../internal/useControllable'
import { useForwardedRef } from '../internal/useForwardedRef'

export interface ColorPickerOwnProps extends FieldProps, ControlProps {
  /** Hex string, e.g. `#2563EB`. */
  value?: string
  defaultValue?: string
  onChange?: (color: string) => void
  placeholder?: string
  /** Preset colors. An empty array hides the section. */
  swatches?: string[]
  /** Hides the gradient area and hue slider, leaving only swatches. */
  swatchesOnly?: boolean
  closeOnSelect?: boolean
  name?: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
  inputClassName?: string
  menuClassName?: string
}

export interface ColorPickerProps
  extends ColorPickerOwnProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ColorPickerOwnProps | 'type' | 'children'> {}

const DEFAULT_SWATCHES = [
  '#0F172A', '#475569', '#94A3B8', '#FFFFFF', '#2563EB', '#60A5FA', '#0284C7', '#38BDF8',
  '#0F766E', '#2DD4BF', '#059669', '#34D399', '#D97706', '#FBBF24', '#E11D48', '#FB7185',
]

const clamp = (n: number) => Math.min(1, Math.max(0, n))

export const ColorPicker = forwardRef<HTMLButtonElement, ColorPickerProps>((props, ref) => {
  const autoId = useId()
  const id = props.id ?? autoId
  const { field, aria, control } = splitFieldProps(props, id)
  const {
    value: valueProp,
    defaultValue = '#2563EB',
    onChange,
    placeholder = 'Pick a color',
    swatches = DEFAULT_SWATCHES,
    swatchesOnly = false,
    closeOnSelect = false,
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
  const hex = normalizeHex(value)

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
          icon={<Chip color={hex} className="size-5" />}
          display={hex ?? placeholder}
          isPlaceholder={!hex}
          endIcon={<ChevronDown className={cn('transition-transform duration-200', open && 'rotate-180')} />}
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
          aria-label="Choose a color"
          className={cn('w-64 p-3', menuClassName)}
        >
          <div className="flex flex-col gap-3">
            {!swatchesOnly && <CustomColor hex={hex ?? '#000000'} onChange={setValue} />}
            {swatches.length > 0 && (
              <div className="grid grid-cols-8 gap-1.5">
                {swatches.map((swatch) => {
                  const active = normalizeHex(swatch) === hex
                  return (
                    <button
                      key={swatch}
                      type="button"
                      aria-label={swatch}
                      aria-pressed={active}
                      onClick={() => {
                        setValue(swatch)
                        if (closeOnSelect) {
                          setOpen(false)
                          trigger.current?.focus()
                        }
                      }}
                      style={{ backgroundColor: swatch, color: readableOn(swatch) }}
                      className="flex aspect-square cursor-pointer items-center justify-center rounded-ui-sm outline-none ring-1 ring-ui-ink/15 transition-transform duration-150 ring-inset hover:scale-110 focus-visible:ring-2 focus-visible:ring-ui-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ui-raised"
                    >
                      {active && <Check className="size-3.5 stroke-3" />}
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </Popover>
      </div>
    </Field>
  )
})

ColorPicker.displayName = 'ColorPicker'

function Chip({ color, className }: { color: string | null; className?: string }) {
  return (
    <span
      aria-hidden="true"
      style={{ backgroundColor: color ?? undefined }}
      className={cn('shrink-0 rounded-[5px] bg-ui-muted ring-1 ring-ui-ink/15 ring-inset', className)}
    />
  )
}

/** Saturation/brightness area, hue slider and hex box. */
function CustomColor({ hex, onChange }: { hex: string; onChange: (hex: string) => void }) {
  // Grays have no hue of their own, so the last hue is remembered instead of derived from `hex`.
  const [hsv, setHsv] = useState<HSV>(() => hexToHsv(hex))
  const [draft, setDraft] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  if (hsvToHex(hsv) !== hex) {
    const next = hexToHsv(hex)
    // Skip when rounding alone explains the difference, which would otherwise loop.
    if (hsvToHex(next) === hex) setHsv(next)
  }

  const update = (next: HSV) => {
    setHsv(next)
    onChange(hsvToHex(next))
  }

  const fromPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    update({ h: hsv.h, s: clamp((e.clientX - r.left) / r.width), v: clamp(1 - (e.clientY - r.top) / r.height) })
  }

  const onAreaKey = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 0.1 : 0.02
    const delta = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] }[e.key]
    if (!delta) return
    e.preventDefault()
    update({ h: hsv.h, s: clamp(hsv.s + delta[0]), v: clamp(hsv.v + delta[1]) })
  }

  const commitDraft = () => {
    const next = draft === null ? null : normalizeHex(draft)
    if (next) onChange(next)
    setDraft(null)
  }

  return (
    <>
      <div
        role="slider"
        tabIndex={0}
        aria-label="Saturation and brightness"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(hsv.s * 100)}
        aria-valuetext={`Saturation ${Math.round(hsv.s * 100)}%, brightness ${Math.round(hsv.v * 100)}%`}
        onKeyDown={onAreaKey}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          fromPointer(e)
        }}
        onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && fromPointer(e)}
        className="relative h-32 cursor-crosshair touch-none rounded-ui outline-none focus-visible:ring-2 focus-visible:ring-ui-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ui-raised"
        style={{
          background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent), hsl(${hsv.h} 100% 50%)`,
        }}
      >
        <span
          className="pointer-events-none absolute size-4 -translate-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgb(0_0_0/0.3),0_1px_3px_rgb(0_0_0/0.4)]"
          style={{ left: `${hsv.s * 100}%`, top: `${(1 - hsv.v) * 100}%`, backgroundColor: hex }}
        />
      </div>
      <input
        type="range"
        min={0}
        max={359}
        value={Math.round(hsv.h) % 360}
        aria-label="Hue"
        onChange={(e) => update({ ...hsv, h: Number(e.target.value) })}
        style={{ background: 'linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)' }}
        className="h-3 w-full cursor-pointer appearance-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ui-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ui-raised [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-transparent [&::-moz-range-thumb]:shadow-[0_0_0_1px_rgb(0_0_0/0.3)] [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-[0_0_0_1px_rgb(0_0_0/0.3),0_1px_3px_rgb(0_0_0/0.4)]"
      />
      <div className="flex items-center gap-2 rounded-ui border border-ui-line-strong bg-ui-field py-1 pr-1 pl-2 focus-within:border-ui-accent focus-within:ring-3 focus-within:ring-ui-accent/20">
        <Chip color={hex} className="size-5" />
        <input
          aria-label="Hex value"
          value={draft ?? hex}
          spellCheck={false}
          onChange={(e) => {
            setDraft(e.target.value)
            const next = normalizeHex(e.target.value)
            if (next && e.target.value.replace('#', '').length === 6) onChange(next)
          }}
          onBlur={commitDraft}
          onKeyDown={(e) => {
            if (e.key !== 'Enter') return
            e.preventDefault()
            commitDraft()
          }}
          className="h-6 min-w-0 flex-1 bg-transparent text-[13px] tabular-nums outline-none"
        />
        <button
          type="button"
          aria-label={copied ? 'Copied' : 'Copy hex value'}
          onClick={() => {
            navigator.clipboard?.writeText(hex).then(() => {
              setCopied(true)
              setTimeout(() => setCopied(false), 1400)
            })
          }}
          className={cn(INNER_BUTTON, copied && 'text-ui-success-ink')}
        >
          {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
        </button>
      </div>
    </>
  )
}
