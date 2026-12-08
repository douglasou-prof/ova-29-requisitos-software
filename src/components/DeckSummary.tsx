import { CheckCircle2, Shuffle, Trophy, XCircle } from 'lucide-react'
import type { Fala, Tipo } from './data'
import { CATEGORIA_POR_ID } from './data'
import { Card, Hint, PrimaryButton, Progress } from './ui'

type Props = {
  deck: Fala[]
  respostas: Record<number, Tipo>
  score: number
  total: number
  onRestart: () => void
}

function mensagem(acertos: number, total: number) {
  if (acertos === total) return 'Perfeito! Você classificou todas as falas como um analista experiente.'
  if (acertos >= total * 0.75) return 'Muito bom! Revise só os casos que passaram batido.'
  if (acertos >= total * 0.5) return 'Bom começo! O guia rápido ajuda a separar o “o quê” do “como”.'
  return 'Vale revisar o guia: procure verbos de ação (RF) e critérios de qualidade (RNF).'
}

export function DeckSummary({ deck, respostas, score, total, onRestart }: Props) {
  const acertos = deck.filter((fala) => respostas[fala.id] === fala.tipo).length

  return (
    <Card>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lift">
            <Trophy size={28} aria-hidden="true" />
          </span>
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.14em] text-brand-600">Baralho concluído</p>
            <h2 className="text-xl font-black text-slate-900 sm:text-2xl">
              Você acertou {acertos} de {deck.length}
            </h2>
            <p className="text-sm text-slate-600">
              {score} de {total} pontos · {mensagem(acertos, deck.length)}
            </p>
          </div>
        </div>
        <PrimaryButton onClick={onRestart} aria-label="Embaralhar e jogar novamente">
          <Shuffle size={16} aria-hidden="true" /> Jogar de novo
        </PrimaryButton>
      </div>

      <div className="mt-4">
        <Progress value={acertos} max={deck.length} label="Classificações corretas" />
      </div>

      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        {deck.map((fala, index) => {
          const resposta = respostas[fala.id]
          const acertou = resposta === fala.tipo
          const categoria = fala.categoria ? CATEGORIA_POR_ID[fala.categoria] : null
          const CategoriaIcon = categoria?.icon
          return (
            <div
              key={fala.id}
              className={`rounded-xl border p-3 ${acertou ? 'border-emerald-200 bg-emerald-50/60' : 'border-rose-200 bg-rose-50/60'}`}
            >
              <div className="flex items-start gap-2">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-[11px] font-black text-slate-600 shadow-sm">
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-black leading-snug text-slate-900">“{fala.fala}”</p>
                  <p className="mt-0.5 text-[10px] font-semibold text-slate-500">
                    {fala.cliente.nome} · {fala.cliente.papel}
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    <span
                      className={`chip ${fala.tipo === 'funcional' ? 'bg-emerald-100 text-emerald-900' : 'bg-violet-100 text-violet-900'}`}
                    >
                      {fala.tipo === 'funcional' ? 'Funcional' : 'Não funcional'}
                    </span>
                    {categoria ? (
                      <span className={`chip ${categoria.chip}`}>
                        {CategoriaIcon ? <CategoriaIcon size={12} aria-hidden="true" /> : null} {categoria.nome}
                      </span>
                    ) : null}
                  </div>
                  {!acertou && resposta ? (
                    <p className="mt-1 text-[10px] font-bold text-rose-700">
                      Você marcou: {resposta === 'funcional' ? 'Funcional' : 'Não funcional'}
                    </p>
                  ) : null}
                  <p className="mt-1.5 rounded-md bg-white/80 px-2 py-1 font-mono text-[10px] font-bold leading-snug text-slate-700">
                    {fala.reescrita}
                  </p>
                </div>
                {acertou ? (
                  <CheckCircle2 size={18} className="shrink-0 text-emerald-600" aria-label="Você acertou" />
                ) : (
                  <XCircle size={18} className="shrink-0 text-rose-600" aria-label="Você errou" />
                )}
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-4">
        <Hint>
          Repare no padrão das reescritas: “O sistema deve…” + uma ação = requisito funcional. “O sistema deve…” + um
          critério de qualidade (tempo, lei, dispositivo, acessibilidade) = requisito não funcional.
        </Hint>
      </div>
    </Card>
  )
}
