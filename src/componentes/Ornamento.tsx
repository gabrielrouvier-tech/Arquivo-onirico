import type { ReactNode } from 'react'

export function Ornamento({ children }: { children?: ReactNode }) {
  return (
    <div className="ornamento" aria-hidden="true">
      <span className="ornamento-linha" />
      <span className="ornamento-sinal">{children ?? '✶'}</span>
      <span className="ornamento-linha" />
    </div>
  )
}
