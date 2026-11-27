// ===================== DADOS =====================
const STATUS_LABELS = {
  rascunho: 'Rascunho',
  em_revisao_interna: 'Em Revisão Interna',
  aguardando_cliente: 'Aguardando Cliente',
  em_analise_cliente: 'Em Análise do Cliente',
  ajustes_solicitados: 'Ajustes Solicitados',
  aprovado: 'Aprovado',
  aprovado_final: 'Aprovado Final',
  distribuido: 'Distribuído',
  versao_execucao: 'Versão de Execução',
  cancelado: 'Cancelado'
};

const TIPO_LABELS = {
  casamento: 'Casamento',
  formatura: 'Formatura',
  corporativo: 'Corporativo',
  aniversario: 'Aniversário',
  debutante: '15 Anos',
  outro: 'Outro'
};

const TRANSICOES = {
  rascunho: ['em_revisao_interna'],
  em_revisao_interna: ['aguardando_cliente'],
  aguardando_cliente: ['em_analise_cliente'],
  em_analise_cliente: ['aprovado', 'ajustes_solicitados'],
  ajustes_solicitados: ['em_revisao_interna'],
  aprovado: ['aprovado_final'],
  aprovado_final: ['distribuido'],
  distribuido: ['versao_execucao'],
  versao_execucao: [],
  cancelado: []
};

const ACOES = {
  rascunho: [{ label: 'Enviar para Revisão Interna', status: 'em_revisao_interna', class: 'btn-primary' }],
  em_revisao_interna: [{ label: 'Enviar ao Cliente', status: 'aguardando_cliente', class: 'btn-primary' }],
  aguardando_cliente: [{ label: 'Marcar como Em Análise', status: 'em_analise_cliente', class: 'btn-secondary' }],
  em_analise_cliente: [
    { label: 'Aprovar Roteiro', status: 'aprovado', class: 'btn-success' },
    { label: 'Solicitar Ajustes', status: 'ajustes_solicitados', class: 'btn-danger' }
  ],
  ajustes_solicitados: [{ label: 'Voltar para Revisão (após ajustes)', status: 'em_revisao_interna', class: 'btn-primary' }],
  aprovado: [{ label: 'Confirmar Aprovação Final', status: 'aprovado_final', class: 'btn-success' }],
  aprovado_final: [{ label: 'Distribuir para Equipe', status: 'distribuido', class: 'btn-primary' }],
  distribuido: [{ label: 'Gerar Versão de Execução', status: 'versao_execucao', class: 'btn-secondary' }]
};

// ===================== STORAGE =====================
function loadData() {
  const raw = localStorage.getItem('cerimonialista_data');
  if (raw) return JSON.parse(raw);
  return seedData();
}

function saveData(data) {
  localStorage.setItem('cerimonialista_data', JSON.stringify(data));
}

function seedData() {
  const data = {
    clientes: [
      {
        id: 'c1',
        nome: 'Ana e Pedro Silva',
        email: 'ana.pedro@email.com',
        telefone: '(79) 98888-1234'
      }
    ],
    eventos: [
      {
        id: 'e1',
        titulo: 'Casamento Ana & Pedro',
        clienteId: 'c1',
        tipo: 'casamento',
        data: '2026-12-15',
        horario: '16:00',
        local: 'Espaço Jardim das Flores - Aracaju/SE',
        observacoes: 'Casamento ao ar livre. Atenção ao pôr do sol.',
        roteiroId: 'r1'
      }
    ],
    roteiros: [
      {
        id: 'r1',
        eventoId: 'e1',
        status: 'rascunho',
        versao: 1,
        bloqueado: false,
        itens: [
          { horario: '15:30', titulo: 'Chegada da equipe', descricao: 'Montagem final e briefing com fornecedores', responsavel: 'Cerimonialista', duracao: 30 },
          { horario: '16:00', titulo: 'Chegada dos convidados', descricao: 'Recepção com música ambiente e welcome drink', responsavel: 'Equipe de recepção', duracao: 60 },
          { horario: '17:00', titulo: 'Entrada dos padrinhos', descricao: 'Marcha dos padrinhos', responsavel: 'Cerimonialista', duracao: 8 },
          { horario: '17:10', titulo: 'Entrada dos noivos', descricao: 'Marcha nupcial - música escolhida pelos noivos', responsavel: 'Cerimonialista', duracao: 5 },
          { horario: '17:20', titulo: 'Celebração', descricao: 'Cerimônia religiosa / civil', responsavel: 'Celebrante', duracao: 40 },
          { horario: '18:00', titulo: 'Sessão de fotos e coquetel', descricao: 'Fotos dos noivos + coquetel para convidados', responsavel: 'Fotógrafo + Buffet', duracao: 60 },
          { horario: '19:00', titulo: 'Jantar', descricao: 'Abertura do salão e início do jantar', responsavel: 'Buffet', duracao: 90 },
          { horario: '20:30', titulo: 'Valsa dos noivos', descricao: 'Primeira dança', responsavel: 'DJ + Cerimonialista', duracao: 10 },
          { horario: '20:45', titulo: 'Festa', descricao: 'Pista liberada', responsavel: 'DJ', duracao: 180 }
        ],
        observacoes: 'Manter rigor no horário por causa da luz natural. Ter plano B para chuva.',
        historico: [
          {
            id: 'h1',
            status: 'rascunho',
            comentario: 'Roteiro criado a partir do briefing',
            data: new Date().toISOString(),
            autor: 'Jefferson'
          }
        ]
      }
    ]
  };
  saveData(data);
  return data;
}

