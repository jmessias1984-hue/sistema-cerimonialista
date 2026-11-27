import { PrismaClient, TipoEvento, StatusEvento, StatusRoteiro, TipoUsuario } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // Usuário Cerimonialista
  const cerimonialista = await prisma.usuario.upsert({
    where: { email: 'cerimonialista@exemplo.com' },
    update: {},
    create: {
      nome: 'Jefferson Cerimonialista',
      email: 'cerimonialista@exemplo.com',
      telefone: '(79) 99999-0001',
      tipo: TipoUsuario.cerimonialista,
    },
  })

  // Cliente
  const cliente = await prisma.cliente.upsert({
    where: { id: 'cliente-demo-1' },
    update: {},
    create: {
      id: 'cliente-demo-1',
      nome: 'Ana e Pedro Silva',
      email: 'ana.pedro@email.com',
      telefone: '(79) 98888-1234',
      documento: '123.456.789-00',
    },
  })

  // Evento de exemplo
  const evento = await prisma.evento.create({
    data: {
      titulo: 'Casamento Ana & Pedro',
      tipoEvento: TipoEvento.casamento,
      dataEvento: new Date('2026-12-15T16:00:00'),
      horarioInicio: '16:00',
      local: 'Espaço Jardim das Flores - Aracaju/SE',
      statusEvento: StatusEvento.confirmado,
      observacoes: 'Casamento ao ar livre. Atenção ao pôr do sol.',
      clienteId: cliente.id,
      criadoPorId: cerimonialista.id,
    },
  })

  // Roteiro
  const roteiro = await prisma.roteiro.create({
    data: {
      eventoId: evento.id,
      statusAtual: StatusRoteiro.rascunho,
      versaoAtual: 1,
    },
  })

  // Conteúdo do roteiro (JSON)
  const conteudoRoteiro = {
    titulo: 'Casamento Ana & Pedro - 15/12/2026',
    itens: [
      {
        ordem: 1,
        horario: '15:30',
        titulo: 'Chegada da equipe',
        descricao: 'Montagem final e briefing com fornecedores',
        responsavel: 'Cerimonialista',
        duracao_minutos: 30,
      },
      {
        ordem: 2,
        horario: '16:00',
        titulo: 'Chegada dos convidados',
        descricao: 'Recepção com música ambiente e welcome drink',
        responsavel: 'Equipe de recepção',
        duracao_minutos: 60,
      },
      {
        ordem: 3,
        horario: '17:00',
        titulo: 'Entrada dos padrinhos',
        descricao: 'Marcha dos padrinhos',
        responsavel: 'Cerimonialista',
        duracao_minutos: 8,
      },
      {
        ordem: 4,
        horario: '17:10',
        titulo: 'Entrada dos noivos',
        descricao: 'Marcha nupcial - música escolhida pelos noivos',
        responsavel: 'Cerimonialista',
        duracao_minutos: 5,
      },
      {
        ordem: 5,
        horario: '17:20',
        titulo: 'Celebração',
        descricao: 'Cerimônia religiosa / civil',
        responsavel: 'Celebrante',
        duracao_minutos: 40,
      },
      {
        ordem: 6,
        horario: '18:00',
        titulo: 'Sessão de fotos e coquetel',
        descricao: 'Fotos dos noivos + coquetel para convidados',
        responsavel: 'Fotógrafo + Buffet',
        duracao_minutos: 60,
      },
      {
        ordem: 7,
        horario: '19:00',
        titulo: 'Jantar',
        descricao: 'Abertura do salão e início do jantar',
        responsavel: 'Buffet',
        duracao_minutos: 90,
      },
      {
        ordem: 8,
        horario: '20:30',
        titulo: 'Valsa dos noivos',
        descricao: 'Primeira dança',
        responsavel: 'DJ + Cerimonialista',
        duracao_minutos: 10,
      },
      {
        ordem: 9,
        horario: '20:45',
        titulo: 'Festa',
        descricao: 'Pista liberada',
        responsavel: 'DJ',
        duracao_minutos: 180,
      },
    ],
    observacoes_gerais: 'Manter rigor no horário por causa da luz natural. Ter plano B para chuva.',
  }

  await prisma.roteiroVersao.create({
    data: {
      roteiroId: roteiro.id,
      numeroVersao: 1,
      conteudo: JSON.stringify(conteudoRoteiro),
      observacao: 'Versão inicial criada a partir do briefing',
      criadoPorId: cerimonialista.id,
    },
  })

  // Histórico inicial
  await prisma.historicoAprovacao.create({
    data: {
      roteiroId: roteiro.id,
      statusNovo: StatusRoteiro.rascunho,
      comentario: 'Roteiro criado',
      alteradoPorId: cerimonialista.id,
    },
  })

  console.log('Seed concluído com sucesso!')
  console.log({ cerimonialista: cerimonialista.email, evento: evento.titulo })
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })