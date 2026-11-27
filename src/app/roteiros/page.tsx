import { prisma } from '@/lib/prisma'
import { formatDate } from '@/lib/utils'
import { STATUS_LABELS, STATUS_COLORS } from '@/lib/status'
import Link from 'next/link'
import { FileText } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function RoteirosPage() {
  const roteiros = await prisma.roteiro.findMany({
    include: {
      evento: {
        include: { cliente: true },
      },
    },
    orderBy: { updatedAt: 'desc' },
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Roteiros</h1>
        <p className="text-slate-500 mt-1">Todos os roteiros e seus status de aprovação</p>
      </div>

      <div className="card overflow-hidden">
        {roteiros.length === 0 ? (
          <div className="p-16 text-center">
            <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500">Nenhum roteiro cadastrado.</p>
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">Evento</th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">Cliente</th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">Data do Evento</th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">Versão</th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">Status</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {roteiros.map((roteiro) => (
                <tr key={roteiro.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-900">{roteiro.evento.titulo}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{roteiro.evento.cliente.nome}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{formatDate(roteiro.evento.dataEvento)}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">v{roteiro.versaoAtual}</td>
                  <td className="px-6 py-4">
                    <span className={`badge ${STATUS_COLORS[roteiro.statusAtual]}`}>
                      {STATUS_LABELS[roteiro.statusAtual]}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      href={`/eventos/${roteiro.eventoId}`}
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