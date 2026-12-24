import { useMemo, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { highlight } from 'sugar-high'
import { Button } from '@thepadhiar/ui-components'

export interface CodeFile {
  name: string
  code: string
}

/** Always dark, so code is recognizable at a glance and never confused with a component. */
export function CodeBlock({ code, files, plain }: { code?: string; files?: CodeFile[]; plain?: boolean }) {
  const all = files ?? [{ name: '', code: code ?? '' }]
  const [active, setActive] = useState(0)
  const current = all[active]?.code ?? ''
  const html = useMemo(() => (plain ? null : highlight(current)), [current, plain])

  return (
    <div className="dark relative bg-doc-code text-ui-ink">
      {all.length > 1 && (
        <div className="flex gap-1 px-3 pt-3">
          {all.map((file, i) => (
            <button
              key={file.name}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className="cursor-pointer rounded-ui-sm px-2 py-1 font-mono text-xs text-ui-ink-2 outline-none hover:text-ui-ink focus-visible:ring-2 focus-visible:ring-ui-accent aria-pressed:bg-ui-muted aria-pressed:text-ui-ink"
            >
              {file.name}
            </button>
          ))}
        </div>
      )}
      <CopyButton text={current} className="absolute top-2.5 right-2.5 z-10 bg-doc-code" />
      <pre className="ui-scroll max-h-112 overflow-auto py-4 pr-24 pl-5 font-mono text-[13px] leading-[1.7]" tabIndex={0} aria-label="Code">
        {html === null ? <code>{current}</code> : <code dangerouslySetInnerHTML={{ __html: html }} />}
      </pre>
    </div>
  )
}

export function CopyButton({ text, className }: { text: string; className?: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <Button
      variant="ghost"
      size="xs"
      className={className}
      leftIcon={copied ? <Check /> : <Copy />}
      onClick={async () => {
        await navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 1500)
      }}
    >
      {copied ? 'Copied' : 'Copy'}
    </Button>
  )
}
