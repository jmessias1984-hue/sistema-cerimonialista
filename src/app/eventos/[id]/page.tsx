import { prisma } from '@/lib/prisma'
import { formatDate, formatDateTime } from '@/lib/utils'
import { STATUS_LABELS, STATUS_COLORS } from '@/lib/status'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, MapPin, Calendar, User, FileText } from 'lucide-react'
import { RoteiroPanel } from '@/components/RoteiroPanel'

export const dynamic = 'force-dynamic'

interface Props {
  params: { id: string }
}

export default async function EventoDetailPage({ params }: Props) {
  const evento = await prisma.evento.findUnique({
    where: { id: params.id },
    include: {
      cliente: true,
      roteiro: {
        include: {
          versoes: {
            orderBy: { numeroVersao: 'desc' },
            include: {
              criadoPor: true,
              comentarios: {
                include: { autor: true },
                orderBy: { createdAt: 'desc' },
              },
            },
          },
          historicos: {
            orderBy: { createdAt: 'desc' },
            include: { alteradoPor: true },
            take: 20,
          },
        },
      },
    },
  })

  if (!evento) notFound()

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/eventos" className="btn-secondary">
          <ArrowLeft className="w-4 h-4" />
          Voltar
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-slate-900">{evento.titulo}</h1>
          <p className="text-slate-500 mt-0.5">{evento.cliente.nome}</p>
        </div>
      </div>

      {/* Info do Evento */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card p-4 flex items-start gap-3">
          <Calendar className="w-5 h-5 text-brand-600 mt-0.5" />
          <div>
            <p className="text-xs text-slate-500 font-medium">Data e Horário</p>
            <p className="font-medium">{formatDate(evento.dataEvento)}</p>
            {evento.horarioInicio && <p className="text-sm text-slate-600">{evento.horarioInicio}</p>}
          </div>
        </div>
        <div className="card p-4 flex items-start gap-3">
          <MapPin className="w-5 h-5 text-brand-600 mt-0.5" />
          <div>
            <p className="text-xs text-slate-500 font-medium">Local</p>
            <p className="font-medium">{evento.local || 'Não informado'}</p>
          </div>
        </div>
        <div className="card p-4 flex items-start gap-3">
          <User className="w-5 h-5 text-brand-600 mt-0.5" />
          <div>
            <p className="text-xs text-slate-500 font-medium">Cliente</p>
            <p className="font-medium">{evento.cliente.nome}</p>
            {evento.cliente.email && <p className="text-sm text-slate-600">{evento.cliente.email}</p>}
          </div>
        </div>
      </div>

      {/* Painel do Roteiro */}
      {evento.roteiro ? (
        <RoteiroPanel roteiro={evento.roteiro} eventoId={evento.id} />
      ) : (
        <div className="card p-12 text-center">
          <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500 mb-4">Este evento ainda não possui roteiro.</p>
         _content_truncated_for_budget_constraints