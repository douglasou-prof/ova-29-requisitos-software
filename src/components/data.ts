import { Gauge, HandHeart, Lock, Scale, ShieldCheck, Smartphone } from 'lucide-react'

export type Tipo = 'funcional' | 'nao-funcional'
export type CategoriaId = 'desempenho' | 'seguranca' | 'usabilidade' | 'portabilidade' | 'legal' | 'restricao'

export type Cliente = {
  nome: string
  papel: string
  iniciais: string
  cor: string
}

export type Fala = {
  id: number
  cliente: Cliente
  contexto: string
  fala: string
  tipo: Tipo
  categoria: CategoriaId | null
  justificativa: string
  reescrita: string
  corPapel: string
}

export type Categoria = {
  id: CategoriaId
  nome: string
  icon: typeof Gauge
  descricao: string
  chip: string
}

export const CATEGORIAS: Categoria[] = [
  {
    id: 'desempenho',
    nome: 'Desempenho',
    icon: Gauge,
    descricao: 'tempo de resposta, velocidade, quantidade de usuários simultâneos',
    chip: 'bg-amber-100 text-amber-900',
  },
  {
    id: 'seguranca',
    nome: 'Segurança',
    icon: ShieldCheck,
    descricao: 'proteção dos dados, senhas criptografadas, controle de acesso',
    chip: 'bg-rose-100 text-rose-900',
  },
  {
    id: 'usabilidade',
    nome: 'Usabilidade',
    icon: HandHeart,
    descricao: 'facilidade de uso, acessibilidade, aprendizado rápido',
    chip: 'bg-emerald-100 text-emerald-900',
  },
  {
    id: 'portabilidade',
    nome: 'Portabilidade',
    icon: Smartphone,
    descricao: 'onde o sistema roda: celular, tablet, outro sistema operacional',
    chip: 'bg-sky-100 text-sky-900',
  },
  {
    id: 'legal',
    nome: 'Legal',
    icon: Scale,
    descricao: 'leis e normas que o sistema precisa cumprir, como a LGPD',
    chip: 'bg-violet-100 text-violet-900',
  },
  {
    id: 'restricao',
    nome: 'Restrição',
    icon: Lock,
    descricao: 'tecnologia obrigatória, licença, prazo ou orçamento definidos',
    chip: 'bg-slate-200 text-slate-800',
  },
]

export const CATEGORIA_POR_ID: Record<CategoriaId, Categoria> = CATEGORIAS.reduce(
  (acc, item) => ({ ...acc, [item.id]: item }),
  {} as Record<CategoriaId, Categoria>,
)

export const ROTACOES = ['-rotate-1', 'rotate-1', 'rotate-0', 'rotate-2', '-rotate-2', 'rotate-1']

