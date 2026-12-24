import React, { useEffect, useRef } from 'react'
import { Check, Loader2, Search } from 'lucide-react'
import { cn } from './cn'

export interface BaseOption {
  value: string
  label: string
  description?: string
  icon?: React.ReactNode
  /** Short text shown at the right edge of the row. */
  badge?: React.ReactNode
  /** Options sharing a group are listed under one heading. */
  group?: string
  disabled?: boolean
}

interface OptionListProps<T extends BaseOption> {
  id: string
  labelledBy?: string
  options: T[]
  isSelected: (option: T) => boolean
  activeIndex: number
  setActiveIndex: (index: number) => void
  onPick: (option: T) => void
  onKeyDown: (e: React.KeyboardEvent) => void
  multiple?: boolean
  search?: { value: string; onChange: (value: string) => void; placeholder: string }
  isLoading?: boolean
  emptyMessage: React.ReactNode
  maxHeight: number
  renderOption?: (option: T, state: { selected: boolean; active: boolean }) => React.ReactNode
  header?: React.ReactNode
}

/** Search box, grouped rows, loading and empty states. Shared by Select and MultiSelect. */
export function OptionList<T extends BaseOption>({
  id,
  labelledBy,
  options,
  isSelected,
  activeIndex,
  setActiveIndex,
  onPick,
  onKeyDown,
  multiple,
  search,
  isLoading,
  emptyMessage,
  maxHeight,
  renderOption,
  header,
}: OptionListProps<T>) {
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView?.({ block: 'nearest' })
  }, [activeIndex])

  return (
    <>
      {search && (
        <div className="flex items-center gap-2 border-b border-ui-line px-3">
          <Search aria-hidden="true" className="size-4 shrink-0 text-ui-ink-3" />
          <input
            data-autofocus
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={id}
            aria-activedescendant={activeIndex >= 0 ? `${id}-${activeIndex}` : undefined}
            aria-label={search.placeholder}
            value={search.value}
            placeholder={search.placeholder}
            onChange={(e) => search.onChange(e.target.value)}
            onKeyDown={onKeyDown}
            className="h-10 min-w-0 flex-1 bg-transparent text-base text-ui-ink outline-none placeholder:text-ui-ink-3 sm:text-sm"
          />
        </div>
      )}
      {header}
      <div
        ref={listRef}
        id={id}
        role="listbox"
        aria-labelledby={labelledBy}
        aria-multiselectable={multiple || undefined}
        aria-busy={isLoading || undefined}
        style={{ maxHeight }}
        className="ui-scroll overflow-y-auto overscroll-contain p-1"
        // Keep focus on the trigger or search box so the keyboard keeps working after a click.
        onMouseDown={(e) => e.preventDefault()}
      >
        {isLoading ? (
          <div className="flex items-center justify-center gap-2 px-3 py-6 text-ui-ink-3">
            <Loader2 aria-hidden="true" className="size-4 animate-spin" />
            Loading
          </div>
        ) : options.length === 0 ? (
          <div className="px-3 py-6 text-center text-ui-ink-3">{emptyMessage}</div>
        ) : (
          options.map((option, i) => {
            const selected = isSelected(option)
            const active = i === activeIndex
            const startsGroup = option.group && option.group !== options[i - 1]?.group
            return (
              <React.Fragment key={option.value}>
                {startsGroup && (
                  <div role="presentation" className="px-2.5 pt-2.5 pb-1 text-xs font-medium text-ui-ink-3">
                    {option.group}
                  </div>
                )}
                <div
                  id={`${id}-${i}`}
                  role="option"
                  aria-selected={selected}
                  aria-disabled={option.disabled || undefined}
                  data-active={active}
                  onPointerMove={() => !option.disabled && !active && setActiveIndex(i)}
                  onClick={() => !option.disabled && onPick(option)}
                  className={cn(
                    'flex cursor-pointer items-center gap-2.5 rounded-ui-sm px-2.5 py-2 select-none',
                    active && 'bg-ui-muted',
                    option.disabled && 'cursor-not-allowed opacity-45'
                  )}
                >
                  {multiple && <SelectionBox checked={selected} />}
                  {renderOption ? (
                    <div className="min-w-0 flex-1">{renderOption(option, { selected, active })}</div>
                  ) : (
                    <>
                      {option.icon && (
                        <span className="inline-flex shrink-0 text-ui-ink-3 [&_svg]:size-4">{option.icon}</span>
                      )}
                      <span className="min-w-0 flex-1">
                        <span className={cn('block truncate leading-5', selected && 'font-medium')}>
                          {option.label}
                        </span>
                        {option.description && (
                          <span className="block truncate text-[13px] leading-5 text-ui-ink-3">
                            {option.description}
                          </span>
                        )}
                      </span>
                      {option.badge && (
                        <span className="shrink-0 rounded-ui-sm bg-ui-muted-hover px-1.5 py-0.5 text-xs text-ui-ink-2">
                          {option.badge}
                        </span>
                      )}
                    </>
                  )}
                  {!multiple && (
                    <Check
                      aria-hidden="true"
                      className={cn('size-4 shrink-0 text-ui-accent-ink', !selected && 'invisible')}
                    />
                  )}
                </div>
              </React.Fragment>
            )
          })
        )}
      </div>
    </>
  )
}

function SelectionBox({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex size-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors',
        checked ? 'border-ui-accent bg-ui-accent text-ui-accent-fg' : 'border-ui-line-strong bg-ui-field'
      )}
    >
      {checked && <Check className="size-3 stroke-3 [&_path]:animate-ui-check" />}
    </span>
  )
}
