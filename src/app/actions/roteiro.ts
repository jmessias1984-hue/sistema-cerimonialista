'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { StatusRoteiro } from '@prisma/client'
import { podeTransicionar } from '@/lib/status'

interface AlterarStatusParams {
  roteiroId: string
  novoStatus: string
  comentario?: string
}

export async function alterarStatusRoteiro({ roteiroId, novoStatus, comentario }: AlterarStatusParams) {
  const roteiro = await prisma.roteiro.findUnique({
    where: { id: roteiroId },
    include: { evento: true },
  })

  if (!roteiro) {
    throw new Error('Roteiro não encontrado')
  }

  if (roteiro.bloqueado && !['distribuido', 'versao_execucao'].includes(novoStatus)) {
    throw new Error('Roteiro está bloqueado e não pode ser alterado')
  }

  if (!podeTransicionar(roteiro.statusAtual, novoStatus as StatusRoteiro)) {
    throw new Error(`Transição de ${roteiro.statusAtual} para ${novoStatus} não é permitida`)
  }

  if (novoStatus === 'ajustes_solicitados' && !comentario?.trim()) {
    throw new Error('Comentário é obrigatório ao solicitar ajustes')
  }

  // Busca um usuário cerimonialista para registrar a ação (MVP)
  const usuario = await prisma.usuario.findFirst({
    where: { tipo: 'cerimonialista' },
  })

  const dataUpdate: any = {
    statusAtual: novoStatus as StatusRoteiro,
  }

  if (novoStatus === 'aprovado_final') {
    dataUpdate.bloqueado = true
    dataUpdate.aprovadoEm = new Date()
    dataUpdate.aprovadoPor = usuario?.nome || 'Cliente'
  }

  await prisma.$transaction([
    prisma.roteiro.update({
      where: { id: roteiroId },
      data: dataUpdate,
    }),
    prisma.historicoAprovacao.create({
      data: {
        roteiroId,
        statusAnterior: roteiro.statusAtual,
        statusNovo: novoStatus as StatusRoteiro,
        comentario: comentario || null,
        alteradoPorId: usuario?.id,
      },
    }),
  ])

  revalidatePath(`/eventos/${roteiro.eventoId}`)
  revalidatePath('/eventos')
  revalidatePath('/')

  return { success: true }
}