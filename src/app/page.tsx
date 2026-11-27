import { prisma } from '@/lib/prisma'
import { formatDate } from '@/lib/utils'
import { STATUS_LABELS, STATUS_COLORS } from '@/lib/status'
import Link from 'next/link'
import { CalendarDays, Users, FileText, Clock, ArrowRight } from 'lucide-react'

export const dynamic = 'force-dynamic'

async function getStats() {
  const [totalEventos, totalClientes, totalRoteiros, eventosProximos] = await Promise.all([
    prisma.evento.count(),
    prisma.cliente.count(),
    prisma.roteiro.count(),
    prisma.evento.findMany({
      where: {
        dataEvento: { gte: new Date() },
        statusEvento: { in: ['confirmado', 'em_andamento'] },
      },
      include: {
        cliente: true,
        roteiro: true,
      },
      orderBy: { dataEvento: 'asc' },
      take: 5,
    }),
  ])

  return { totalEventos, totalClientes, totalRoteiros, eventosProximos }
}

export default async function DashboardPage() {
  const { totalEventos, totalClientes, totalRoteiros, eventosProximos } = await getStats()

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-500 mt-1">Visão geral do seu sistema de cerimonial</p>
      </div>

      {/* Cards de estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Total de Eventos</p>
              <p className="text-3xl font-bold mt-1">{totalEventos}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-brand-100 flex items-center justify-center">
              <CalendarDays className="w-6 h-6 text-brand-600" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Clientes</p>
              <p className="text-3xl font-bold mt-1">{totalClientes}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Roteiros</p>
              <p className="text-3xl font-bold mt-1">{totalRoteiros}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
              <FileText className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Próximos eventos */}
      <div className="card">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-slate-400" />
            <h2 className="font-semibold text-lg">Próximos Eventos</h2>
          </div>
          <Link href="/eventos" className="text-sm text-brand-600 hover:text-brand-700 font-medium flex items-center gap-1">
            Ver todos <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {eventosProximos.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            Nenhum evento próximo encontrado.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {eventosProximos.map((evento) => (
              <Link
                key={evento.id}
                href={`/eventos/${evento.id}`}
                className="flex items-center justify-between p-5 hover:bg-slate-50 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-900 truncate">{evento.titulo}</p>
                  <p className="text-sm text-slate-500 mt-0.5">
                    {evento.cliente.nome} · {formatDate(evento.dataEvento)}
                    {evento.horarioInicio && ` às ${evento.horarioInicio}`}
                  </p>
                </div>
                <div className="flex items-center gap-3 ml-4">
                  {evento.roteiro && (
                    <span className={`badge ${STATUS_COLORS[evento.roteiro.statusAtual]}`}>
                      {STATUS_LABELS[evento.roteiro.statusAtual]}
                    </span>
                  )}
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}