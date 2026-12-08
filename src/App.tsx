import { useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Layers,
  ListChecks,
  MessageSquareQuote,
  Shuffle,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react'
import { Layout } from './components/Layout'
import {
  Card,
  Feedback,
  Hint,
  PrimaryButton,
  Progress,
  RestartButton,
  ScorePill,
  SectionTitle,
  StatBox,
} from './components/ui'
import { PostItCard } from './components/PostItCard'
import { DeckSummary } from './components/DeckSummary'
import { ovaConfig } from './ova.config'
import { CATEGORIA_POR_ID, CATEGORIAS, DICAS, FALAS, ROTACOES, shuffle, tipoLabel, type Tipo } from './components/data'

const TOTAL_PONTOS = FALAS.length * 10
const PONTOS_POR_ACERTO = 10

export default function App() {
  const [deck, setDeck] = useState(() => shuffle(FALAS))
  const [index, setIndex] = useState(0)
  const [respostas, setRespostas] = useState<Record<number, Tipo>>({})
  const [resumo, setResumo] = useState(false)

  const atual = deck[index]
  const resposta = atual ? respostas[atual.id] : undefined
  const respondidas = Object.keys(respostas).length
  const acertos = deck.filter((fala) => respostas[fala.id] === fala.tipo).length
  const score = acertos * PONTOS_POR_ACERTO
  const categoria = atual?.categoria ? CATEGORIA_POR_ID[atual.categoria] : null

  const responder = (tipo: Tipo) => {
    if (!atual || respostas[atual.id]) return
    setRespostas((current) => ({ ...current, [atual.id]: tipo }))
  }

  const proxima = () => {
    if (index >= deck.length - 1) {
      setResumo(true)
      return
    }
    setIndex((value) => value + 1)
  }

  const reiniciar = () => {
    setDeck(shuffle(FALAS))
    setIndex(0)
    setRespostas({})
    setResumo(false)
  }

  const estadoBotao = (tipo: Tipo) => {
    if (!resposta) {
      return tipo === 'funcional'
        ? 'bg-emerald-700 text-white shadow-lift hover:bg-emerald-800'
        : 'bg-violet-600 text-white shadow-lift hover:bg-violet-700'
    }
    const correto = tipo === atual.tipo
    const escolhido = resposta === tipo
    if (correto) {
      return tipo === 'funcional'
        ? 'bg-emerald-700 text-white ring-4 ring-emerald-200'
        : 'bg-violet-600 text-white ring-4 ring-violet-200'
    }
    if (escolhido) return 'bg-rose-600 text-white ring-4 ring-rose-200'
    return 'bg-slate-200 text-slate-500'
  }

  return (
    <Layout>
      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <span className="chip bg-brand-100 text-brand-700">Bloco F · Engenharia de Software</span>
          <h2 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">{ovaConfig.tituloCurto}</h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">{ovaConfig.subtitulo}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ScorePill score={score} total={TOTAL_PONTOS} />
          <RestartButton onClick={reiniciar} />
        </div>
      </div>

      {resumo ? (
        <DeckSummary deck={deck} respostas={respostas} score={score} total={TOTAL_PONTOS} onRestart={reiniciar} />
      ) : (
        <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
          <Card>
            <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
              <SectionTitle
                icon={<MessageSquareQuote size={18} />}
                title="O que o cliente pediu?"
                hint={`Cartão ${index + 1} de ${deck.length} · leia a fala e escolha a classificação`}
              />
              <span className="chip bg-amber-50 text-amber-800">
                <Trophy size={13} aria-hidden="true" /> {acertos} acerto{acertos === 1 ? '' : 's'}
              </span>
            </div>

            <div className="rounded-2xl bg-slate-100 p-4 [background-image:radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] sm:p-6">
              <PostItCard fala={atual} rotacao={ROTACOES[index % ROTACOES.length]} />
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 min-[380px]:grid-cols-2" role="group" aria-label="Classificação da fala">
              {(['funcional', 'nao-funcional'] as Tipo[]).map((tipo) => {
                const isFuncional = tipo === 'funcional'
                const Icon = isFuncional ? CheckCircle2 : Layers
                const correto = resposta ? tipo === atual.tipo : false
                const escolhido = resposta === tipo
                return (
                  <button
                    key={tipo}
                    type="button"
                    onClick={() => responder(tipo)}
                    disabled={Boolean(resposta)}
                    aria-label={`Classificar como ${isFuncional ? 'requisito funcional' : 'requisito não funcional'}`}
                    aria-pressed={escolhido}
                    className={`relative flex min-h-[92px] flex-col items-center justify-center gap-1 rounded-2xl px-3 py-3 text-center transition active:scale-[0.98] disabled:cursor-default ${estadoBotao(tipo)}`}
                  >
                    <Icon size={26} aria-hidden="true" />
                    <span className="text-base font-black leading-tight">{isFuncional ? 'Funcional' : 'Não funcional'}</span>
                    <span className="text-[11px] font-bold leading-tight opacity-80">
                      {isFuncional ? 'O sistema FAZ algo' : 'COMO o sistema deve ser'}
                    </span>
                    {resposta && correto ? (
                      <CheckCircle2 size={18} className="absolute right-2 top-2" aria-hidden="true" />
                    ) : null}
                    {resposta && escolhido && !correto ? (
                      <XCircle size={18} className="absolute right-2 top-2" aria-hidden="true" />
                    ) : null}
                  </button>
                )
              })}
            </div>

            <div className="mt-4">
              {resposta ? (
                <Feedback
                  status={resposta === atual.tipo ? 'correct' : 'wrong'}
                  title={resposta === atual.tipo ? 'Classificação correta!' : 'Quase! Veja por quê.'}
                >
                  <p className="font-extrabold">
                    {tipoLabel(atual.tipo)}
                    {categoria ? ` · ${categoria.nome}` : ''}
                  </p>
                  <p className="mt-1">{atual.justificativa}</p>
                  <div className="mt-2 rounded-lg bg-white/70 px-2.5 py-2">
                    <p className="text-[10px] font-black uppercase tracking-wide text-slate-500">Como documentar</p>
                    <p className="font-mono text-[11px] font-bold leading-snug text-slate-800">{atual.reescrita}</p>
                  </div>
                </Feedback>
              ) : (
                <Hint>{DICAS[index % DICAS.length]}</Hint>
              )}
            </div>

            <div className="mt-4">
              <Progress value={respondidas} max={deck.length} label="Falas classificadas" />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-semibold text-slate-500">
                {resposta ? 'Leia a justificativa e siga para a próxima fala.' : 'Escolha um dos dois botões para revelar a resposta.'}
              </p>
              {resposta ? (
                <PrimaryButton onClick={proxima} aria-label={index === deck.length - 1 ? 'Ver resumo final' : 'Ir para a próxima fala'}>
                  {index === deck.length - 1 ? 'Ver resumo' : 'Próxima fala'}
                  <ArrowRight size={16} aria-hidden="true" />
                </PrimaryButton>
              ) : null}
            </div>
          </Card>

          <div className="space-y-4">
            <Card>
              <SectionTitle icon={<ListChecks size={18} />} title="Guia rápido" hint="Duas perguntas para não errar" />

              <div className="space-y-2">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                  <p className="flex items-center gap-1.5 text-sm font-black text-emerald-900">
                    <CheckCircle2 size={15} aria-hidden="true" /> Requisito funcional (RF)
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-emerald-900/80">
                    Diz o que o sistema deve <strong>fazer</strong>: uma tela, um cálculo, um envio, um relatório.
                  </p>
                  <p className="mt-1 text-[11px] font-bold italic text-emerald-800">“O sistema deve permitir…”</p>
                </div>

                <div className="rounded-xl border border-violet-200 bg-violet-50 p-3">
                  <p className="flex items-center gap-1.5 text-sm font-black text-violet-900">
                    <Layers size={15} aria-hidden="true" /> Requisito não funcional (RNF)
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-violet-900/80">
                    Diz <strong>como</strong> o sistema deve ser ou se comportar: rápido, seguro, acessível, compatível
                    com uma lei.
                  </p>
                  <p className="mt-1 text-[11px] font-bold italic text-violet-800">“O sistema deve atender ao critério…”</p>
                </div>
              </div>

              <p className="mt-4 text-[10px] font-black uppercase tracking-[0.14em] text-slate-500">
                Tipos de requisito não funcional
              </p>
              <ul className="mt-2 space-y-1.5">
                {CATEGORIAS.map((item) => {
                  const Icon = item.icon
                  return (
                    <li key={item.id} className="flex items-start gap-2 rounded-lg bg-slate-50 px-2 py-1.5">
                      <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md ${item.chip}`}>
                        <Icon size={13} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-slate-800">{item.nome}</p>
                        <p className="text-[10px] leading-snug text-slate-500">{item.descricao}</p>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </Card>

            <Card>
              <SectionTitle icon={<Sparkles size={18} />} title="Placar da rodada" hint="Cada acerto vale 10 pontos" />
              <div className="grid grid-cols-3 gap-2">
                <StatBox label="Acertos" value={acertos} tone="good" />
                <StatBox label="Erros" value={respondidas - acertos} tone="warn" />
                <StatBox label="Faltam" value={deck.length - respondidas} />
              </div>

              <div className="mt-3">
                <Progress value={respondidas} max={deck.length} label="Progresso do baralho" />
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5" aria-label="Mapa dos cartões">
                {deck.map((fala, i) => {
                  const dada = respostas[fala.id]
                  const estado = !dada
                    ? i === index
                      ? 'bg-brand-500 ring-2 ring-brand-200'
                      : 'bg-slate-200'
                    : dada === fala.tipo
                      ? 'bg-emerald-500'
                      : 'bg-rose-500'
                  return (
                    <span
                      key={fala.id}
                      className={`h-3 w-3 rounded-full ${estado}`}
                      title={`Cartão ${i + 1}`}
                      aria-hidden="true"
                    />
                  )
                })}
              </div>

              <div className="mt-4">
                <Hint>
                  <span className="flex items-start gap-1.5">
                    <ClipboardList size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>
                      Anote no caderno uma fala de cada tipo. Depois transforme-a em requisito começando com “O sistema
                      deve…”.
                    </span>
                  </span>
                </Hint>
              </div>
            </Card>
          </div>
        </div>
      )}

      {resumo ? (
        <div className="mt-4 flex justify-center">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <Shuffle size={14} aria-hidden="true" /> Novas rodadas embaralham as falas dos clientes.
          </p>
        </div>
      ) : null}
    </Layout>
  )
}