export const FALAS: Fala[] = [
  {
    id: 1,
    cliente: {
      nome: 'Dona Marli',
      papel: 'Dona da padaria Pão Quentinho',
      iniciais: 'DM',
      cor: 'from-rose-400 to-orange-400',
    },
    contexto: 'Primeira reunião de levantamento de requisitos',
    fala: 'Quero uma tela de login com e-mail e senha para os meus clientes.',
    tipo: 'funcional',
    categoria: null,
    justificativa:
      'A fala descreve uma função que o sistema deve executar: autenticar o cliente. Diz o que o sistema FAZ, por isso é um requisito funcional.',
    reescrita: 'RF-01: O sistema deve permitir que o cliente faça login com e-mail e senha.',
    corPapel: 'bg-amber-100 text-slate-900',
  },
  {
    id: 2,
    cliente: {
      nome: 'Seu Antônio',
      papel: 'Gerente do mercadinho Bom Preço',
      iniciais: 'SA',
      cor: 'from-amber-400 to-yellow-500',
    },
    contexto: 'Conversa sobre a lentidão do sistema atual',
    fala: 'O sistema precisa carregar em menos de 2 segundos, senão o pessoal desiste.',
    tipo: 'nao-funcional',
    categoria: 'desempenho',
    justificativa:
      'A fala não pede uma nova função: estabelece um critério de qualidade para todas as telas. Tempo de resposta é um requisito não funcional de desempenho.',
    reescrita: 'RNF-01 (desempenho): O sistema deve carregar qualquer tela em até 2 segundos.',
    corPapel: 'bg-sky-100 text-slate-900',
  },
  {
    id: 3,
    cliente: {
      nome: 'Bia',
      papel: 'Coordenadora da ONG Mãos Unidas',
      iniciais: 'B',
      cor: 'from-emerald-400 to-teal-500',
    },
    contexto: 'Visita ao escritório da ONG',
    fala: 'Deve funcionar no celular, porque nossa equipe faz o cadastro na rua.',
    tipo: 'nao-funcional',
    categoria: 'portabilidade',
    justificativa:
      'A frase define ONDE o sistema precisa rodar, e não o que ele faz. É uma restrição de ambiente: requisito não funcional de portabilidade.',
    reescrita: 'RNF-02 (portabilidade): O sistema deve funcionar em navegadores de celulares Android e iOS.',
    corPapel: 'bg-lime-100 text-slate-900',
  },
  {
    id: 4,
    cliente: {
      nome: 'Carla',
      papel: 'Dona da loja Estilo & Cia',
      iniciais: 'C',
      cor: 'from-fuchsia-400 to-pink-500',
    },
    contexto: 'Fechamento do mês na loja',
    fala: 'Preciso emitir um relatório de vendas em PDF todo fim de mês.',
    tipo: 'funcional',
    categoria: null,
    justificativa:
      'Gerar um relatório é uma ação concreta que o sistema deve realizar para a usuária. É um requisito funcional.',
    reescrita: 'RF-02: O sistema deve gerar um relatório mensal de vendas em formato PDF.',
    corPapel: 'bg-rose-100 text-slate-900',
  },
  {
    id: 5,
    cliente: {
      nome: 'Sônia',
      papel: 'Secretária da Associação de Moradores',
      iniciais: 'S',
      cor: 'from-violet-400 to-purple-500',
    },
    contexto: 'Reunião com a comissão de acessibilidade',
    fala: 'O sistema deve ser acessível a pessoas cegas, que usam leitor de tela.',
    tipo: 'nao-funcional',
    categoria: 'usabilidade',
    justificativa:
      'Acessibilidade é um critério de qualidade de uso que vale para o sistema inteiro. É um requisito não funcional de usabilidade (acessibilidade).',
    reescrita:
      'RNF-03 (usabilidade): O sistema deve atender à WCAG 2.1 nível AA e ser compatível com leitores de tela.',
    corPapel: 'bg-violet-100 text-slate-900',
  },
  {
    id: 6,
    cliente: {
      nome: 'Tiago',
      papel: 'Atendente da lanchonete do Zé',
      iniciais: 'T',
      cor: 'from-orange-400 to-amber-500',
    },
    contexto: 'Treinamento da equipe de atendimento',
    fala: 'Preciso de um botão para cancelar o pedido quando o cliente desiste.',
    tipo: 'funcional',
    categoria: null,
    justificativa:
      'A fala pede uma funcionalidade específica: cancelar um pedido. Descreve o que o sistema faz, então é um requisito funcional.',
    reescrita: 'RF-03: O sistema deve permitir que o atendente cancele um pedido em aberto.',
    corPapel: 'bg-orange-100 text-slate-900',
  },
  {
    id: 7,
    cliente: {
      nome: 'Fernanda',
      papel: 'Gestora de TI da clínica VidaBem',
      iniciais: 'F',
      cor: 'from-sky-400 to-blue-500',
    },
    contexto: 'Alinhamento com a diretoria da clínica',
    fala: 'Só pode usar software livre; a diretoria não quer pagar licença.',
    tipo: 'nao-funcional',
    categoria: 'restricao',
    justificativa:
      'A frase impõe uma restrição técnica e de custo sobre como o sistema será construído, sem descrever uma função. É um requisito não funcional de restrição.',
    reescrita: 'RNF-04 (restrição): O sistema deve usar apenas componentes com licença de software livre.',
    corPapel: 'bg-teal-100 text-slate-900',
  },
  {
    id: 8,
    cliente: {
      nome: 'Ravi',
      papel: 'Empreendedor do food truck Sabor de Rua',
      iniciais: 'R',
      cor: 'from-lime-400 to-green-500',
    },
    contexto: 'Pedido feito pelo formulário do site',
    fala: 'O cadastro deve enviar um e-mail de confirmação para o cliente.',
    tipo: 'funcional',
    categoria: null,
    justificativa:
      'Enviar e-mail após o cadastro é um comportamento que o sistema deve executar. É um requisito funcional.',
    reescrita: 'RF-04: O sistema deve enviar um e-mail de confirmação após o cadastro do cliente.',
    corPapel: 'bg-amber-100 text-slate-900',
  },
  {
    id: 9,
    cliente: {
      nome: 'Lúcia',
      papel: 'Bibliotecária do campus',
      iniciais: 'L',
      cor: 'from-cyan-400 to-sky-500',
    },
    contexto: 'Planejamento da semana de matrícula',
    fala: 'Precisa suportar 500 usuários simultâneos sem travar.',
    tipo: 'nao-funcional',
    categoria: 'desempenho',
    justificativa:
      'A fala define uma capacidade do sistema (quantos usuários ao mesmo tempo), não uma função. É um requisito não funcional de desempenho e escalabilidade.',
    reescrita: 'RNF-05 (desempenho): O sistema deve suportar 500 usuários simultâneos sem degradação.',
    corPapel: 'bg-sky-100 text-slate-900',
  },
  {
    id: 10,
    cliente: {
      nome: 'Jorge',
      papel: 'Dono da oficina Mecânica Rápida',
      iniciais: 'J',
      cor: 'from-red-400 to-rose-500',
    },
    contexto: 'Conversa com o contador da oficina',
    fala: 'Deve seguir a LGPD, porque guardamos CPF e endereço dos clientes.',
    tipo: 'nao-funcional',
    categoria: 'legal',
    justificativa:
      'Cumprir uma lei é uma obrigação que vale para todo o sistema, sem criar uma função nova. É um requisito não funcional legal (conformidade com a LGPD).',
    reescrita: 'RNF-06 (legal): O sistema deve cumprir a LGPD (Lei nº 13.709/2018) no tratamento de dados pessoais.',
    corPapel: 'bg-rose-100 text-slate-900',
  },
  {
    id: 11,
    cliente: {
      nome: 'Irene',
      papel: 'Coordenadora do Centro de Convivência',
      iniciais: 'I',
      cor: 'from-purple-400 to-fuchsia-500',
    },
    contexto: 'Organização das inscrições do bingo',
    fala: 'Quero exportar a lista de inscritos para uma planilha.',
    tipo: 'funcional',
    categoria: null,
    justificativa:
      'Exportar dados é uma operação que o sistema deve oferecer à usuária. É um requisito funcional.',
    reescrita: 'RF-05: O sistema deve exportar a lista de inscritos em formato de planilha (.xlsx).',
    corPapel: 'bg-fuchsia-100 text-slate-900',
  },
  {
    id: 12,
    cliente: {
      nome: 'Seu Nilton',
      papel: 'Presidente do clube dos aposentados',
      iniciais: 'SN',
      cor: 'from-slate-400 to-slate-600',
    },
    contexto: 'Teste com os sócios mais velhos',
    fala: 'A interface deve ser simples para idosos: letras grandes e poucos cliques.',
    tipo: 'nao-funcional',
    categoria: 'usabilidade',
    justificativa:
      'A frase não pede uma função: define COMO a interface deve ser para um público específico. É um requisito não funcional de usabilidade.',
    reescrita:
      'RNF-07 (usabilidade): A interface deve usar fontes grandes e fluxos com no máximo 3 passos, validados com usuários idosos.',
    corPapel: 'bg-lime-100 text-slate-900',
  },
]

export function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export const DICAS = [
  'Pergunte-se: a frase diz o que o sistema FAZ (funcional) ou COMO ele deve ser (não funcional)?',
  'Palavras como “rápido”, “bonito”, “fácil”, “seguro” e “compatível” quase sempre indicam requisito não funcional.',
  'Se a fala pede uma tela, um botão, um relatório ou um envio automático, provavelmente é funcional.',
  'Requisitos não funcionais valem para o sistema inteiro; funcionais descrevem ações específicas.',
  'Leis, padrões e licenças também são requisitos: entram como não funcionais (legal ou restrição).',
  'Uma boa documentação começa com “O sistema deve…” e evita adjetivos vagos como “amigável”.',
]

export const tipoLabel = (tipo: Tipo) => (tipo === 'funcional' ? 'Requisito funcional (RF)' : 'Requisito não funcional (RNF)')
