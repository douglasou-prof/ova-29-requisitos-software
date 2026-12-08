import { MessageSquareQuote } from 'lucide-react'
import type { Fala } from './data'

type Props = {
  fala: Fala
  rotacao?: string
}

export function PostItCard({ fala, rotacao = '-rotate-1' }: Props) {
  return (
    <article
      className={`relative mx-auto w-full max-w-md rounded-lg ${fala.corPapel} ${rotacao} p-5 pt-7 shadow-[0_22px_40px_-24px_rgba(15,23,42,0.55)] transition-transform sm:p-6 sm:pt-8`}
      aria-label={`Fala de ${fala.cliente.nome}`}
    >
      <span
        className="absolute -top-2.5 left-1/2 h-5 w-24 -translate-x-1/2 -rotate-2 rounded-sm bg-white/70 shadow-sm ring-1 ring-white/60"
        aria-hidden="true"
      />

      <div className="flex items-center gap-3">
        <span
          className={`grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br ${fala.cliente.cor} text-sm font-black text-white shadow`}
          aria-hidden="true"
        >
          {fala.cliente.iniciais}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-black text-slate-900">{fala.cliente.nome}</p>
          <p className="truncate text-[11px] font-semibold text-slate-700/70">{fala.cliente.papel}</p>
        </div>
        <MessageSquareQuote className="ml-auto shrink-0 text-slate-900/25" size={26} aria-hidden="true" />
      </div>

      <p className="mt-4 text-lg font-extrabold leading-snug text-slate-900 sm:text-xl">“{fala.fala}”</p>

      <p className="mt-4 border-t border-slate-900/10 pt-2 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-900/50">
        {fala.contexto}
      </p>
    </article>
  )
}
