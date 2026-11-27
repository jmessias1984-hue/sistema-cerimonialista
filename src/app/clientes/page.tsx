import { prisma } from '@/lib/prisma'
import { Users } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function ClientesPage() {
  const clientes = await prisma.cliente.findMany({
    include: {
      _count: { select: { eventos: true } },
    },
    orderBy: { nome: 'asc' },
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Clientes</h1>
        <p className="text-slate-500 mt-1">Lista de clientes cadastrados</p>
      </div>

      <div className="card overflow-hidden">
        {clientes.length === 0 ? (
          <div className="p-16 text-center">
            <Users className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500">Nenhum cliente cadastrado.</p>
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">Nome</th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">Email</th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">Telefone</th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">Eventos</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {clientes.map((cliente) => (
                <tr key={cliente.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-900">{cliente.nome}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{cliente.email || '—'}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{cliente.telefone || '—'}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{cliente._count.eventos}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}