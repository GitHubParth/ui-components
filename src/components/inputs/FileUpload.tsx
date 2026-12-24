import React, { forwardRef, useEffect, useId, useRef, useState } from 'react'
import { FileText, UploadCloud, X } from 'lucide-react'
import { cn } from '../internal/cn'
import { Field } from '../internal/Field'
import { splitFieldProps } from '../internal/fieldProps'
import { INNER_BUTTON, type FieldProps } from '../internal/fieldStyles'
import { describeAccept, formatFileSize, matchesAccept } from '../internal/files'
import { useControllable } from '../internal/useControllable'
import { useForwardedRef } from '../internal/useForwardedRef'

export interface UploadedFileItem {
  id: string
  file: File
  previewUrl?: string
}

export interface FileRejection {
  file: File
  reason: 'type' | 'size' | 'count'
  message: string
}

export interface FileUploadOwnProps extends FieldProps {
  value?: File[]
  defaultValue?: File[]
  onChange?: (files: File[]) => void
  /** Called with the files that were refused, and why. */
  onReject?: (rejections: FileRejection[]) => void
  multiple?: boolean
  accept?: string
  maxSizeMB?: number
  /** Only applies when `multiple` is on. */
  maxFiles?: number
  /** `compact` is a single row for tight layouts. */
  variant?: 'default' | 'compact'
  icon?: React.ReactNode
  title?: React.ReactNode
  /** Line under the title. Defaults to the accepted types and size limit. */
  hint?: React.ReactNode
  showFileList?: boolean
  /** Upload progress for a file, 0 to 100. Draws a bar while below 100. */
  getProgress?: (file: File, index: number) => number | undefined
  renderFile?: (file: File, remove: () => void) => React.ReactNode
  dropzoneClassName?: string
  fileClassName?: string
}

export interface FileUploadProps
  extends FileUploadOwnProps,
    Omit<React.InputHTMLAttributes<HTMLInputElement>, keyof FileUploadOwnProps | 'type'> {}

const NONE: File[] = []

export const FileUpload = forwardRef<HTMLInputElement, FileUploadProps>((props, ref) => {
  const autoId = useId()
  const id = props.id ?? autoId
  const { field, aria, control } = splitFieldProps(props, id)
  const {
    value: valueProp,
    defaultValue = NONE,
    onChange,
    onReject,
    multiple = true,
    accept,
    maxSizeMB = 10,
    maxFiles = 5,
    variant = 'default',
    icon = <UploadCloud />,
    title,
    hint,
    showFileList = true,
    getProgress,
    renderFile,
    dropzoneClassName,
    fileClassName,
    className,
    ...rest
  } = control

  const inputRef = useForwardedRef<HTMLInputElement>(ref)
  const [files, setFiles] = useControllable(valueProp, onChange, defaultValue)
  const [rejections, setRejections] = useState<FileRejection[]>([])
  const [dragging, setDragging] = useState(false)
  const compact = variant === 'compact'

  // Keep the native input in step so `name` submits exactly what the list shows.
  useEffect(() => {
    if (!inputRef.current || typeof DataTransfer === 'undefined') return
    const transfer = new DataTransfer()
    files.forEach((f) => transfer.items.add(f))
    inputRef.current.files = transfer.files
  }, [inputRef, files])

  const add = (incoming: File[]) => {
    if (field.disabled || incoming.length === 0) return
    const refused: FileRejection[] = []
    const ok = incoming.filter((file) => {
      if (!matchesAccept(file, accept)) {
        refused.push({ file, reason: 'type', message: `${file.name} is not an accepted file type.` })
        return false
      }
      if (file.size > maxSizeMB * 1024 * 1024) {
        refused.push({ file, reason: 'size', message: `${file.name} is larger than ${maxSizeMB} MB.` })
        return false
      }
      return true
    })
    const limit = multiple ? maxFiles : 1
    const merged = multiple ? [...files, ...ok] : ok
    merged.slice(limit).forEach((file) =>
      refused.push({
        file,
        reason: 'count',
        message: `${file.name} was not added. The limit is ${limit} ${limit === 1 ? 'file' : 'files'}.`,
      })
    )
    setRejections(refused)
    if (refused.length > 0) onReject?.(refused)
    if (ok.length > 0) setFiles(merged.slice(0, limit))
  }

  const remove = (index: number) => {
    setRejections([])
    setFiles(files.filter((_, i) => i !== index))
  }

  return (
    <Field
      {...field}
      labelAddon={
        field.labelAddon ??
        (multiple && files.length > 0 ? (
          <span className="tabular-nums">
            {files.length} of {maxFiles}
          </span>
        ) : undefined)
      }
      error={
        field.error ||
        (rejections.length > 0 && (
          <span className="flex flex-col">
            {rejections.map((r, i) => (
              <span key={i}>{r.message}</span>
            ))}
          </span>
        ))
      }
    >
      {/* A label, so clicking anywhere opens the picker and the real input keeps keyboard focus. */}
      <label
        htmlFor={id}
        onDragEnter={(e) => {
          e.preventDefault()
          if (!field.disabled) setDragging(true)
        }}
        onDragOver={(e) => e.preventDefault()}
        onDragLeave={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragging(false)
        }}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          add([...e.dataTransfer.files])
        }}
        className={cn(
          'group/drop relative flex cursor-pointer items-center rounded-ui-lg border border-dashed border-ui-line-strong bg-ui-field transition-colors duration-150 hover:border-ui-accent/60 hover:bg-ui-accent-soft/40 has-focus-visible:border-ui-accent has-focus-visible:ring-3 has-focus-visible:ring-ui-accent/20',
          compact ? 'gap-3 px-3 py-2.5' : 'flex-col justify-center gap-4 px-6 py-8 text-center',
          dragging && 'border-solid border-ui-accent bg-ui-accent-soft hover:bg-ui-accent-soft',
          field.error && 'border-ui-danger',
          field.disabled && 'pointer-events-none opacity-50',
          dropzoneClassName,
          className
        )}
      >
        <input
          {...rest}
          {...aria}
          ref={inputRef}
          id={id}
          type="file"
          multiple={multiple}
          accept={accept}
          disabled={field.disabled}
          required={field.required && files.length === 0}
          onChange={(e) => add([...(e.target.files ?? [])])}
          className="sr-only"
        />
        {compact ? (
          <span className="inline-flex shrink-0 text-ui-ink-3 [&_svg]:size-4.5">{icon}</span>
        ) : (
          <span aria-hidden="true" className="relative">
            {/* A second sheet slides out from behind on hover and while dragging. */}
            <span
              className={cn(
                'absolute inset-0 rounded-ui-lg border border-ui-line-strong bg-ui-muted transition-transform duration-300 ease-out group-hover/drop:translate-x-1.5 group-hover/drop:rotate-10',
                dragging && 'translate-x-2.5 rotate-14'
              )}
            />
            <span
              className={cn(
                'relative flex size-12 items-center justify-center rounded-ui-lg border border-ui-line-strong bg-ui-raised text-ui-ink-2 shadow-ui-xs transition-transform duration-300 ease-out group-hover/drop:-translate-x-0.5 group-hover/drop:-rotate-3 [&_svg]:size-5',
                dragging && '-translate-y-1.5 text-ui-accent-ink'
              )}
            >
              {icon}
            </span>
          </span>
        )}
        <span className="min-w-0">
          <span className="block text-sm font-medium text-ui-ink">
            {dragging
              ? 'Drop to add'
              : (title ?? (
                  <>
                    <span className="text-ui-accent-ink">Choose {multiple ? 'files' : 'a file'}</span> or drag{' '}
                    {multiple ? 'them' : 'it'} here
                  </>
                ))}
          </span>
          <span className="mt-0.5 block text-[13px] leading-5 text-ui-ink-3">
            {hint ?? `${describeAccept(accept)}, up to ${maxSizeMB} MB${multiple ? ' each' : ''}`}
          </span>
        </span>
      </label>

      {showFileList && files.length > 0 && (
        <ul className="flex flex-col gap-1.5">
          {files.map((file, i) => {
            const key = `${file.name}-${file.size}-${file.lastModified}-${i}`
            if (renderFile) return <li key={key}>{renderFile(file, () => remove(i))}</li>
            const progress = getProgress?.(file, i)
            const uploading = progress !== undefined && progress < 100
            return (
              <li
                key={key}
                className={cn(
                  'flex animate-ui-message items-center gap-3 rounded-ui border border-ui-line bg-ui-surface p-2 pr-2.5',
                  fileClassName
                )}
              >
                <Thumbnail file={file} />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm leading-5 text-ui-ink">{file.name}</div>
                  <div className="text-[13px] leading-5 text-ui-ink-3 tabular-nums">
                    {formatFileSize(file.size)}
                    {uploading && `, ${Math.round(progress)}% uploaded`}
                  </div>
                  {uploading && (
                    <div
                      role="progressbar"
                      aria-label={`Uploading ${file.name}`}
                      aria-valuenow={Math.round(progress)}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="mt-1 h-1 overflow-hidden rounded-full bg-ui-muted-hover"
                    >
                      <div
                        className="h-full rounded-full bg-ui-accent transition-[width] duration-300"
                        style={{ width: `${Math.max(0, progress)}%` }}
                      />
                    </div>
                  )}
                </div>
                {!field.disabled && (
                  <button
                    type="button"
                    aria-label={`Remove ${file.name}`}
                    onClick={() => remove(i)}
                    className={cn(INNER_BUTTON, 'p-1.5')}
                  >
                    <X className="size-4" />
                  </button>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </Field>
  )
})

FileUpload.displayName = 'FileUpload'

function Thumbnail({ file }: { file: File }) {
  const img = useRef<HTMLImageElement>(null)
  const isImage = file.type.startsWith('image/')

  // The object URL lives exactly as long as this thumbnail, so previews never leak memory.
  useEffect(() => {
    if (!isImage || !img.current) return
    const url = URL.createObjectURL(file)
    img.current.src = url
    return () => URL.revokeObjectURL(url)
  }, [file, isImage])

  return isImage ? (
    <img ref={img} alt="" className="size-10 shrink-0 rounded-ui-sm bg-ui-muted object-cover" />
  ) : (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-ui-sm bg-ui-muted text-ui-ink-3">
      <FileText className="size-4.5" />
    </span>
  )
}
