import { prisma } from '@/lib/prisma'
import { formatDate } from '@/lib/utils'
import { STATUS_LABELS, STATUS_COLORS } from '@/lib/status'
import Link from 'next/link'
import { Plus, CalendarDays } from 'lucide-react'

export const dynamic = 'force-dynamic'

const TIPO_LABELS: Record<string, string> = {
  casamento: 'Casamento',
  formatura: 'Formatura',
  corporativo: 'Corporativo',
  aniversario: 'Aniversário',
  debutante: '15 Anos',
  outro: 'Outro',
}

export default async function EventosPage() {
  const eventos = await prisma.evento.findMany({
    include: {
      cliente: true,
      roteiro: true,
    },
    orderBy: { dataEvento: 'asc' },
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Eventos</h1>
          <p className="text-slate-500 mt-1">Gerencie todos os seus eventos</p>
        </div>
        <Link href="/eventos/novo" className="btn-primary">
          <Plus className="w-4 h-4" />
          Novo Evento
        </Link>
      </div>

      <div className="card overflow-hidden">
        {eventos.length === 0 ? (
          <div className="p-16 text-center">
            <CalendarDays className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500">Nenhum evento cadastrado ainda.</p>
            <Link href="/eventos/novo" className="btn-primary mt-4 inline-flex">
              Criar primeiro evento
            </Link>
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">Evento</th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">Cliente</th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">Data</th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">Tipo</th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">Status Roteiro</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {eventos.map((evento) => (
                <tr key={evento.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <Link href={`/eventos/${evento.id}`} className="font-medium text-slate-900 hover:text-brand-600">
                      {evento.titulo}
                    </Link>
                    {evento.local && (
                      <p className="text-xs text-slate-500 mt-0.5 truncate max-w-xs">{evento.local}</p>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{evento.cliente.nome}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {formatDate(evento.dataEvento)}
                    {evento.horarioInicio && (
                      <span className="block text-xs text-slate-400">{evento.horarioInicio}</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className="badge bg-slate-100 text-slate-600">
                      {TIPO_LABELS[evento.tipoEvento] || evento.tipoEvento}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {evento.roteiro ? (
                      <span className={`badge ${STATUS_COLORS[evento.roteiro.statusAtual]}`}>
                        {STATUS_LABELS[evento.roteiro.statusAtual]}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">Sem roteiro</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      href={`/eventos/${evento.id}`}
                      className="text-sm font-medium text-brand-600 hover:text-brand-700"
                    >
                      Ver detalhes
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}