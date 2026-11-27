import { StatusRoteiro } from '@prisma/client'

export const STATUS_LABELS: Record<StatusRoteiro, string> = {
  rascunho: 'Rascunho',
  em_revisao_interna: 'Em Revisão Interna',
  aguardando_cliente: 'Aguardando Cliente',
  em_analise_cliente: 'Em Análise do Cliente',
  ajustes_solicitados: 'Ajustes Solicitados',
  aprovado: 'Aprovado',
  aprovado_final: 'Aprovado Final',
  distribuido: 'Distribuído',
  versao_execucao: 'Versão de Execução',
  cancelado: 'Cancelado',
}

export const STATUS_COLORS: Record<StatusRoteiro, string> = {
  rascunho: 'bg-slate-100 text-slate-700',
  em_revisao_interna: 'bg-blue-100 text-blue-700',
  aguardando_cliente: 'bg-amber-100 text-amber-700',
  em_analise_cliente: 'bg-orange-100 text-orange-700',
  ajustes_solicitados: 'bg-red-100 text-red-700',
  aprovado: 'bg-emerald-100 text-emerald-700',
  aprovado_final: 'bg-green-100 text-green-800',
  distribuido: 'bg-purple-100 text-purple-700',
  versao_execucao: 'bg-indigo-100 text-indigo-700',
  cancelado: 'bg-gray-200 text-gray-600',
}

// Transições permitidas
export const TRANSICOES_PERMITIDAS: Record<StatusRoteiro, StatusRoteiro[]> = {
  rascunho: ['em_revisao_interna', 'cancelado'],
  em_revisao_interna: ['aguardando_cliente', 'rascunho', 'cancelado'],
  aguardando_cliente: ['em_analise_cliente', 'cancelado'],
  em_analise_cliente: ['ajustes_solicitados', 'aprovado', 'cancelado'],
  ajustes_solicitados: ['em_revisao_interna', 'cancelado'],
  aprovado: ['aprovado_final', 'cancelado'],
  aprovado_final: ['distribuido', 'versao_execucao', 'cancelado'],
  distribuido: ['versao_execucao'],
  versao_execucao: [],
  cancelado: [],
}

export function podeTransicionar(atual: StatusRoteiro, novo: StatusRoteiro): boolean {
  return TRANSICOES_PERMITIDAS[atual]?.includes(novo) ?? false
}