let db = loadData();

// ===================== NAVEGAÇÃO =====================
document.querySelectorAll('.nav-item').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const page = btn.dataset.page;
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + page).classList.add('active');
    renderAll();
  });
});

function mostrarPagina(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
}

function voltarParaEventos() {
  mostrarPagina('page-eventos');
  document.querySelector('[data-page="eventos"]').classList.add('active');
  renderEventos();
}

// ===================== RENDER =====================
function renderAll() {
  renderDashboard();
  renderEventos();
  renderClientes();
  renderRoteiros();
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  const [y, m, d] = dateStr.split('-');
  return `${d}/${m}/${y}`;
}

function formatDateTime(iso) {
  const d = new Date(iso);
  return d.toLocaleString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function getCliente(id) {
  return db.clientes.find(c => c.id === id) || { nome: '—' };
}

function getRoteiroByEvento(eventoId) {
  return db.roteiros.find(r => r.eventoId === eventoId);
}

function renderDashboard() {
  document.getElementById('stat-eventos').textContent = db.eventos.length;
  document.getElementById('stat-clientes').textContent = db.clientes.length;
  document.getElementById('stat-roteiros').textContent = db.roteiros.length;

  const container = document.getElementById('proximos-eventos');
  const hoje = new Date().toISOString().slice(0, 10);
  const proximos = db.eventos
    .filter(e => e.data >= hoje)
    .sort((a, b) => a.data.localeCompare(b.data))
    .slice(0, 5);

  if (proximos.length === 0) {
    container.innerHTML = '<div class="empty">Nenhum evento próximo encontrado.</div>';
    return;
  }

  container.innerHTML = proximos.map(e => {
    const cliente = getCliente(e.clienteId);
    const roteiro = getRoteiroByEvento(e.id);
    const status = roteiro ? roteiro.status : null;
    return `
      <div class="list-item" onclick="abrirDetalhe('${e.id}')">
        <div>
          <div class="list-item-title">${e.titulo}</div>
          <div class="list-item-sub">${cliente.nome} · ${formatDate(e.data)}${e.horario ? ' às ' + e.horario : ''}</div>
        </div>
        ${status ? `<span class="badge badge-${status}">${STATUS_LABELS[status]}</span>` : ''}
      </div>
    `;
  }).join('');
}

function renderEventos() {
  const tbody = document.getElementById('tabela-eventos');
  if (db.eventos.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="empty">Nenhum evento cadastrado ainda.</td></tr>`;
    return;
  }

  tbody.innerHTML = db.eventos.map(e => {
    const cliente = getCliente(e.clienteId);
    const roteiro = getRoteiroByEvento(e.id);
    const status = roteiro ? roteiro.status : null;
    return `
      <tr>
        <td>
          <strong>${e.titulo}</strong>
          ${e.local ? `<div style="font-size:12px;color:var(--slate-400);margin-top:2px">${e.local}</div>` : ''}
        </td>
        <td>${cliente.nome}</td>
        <td>${formatDate(e.data)}${e.horario ? `<div style="font-size:12px;color:var(--slate-400)">${e.horario}</div>` : ''}</td>
        <td><span class="badge badge-rascunho">${TIPO_LABELS[e.tipo] || e.tipo}</span></td>
        <td>${status ? `<span class="badge badge-${status}">${STATUS_LABELS[status]}</span>` : '<span style="color:var(--slate-400);font-size:12px">Sem roteiro</span>'}</td>
        <td><button class="link" onclick="abrirDetalhe('${e.id}')">Ver detalhes</button></td>
      </tr>
    `;
  }).join('');
}

function renderClientes() {
  const tbody = document.getElementById('tabela-clientes');
  if (db.clientes.length === 0) {
    tbody.innerHTML = `<tr><td colspan="4" class="empty">Nenhum cliente cadastrado.</td></tr>`;
    return;
  }

  tbody.innerHTML = db.clientes.map(c => {
    const qtd = db.eventos.filter(e => e.clienteId === c.id).length;
    return `
      <tr>
        <td><strong>${c.nome}</strong></td>
        <td>${c.email || '—'}</td>
        <td>${c.telefone || '—'}</td>
        <td>${qtd}</td>
      </tr>
    `;
  }).join('');
}

function renderRoteiros() {
  const tbody = document.getElementById('tabela-roteiros');
  if (db.roteiros.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="empty">Nenhum roteiro cadastrado.</td></tr>`;
    return;
  }

  tbody.innerHTML = db.roteiros.map(r => {
    const evento = db.eventos.find(e => e.id === r.eventoId);
    const cliente = evento ? getCliente(evento.clienteId) : { nome: '—' };
    return `
      <tr>
        <td><strong>${evento ? evento.titulo : '—'}</strong></td>
        <td>${cliente.nome}</td>
        <td>${evento ? formatDate(evento.data) : '—'}</td>
        <td>v${r.versao}</td>
        <td><span class="badge badge-${r.status}">${STATUS_LABELS[r.status]}</span></td>
        <td><button class="link" onclick="abrirDetalhe('${r.eventoId}')">Ver detalhes</button></td>
      </tr>
    `;
  }).join('');
}

// ===================== DETALHE + ROTEIRO =====================
function abrirDetalhe(eventoId) {
  const evento = db.eventos.find(e => e.id === eventoId);
  if (!evento) return;

  const cliente = getCliente(evento.clienteId);
  const roteiro = getRoteiroByEvento(eventoId);

  document.getElementById('detalhe-titulo').textContent = evento.titulo;
  document.getElementById('detalhe-cliente').textContent = cliente.nome;

  document.getElementById('detalhe-info').innerHTML = `
    <div class="info-card">
      <span class="icon">📅</span>
      <div>
        <label>Data e Horário</label>
        <strong>${formatDate(evento.data)}${evento.horario ? ' às ' + evento.horario : ''}</strong>
      </div>
    </div>
    <div class="info-card">
      <span class="icon">📍</span>
      <div>
        <label>Local</label>
        <strong>${evento.local || 'Não informado'}</strong>
      </div>
    </div>
    <div class="info-card">
      <span class="icon">👤</span>
      <div>
        <label>Cliente</label>
        <strong>${cliente.nome}</strong>
        ${cliente.email ? `<div style="font-size:12px;color:var(--slate-500)">${cliente.email}</div>` : ''}
      </div>
    </div>
  `;

  const painel = document.getElementById('painel-roteiro');

  if (!roteiro) {
    painel.innerHTML = `<div class="card"><div class="empty">Este evento ainda não possui roteiro.</div></div>`;
  } else {
    painel.innerHTML = renderPainelRoteiro(roteiro);
  }

  mostrarPagina('page-detalhe');
}

function renderPainelRoteiro(roteiro) {
  const acoes = ACOES[roteiro.status] || [];
  const precisaComentario = roteiro.status === 'em_analise_cliente';

  let acoesHtml = '';
  if (acoes.length > 0) {
    acoesHtml = `
      <div class="roteiro-actions">
        <p style="font-size:13px;font-weight:500;margin-bottom:10px;color:var(--slate-700)">Ações disponíveis:</p>
        ${precisaComentario ? `
          <label>Comentário <span style="color:#dc2626">*</span></label>
          <textarea id="comentario-status" rows="3" placeholder="Descreva os ajustes necessários ou deixe um comentário..."></textarea>
        ` : ''}
        <div class="acoes-btns">
          ${acoes.map(a => `
            <button class="btn ${a.class}" onclick="alterarStatus('${roteiro.id}', '${a.status}')">
              ${a.label}
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }

  const itensHtml = (roteiro.itens || []).map(item => `
    <div class="roteiro-item">
      <div class="item-hora">
        <strong>${item.horario}</strong>
        <span>${item.duracao}min</span>
      </div>
      <div class="item-content">
        <h4>${item.titulo}</h4>
        ${item.descricao ? `<p>${item.descricao}</p>` : ''}
      </div>
      <div class="item-resp">${item.responsavel || ''}</div>
    </div>
  `).join('');

  const historicoHtml = (roteiro.historico || []).slice().reverse().map(h => `
    <div class="historico-item">
      <div class="historico-dot"></div>
      <div class="historico-content">
        <div class="historico-meta">
          <span class="badge badge-${h.status}">${STATUS_LABELS[h.status]}</span>
          <small>${formatDateTime(h.data)}</small>
        </div>
        ${h.comentario ? `<p>${h.comentario}</p>` : ''}
        <small>por ${h.autor || 'Sistema'}</small>
      </div>
    </div>
  `).join('');

  return `
    <div class="roteiro-header">
      <div class="roteiro-header-top">
        <div>
          <h3 style="font-size:16px;font-weight:600">Roteiro do Evento</h3>
          <p style="font-size:13px;color:var(--slate-500);margin-top:2px">
            Versão ${roteiro.versao} · ${roteiro.bloqueado ? 'Bloqueado' : 'Editável'}
          </p>
        </div>
        <span class="badge badge-${roteiro.status}">${STATUS_LABELS[roteiro.status]}</span>
      </div>
      ${acoesHtml}
    </div>

    <div class="roteiro-itens">
      <div style="padding:16px 24px;border-bottom:1px solid var(--slate-100);font-weight:600;font-size:15px">
        Conteúdo do Roteiro
        ${roteiro.observacoes ? `<p style="font-size:13px;font-weight:400;color:var(--slate-600);margin-top:8px;background:#fffbeb;border:1px solid #fde68a;padding:10px 12px;border-radius:8px"><strong>Observações:</strong> ${roteiro.observacoes}</p>` : ''}
      </div>
      ${itensHtml || '<div class="empty">Nenhum item no roteiro.</div>'}
    </div>

    <div class="historico">
      <div class="historico-header">📋 Histórico de Aprovação (${(roteiro.historico || []).length})</div>
      ${historicoHtml || '<div class="empty">Nenhum histórico.</div>'}
    </div>
  `;
}

function alterarStatus(roteiroId, novoStatus) {
  const roteiro = db.roteiros.find(r => r.id === roteiroId);
  if (!roteiro) return;

  if (!TRANSICOES[roteiro.status]?.includes(novoStatus)) {
    alert('Transição não permitida.');
    return;
  }

  let comentario = '';
  if (roteiro.status === 'em_analise_cliente') {
    const textarea = document.getElementById('comentario-status');
    comentario = textarea ? textarea.value.trim() : '';
    if (novoStatus === 'ajustes_solicitados' && !comentario) {
      alert('Comentário é obrigatório ao solicitar ajustes.');
      return;
    }
  }

  // Atualiza status
  roteiro.status = novoStatus;
  if (novoStatus === 'aprovado_final') {
    roteiro.bloqueado = true;
  }

  // Adiciona histórico
  roteiro.historico.push({
    id: 'h' + Date.now(),
    status: novoStatus,
    comentario: comentario || null,
    data: new Date().toISOString(),
    autor: 'Jefferson'
  });

  saveData(db);
  abrirDetalhe(roteiro.eventoId); // re-render
}

// ===================== MODAIS =====================
function abrirModalEvento() {
  const select = document.getElementById('evento-cliente');
  select.innerHTML = db.clientes.map(c =>
    `<option value="${c.id}">${c.nome}</option>`
  ).join('') || '<option value="">Nenhum cliente cadastrado</option>';

  document.getElementById('form-evento').reset();
  document.getElementById('modal-evento').classList.add('open');
}

function abrirModalCliente() {
  document.getElementById('form-cliente').reset();
  document.getElementById('modal-cliente').classList.add('open');
}

function fecharModal(id) {
  document.getElementById(id).classList.remove('open');
}

function salvarEvento(e) {
  e.preventDefault();
  const id = 'e' + Date.now();
  const roteiroId = 'r' + Date.now();

  const evento = {
    id,
    titulo: document.getElementById('evento-titulo').value.trim(),
    clienteId: document.getElementById('evento-cliente').value,
    tipo: document.getElementById('evento-tipo').value,
    data: document.getElementById('evento-data').value,
    horario: document.getElementById('evento-horario').value,
    local: document.getElementById('evento-local').value.trim(),
    observacoes: document.getElementById('evento-obs').value.trim(),
    roteiroId
  };

  // Cria roteiro vazio junto
  const roteiro = {
    id: roteiroId,
    eventoId: id,
    status: 'rascunho',
    versao: 1,
    bloqueado: false,
    itens: [],
    observacoes: '',
    historico: [{
      id: 'h' + Date.now(),
      status: 'rascunho',
      comentario: 'Roteiro criado automaticamente com o evento',
      data: new Date().toISOString(),
      autor: 'Jefferson'
    }]
  };

  db.eventos.push(evento);
  db.roteiros.push(roteiro);
  saveData(db);
  fecharModal('modal-evento');
  renderAll();
  // Vai para a aba de eventos
  document.querySelector('[data-page="eventos"]').click();
}

function salvarCliente(e) {
  e.preventDefault();
  const cliente = {
    id: 'c' + Date.now(),
    nome: document.getElementById('cliente-nome').value.trim(),
    email: document.getElementById('cliente-email').value.trim(),
    telefone: document.getElementById('cliente-telefone').value.trim()
  };
  db.clientes.push(cliente);
  saveData(db);
  fecharModal('modal-cliente');
  renderAll();
  document.querySelector('[data-page="clientes"]').click();
}

// Fecha modal ao clicar fora
document.querySelectorAll('.modal').forEach(modal => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });
});

// ===================== INIT =====================
renderAll();