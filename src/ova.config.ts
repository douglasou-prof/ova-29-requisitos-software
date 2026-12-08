export type OvaConfig = {
  numero: number
  slug: string
  titulo: string
  tituloCurto: string
  subtitulo: string
  disciplina: string
  disciplinasVinculadas: string[]
  descricao: string
  objetivos: string[]
  publico: string
  categoria: string
  autor: {
    nome: string
    cargo: string
    instituicao: string
    campus: string
  }
  ano: number
  licencaConteudo: string
  licencaCodigo: string
  repoUrl: string
}

export const ovaConfig: OvaConfig = {
  numero: 29,
  slug: "ova-29-requisitos-software",
  titulo: "Classificador de Requisitos (“O que o Cliente Pediu?”)",
  tituloCurto: "Classificador de Requisitos",
  subtitulo: "Separe pedidos de clientes em requisitos funcionais e não funcionais.",
  disciplina: "Engenharia de Software",
  disciplinasVinculadas: ["Engenharia de Software", "Análise de Sistemas"],
  descricao:
    "Cartões com falas de clientes fictícios que o estudante deve classificar entre requisito funcional e requisito não funcional, com justificativas e exemplos.",
  objetivos: [
    "Diferenciar requisitos funcionais e não funcionais.",
    "Interpretar a linguagem do cliente e transformá-la em requisito.",
    "Reconhecer critérios de qualidade e restrições.",
    "Documentar requisitos de forma clara.",
  ],
  publico: 'Estudantes de 14 a 17 anos (Ensino Médio Técnico)',
  categoria: 'Produção Didático-Tecnológica / Objeto Virtual de Aprendizagem (OVA)',
  autor: {
    nome: "Douglas Barbosa Sousa",
    cargo: "Docente EBTT",
    instituicao: "Instituto Federal do Paraná (IFPR)",
    campus: "Campus Assis Chateaubriand",
  },
  ano: 2026,
  licencaConteudo: 'Creative Commons CC BY-NC-SA 4.0',
  licencaCodigo: 'MIT',
  repoUrl: "https://github.com/douglasou-prof/ova-29-requisitos-software",
}
