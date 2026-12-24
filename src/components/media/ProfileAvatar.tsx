import React, { forwardRef, useState } from 'react'
import { Camera, User } from 'lucide-react'
import { cn } from '../internal/cn'

export type AvatarShape = 'circle' | 'square' | 'rounded' | 'squircle'
export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
export type AvatarStatus = 'online' | 'offline' | 'busy' | 'away'
export type AvatarColor = 'neutral' | 'blue' | 'sky' | 'emerald' | 'amber' | 'rose' | 'auto'

export interface ProfileAvatarOwnProps {
  src?: string
  alt?: string
  /** Used for the initials, and as the alt text when `alt` is not set. */
  name?: string
  /** Shown when there is neither a working image nor a name. */
  fallbackIcon?: React.ReactNode
  shape?: AvatarShape
  /** A named size, or any number of pixels. */
  size?: AvatarSize | number
  /** Tint behind the initials. `auto` picks one from the name, so a person keeps their color. */
  color?: AvatarColor
  /** Outline that separates the avatar from what it overlaps, e.g. in a stack. */
  ring?: boolean
  status?: AvatarStatus
  showStatus?: boolean
  isEditable?: boolean
  onEditClick?: (event: React.MouseEvent<HTMLButtonElement>) => void
  editLabel?: string
  /** Extra attributes for the inner `<img>`, e.g. `loading` or `srcSet`. */
  imgProps?: Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'>
}

export interface ProfileAvatarProps
  extends ProfileAvatarOwnProps,
    Omit<React.HTMLAttributes<HTMLSpanElement>, keyof ProfileAvatarOwnProps | 'children'> {}

const SIZE: Record<AvatarSize, number> = { xs: 24, sm: 32, md: 40, lg: 56, xl: 80, '2xl': 112 }

const SHAPE: Record<AvatarShape, string> = {
  circle: 'rounded-full',
  square: 'rounded-none',
  rounded: 'rounded-ui-lg',
  squircle: 'rounded-[28%]',
}

const COLOR: Record<Exclude<AvatarColor, 'auto'>, string> = {
  neutral: 'bg-ui-muted-hover text-ui-ink-2',
  blue: 'bg-ui-accent-soft text-ui-accent-ink',
  sky: 'bg-ui-info-soft text-ui-info-ink',
  emerald: 'bg-ui-success-soft text-ui-success-ink',
  amber: 'bg-ui-warning-soft text-ui-warning-ink',
  rose: 'bg-ui-danger-soft text-ui-danger-ink',
}
const AUTO = ['blue', 'sky', 'emerald', 'amber', 'rose'] as const

const STATUS: Record<AvatarStatus, { dot: string; label: string }> = {
  online: { dot: 'bg-emerald-500', label: 'Online' },
  busy: { dot: 'bg-rose-500', label: 'Busy' },
  away: { dot: 'bg-amber-400', label: 'Away' },
  offline: { dot: 'bg-slate-400', label: 'Offline' },
}

function initialsOf(name: string | undefined): string {
  const parts = name?.trim().split(/\s+/).filter(Boolean) ?? []
  if (parts.length === 0) return ''
  const letters = parts.length === 1 ? [...parts[0]].slice(0, 2) : [[...parts[0]][0], [...parts[parts.length - 1]][0]]
  return letters.join('').toUpperCase()
}

function colorOf(name: string | undefined) {
  let hash = 0
  for (const c of name ?? '') hash = (hash * 31 + c.charCodeAt(0)) >>> 0
  return AUTO[hash % AUTO.length]
}

export const ProfileAvatar = forwardRef<HTMLSpanElement, ProfileAvatarProps>(
  (
    {
      src,
      alt,
      name,
      fallbackIcon = <User />,
      shape = 'circle',
      size = 'md',
      color = 'neutral',
      ring = false,
      status = 'online',
      showStatus = false,
      isEditable = false,
      onEditClick,
      editLabel = 'Change photo',
      imgProps,
      className,
      style,
      ...props
    },
    ref
  ) => {
    // Remember which URL failed, so a new `src` gets its own chance.
    const [failedSrc, setFailedSrc] = useState<string>()
    const px = typeof size === 'number' ? size : (SIZE[size] ?? SIZE.md)
    const initials = initialsOf(name)
    const label = alt ?? name ?? 'Profile picture'
    const showImage = src && src !== failedSrc
    const statusInfo = STATUS[status] ?? STATUS.online
    const dot = Math.max(8, Math.round(px * 0.24))

    return (
      <span
        {...props}
        ref={ref}
        style={{ width: px, height: px, fontSize: Math.max(10, px * 0.38), ...style }}
        className={cn('relative inline-flex shrink-0 align-middle select-none', SHAPE[shape], className)}
      >
        <span
          className={cn(
            'relative flex size-full items-center justify-center overflow-hidden rounded-[inherit] leading-none font-medium [&_svg]:size-[1.15em]',
            COLOR[color === 'auto' ? colorOf(name) : color],
            ring && 'ring-2 ring-ui-surface'
          )}
        >
          {showImage ? (
            <img
              {...imgProps}
              src={src}
              alt={label}
              onError={(e) => {
                setFailedSrc(src)
                imgProps?.onError?.(e)
              }}
              className={cn('size-full object-cover', imgProps?.className)}
            />
          ) : (
            <span role="img" aria-label={label} className="inline-flex">
              {initials || fallbackIcon}
            </span>
          )}
          <span aria-hidden="true" className="absolute inset-0 rounded-[inherit] ring-1 ring-ui-ink/10 ring-inset" />
          {isEditable && (
            <button
              type="button"
              aria-label={editLabel}
              title={editLabel}
              onClick={onEditClick}
              className="absolute inset-0 flex cursor-pointer items-center justify-center rounded-[inherit] bg-black/55 text-white opacity-0 outline-none transition-opacity duration-150 hover:opacity-100 focus-visible:opacity-100"
            >
              <Camera aria-hidden="true" />
            </button>
          )}
        </span>
        {showStatus && (
          <span
            role="img"
            aria-label={statusInfo.label}
            title={statusInfo.label}
            style={{ width: dot, height: dot }}
            className={cn(
              'absolute rounded-full ring-2 ring-ui-surface',
              shape === 'circle' ? 'right-0 bottom-0' : '-right-0.5 -bottom-0.5',
              statusInfo.dot
            )}
          />
        )}
      </span>
    )
  }
)

ProfileAvatar.displayName = 'ProfileAvatar'
