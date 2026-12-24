import type React from 'react'
import { cn } from '../../components/internal/cn'

/** Plain text where `backticks` become inline code. */
export function Text({ children }: { children: string }) {
  return children.split(/(`[^`]+`)/).map((part, i) =>
    part.startsWith('`') ? (
      <code
        key={i}
        className={cn('rounded-[4px] bg-ui-muted px-1 py-0.5 font-mono text-[0.88em]', part.length < 28 ? 'whitespace-nowrap' : '[overflow-wrap:anywhere]')}
      >
        {part.slice(1, -1)}
      </code>
    ) : (
      part
    )
  )
}

/** Section heading. Links such as `#/button/props` scroll to its id, and it is listed under "On this page". */
export function Heading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} data-toc className="scroll-mt-20 text-xl leading-7 font-semibold tracking-[-0.015em]">
      {children}
    </h2>
  )
}

export function PageTitle({ title, children }: { title: string; children: string }) {
  return (
    <header>
      <h1 className="text-[1.75rem] leading-9 font-bold tracking-[-0.025em]">{title}</h1>
      <p className="mt-1.5 max-w-[40rem] text-base leading-6.5 text-ui-ink-2">
        <Text>{children}</Text>
      </p>
    </header>
  )
}
