'use client'

import { useState } from 'react'
import { STATUS_LABELS, STATUS_COLORS, TRANSICOES_PERMITIDAS } from '@/lib/status'
import { formatDateTime } from '@/lib/utils'
import { alterarStatusRoteiro } from '@/app/actions/roteiro'
import { useRouter } from 'next/navigation'
import { 
  CheckCircle2, 
  Clock, 
  MessageSquare, 
  Send, 
  AlertCircle,
  History,
  FileText,
  ChevronDown,
  ChevronUp
} from 'lucide-react'

interface RoteiroPanelProps {
  roteiro: any
}

export function RoteiroPanel({ roteiro }: RoteiroPanelProps) {
  const router = useRouter()
  const [comentario, setComentario] = useState('')
  const [loading, setLoading] = useState(false)
  const [showHistorico, setShowHistorico] = useState(true)
  const [error, setError] = useState('')

  const versaoAtual = roteiro.versoes[0]
  let conteudo: any = { itens: [], titulo: '', observacoes_gerais: '' }
  
  try {
    conteudo = JSON.parse(versaoAtual?.conteudo || '{}')
  } catch {}

  const proximosStatus = TRANSICOES_PERMITIDAS[roteiro.statusAtual as keyof typeof TRANSICOES_PERMITIDAS] || []

  async function handleStatusChange(novoStatus: string) {
    if (novoStatus === 'ajustes_solicitados' && !comentario.trim()) {
      setError('Comentário é obrigatório ao solicitar ajustes')
      return
    }

    setLoading(true)
    setError('')
    try {
      await alterarStatusRoteiro({
        roteiroId: roteiro.id,
        novoStatus,
        comentario: comentario.trim() || undefined,
      })
      setComentario('')
      router.refresh()
    } catch (e: any) {
      setError(e.message || 'Erro ao alterar status')
    } finally {
      setLoading(false)
    }
  }

  const acoesPrincipais: Record<string, { label: string; status: string; className: string }[]> = {
    rascunho: [
      { label: 'Enviar para Revisão Interna', status: 'em_revisao_interna', className: 'btn-primary' },
    ],
    em_revisao_interna: [
      { label: 'Enviar ao Cliente', status: 'aguardando_cliente', className: 'btn-primary' },
    ],
    aguardando_cliente: [
      { label: 'Marcar como Em Análise', status: 'em_analise_cliente', className: 'btn-secondary' },
    ],
    em_analise_cliente: [
      { label: 'Aprovar Roteiro', status: 'aprovado', className: 'btn-success' },
      { label: 'Solicitar Ajustes', status: 'ajustes_solicitados', className: 'btn-danger' },
    ],
    ajustes_solicitados: [
      { label: 'Voltar para Revisão (após ajustes)', status: 'em_revisao_interna', className: 'btn-primary' },
    ],
    aprovado: [
      { label: 'Confirmar Aprovação Final', status: 'aprovado_final', className: 'btn-success' },
    ],
    aprovado_final: [
      { label: 'Distribuir para Equipe', status: 'distribuido', className: 'btn-primary' },
    ],
    distribuido: [
      { label: 'Gerar Versão de Execução', status: 'versao_execucao', className: 'btn-secondary' },
    ],
  }

  const acoes = acoesPrincipais[roteiro.statusAtual] || []

  return (
    <div className="space-y-6">
      {/* Header do Roteiro */}
      <div className="card p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <FileText className="w-6 h-6 text-brand-600" />
            <div>
              <h2 className="text-lg font-semibold">Roteiro do Evento</h2>
              <p className="text-sm text-slate-500">
                Versão {roteiro.versaoAtual} · {roteiro.bloqueado ? 'Bloqueado' : 'Editável'}
              </p>
            </div>
          </div>
          <span className={`badge text-sm px-3 py-1 ${STATUS_COLORS[roteiro.statusAtual as keyof typeof STATUS_COLORS]}`}>
            {STATUS_LABELS[roteiro.statusAtual as keyof typeof STATUS_LABELS]}
          </span>
        </div>

        {/* Ações de status */}
        {acoes.length > 0 && (
          <div className="mt-6 pt-6 border-t border-slate-100">
            <p className="text-sm font-medium text-slate-700 mb-3">Ações disponíveis:</p>
            
            {(roteiro.statusAtual === 'em_analise_cliente' || roteiro.statusAtual === 'ajustes_solicitados') && (
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Comentário {roteiro.statusAtual === 'em_analise_cliente' && <span className="text-red-500">*</span>}
                </label>
                <textarea
                  value={comentario}
                  onChange={(e) => setComentario(e.target.value)}
                  rows={3}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
                  placeholder="Descreva os ajustes necessários ou deixe um comentário..."
                />
              </div>
            )}

            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 text-sm flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                {error}
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              {acoes.map((acao) => (
                <button
                  key={acao.status}
                  onClick={() => handleStatusChange(acao.status)}
                  disabled={loading}
                  className={acao.className}
                >
                  {loading ? 'Processando...' : acao.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Conteúdo do Roteiro */}
      <div className="card">
        <div className="p-6 border-b border-slate-100">
          <h3 className="font-semibold text-lg">{conteudo.titulo || 'Roteiro'}</h3>
          {conteudo.observacoes_gerais && (
            <p className="text-sm text-slate-600 mt-2 bg-amber-50 border border-amber-100 rounded-lg p-3">
              <strong>Observações:</strong> {conteudo.observacoes_gerais}
            </p>
          )}
        </div>

        <div className="divide-y divide-slate-100">
          {(conteudo.itens || []).map((item: any, idx: number) => (
            <div key={idx} className="p-5 flex gap-4 hover:bg-slate-50 transition-colors">
              <div className="w-16 shrink-0 text-center">
                <div className="text-sm font-bold text-brand-600">{item.horario}</div>
                <div className="text-xs text-slate-400 mt-1">{item.duracao_minutos}min</div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-medium text-slate-900">{item.titulo}</h4>
                  <span className="text-xs text-slate-500 shrink-0">{item.responsavel}</span>
                </div>
                {item.descricao && (
                  <p className="text-sm text-slate-600 mt-1">{item.descricao}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Histórico de Aprovação */}
      <div className="card">
        <button
          onClick={() => setShowHistorico(!showHistorico)}
          className="w-full p-5 flex items-center justify-between hover:bg-slate-50 transition-colors"
        >
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-slate-400" />
            <h3 className="font-semibold">Histórico de Aprovação</h3>
            <span className="text-xs text-slate-400">({roteiro.historicos?.length || 0})</span>
          </div>
          {showHistorico ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
        </button>

        {showHistorico && (
          <div className="border-t border-slate-100 divide-y divide-slate-100">
            {(roteiro.historicos || []).map((h: any) => (
              <div key={h.id} className="p-4 flex gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-slate-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`badge ${STATUS_COLORS[h.statusNovo as keyof typeof STATUS_COLORS]}`}>
                      {STATUS_LABELS[h.statusNovo as keyof typeof STATUS_LABELS]}
                    </span>
                    <span className="text-xs text-slate-400">
                      {formatDateTime(h.createdAt)}
                    </span>
                  </div>
                  {h.comentario && (
                    <p className="text-sm text-slate-600 mt-1">{h.comentario}</p>
                  )}
                  {h.alteradoPor && (
                    <p className="text-xs text-slate-400 mt-1">por {h.alteradoPor.nome}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}