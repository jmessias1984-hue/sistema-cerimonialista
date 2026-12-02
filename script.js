// ===================== DADOS =====================
const STATUS_LABELS = {
  rascunho: 'Rascunho',
  em_revisao_interna: 'Em Revis\u00e3o Interna',
  aguardando_cliente: 'Aguardando Cliente',
  em_analise_cliente: 'Em An\u00e1lise do Cliente',
  ajustes_solicitados: 'Ajustes Solicitados',
  aprovado: 'Aprovado',
  aprovado_final: 'Aprovado Final',
  distribuido: 'Distribu\u00eddo',
  versao_execucao: 'Vers\u00e3o de Execu\u00e7\u00e3o',
  cancelado: 'Cancelado'
};

const TIPO_LABELS = { casamento: 'Casamento', formatura: 'Formatura', corporativo: 'Corporativo', aniversario: 'Anivers\u00e1rio', debutante: '15 Anos', outro: 'Outro' };
const PAG_LABELS = { pendente: 'Pendente', parcial: 'Parcial', pago: 'Pago' };

const TRANSICOES = {
  rascunho: ['em_revisao_interna'], em_revisao_interna: ['aguardando_cliente'], aguardando_cliente: ['em_analise_cliente'],
  em_analise_cliente: ['aprovado', 'ajustes_solicitados'], ajustes_solicitados: ['em_revisao_interna'],
  aprovado: ['aprovado_final'], aprovado_final: ['distribuido'], distribuido: ['versao_execucao'], versao_execucao: [], cancelado: []
};

const ACOES = {
  rascunho: [{ label: 'Enviar para Revis\u00e3o Interna', status: 'em_revisao_interna', class: 'btn-primary' }],
  em_revisao_interna: [{ label: 'Enviar ao Cliente', status: 'aguardando_cliente', class: 'btn-primary' }],
  aguardando_cliente: [{ label: 'Marcar como Em An\u00e1lise', status: 'em_analise_cliente', class: 'btn-secondary' }],
  em_analise_cliente: [{ label: 'Aprovar Roteiro', status: 'aprovado', class: 'btn-success' }, { label: 'Solicitar Ajustes', status: 'ajustes_solicitados', class: 'btn-danger' }],
  ajustes_solicitados: [{ label: 'Voltar para Revis\u00e3o (ap\u00f3s ajustes)', status: 'em_revisao_interna', class: 'btn-primary' }],
  aprovado: [{ label: 'Confirmar Aprova\u00e7\u00e3o Final', status: 'aprovado_final', class: 'btn-success' }],
  aprovado_final: [{ label: 'Distribuir para Equipe', status: 'distribuido', class: 'btn-primary' }],
  distribuido: [{ label: 'Gerar Vers\u00e3o de Execu\u00e7\u00e3o', status: 'versao_execucao', class: 'btn-secondary' }]
};

function loadData() { const raw = localStorage.getItem('cerimonialista_data_v2'); if (raw) return JSON.parse(raw); return seedData(); }
function saveData(data) { localStorage.setItem('cerimonialista_data_v2', JSON.stringify(data)); }

function seedData() {
  const data = {
    clientes: [{ id: 'c1', nome: 'Ana e Pedro Silva', email: 'ana.pedro@email.com', telefone: '(79) 98888-1234' }],
    eventos: [{
      id: 'e1', titulo: 'Casamento Ana & Pedro', clienteId: 'c1', tipo: 'casamento', data: '2026-12-15', horario: '16:00',
      local: 'Espa\u00e7o Jardim das Flores - Aracaju/SE', observacoes: 'Casamento ao ar livre.', valor: 4500, statusPagamento: 'parcial',
      comprovantes: [{ id: 'comp1', valor: 2250, data: '2026-11-10', forma: 'pix', arquivoNome: 'comprovante_sinal.pdf', obs: 'Sinal de 50%', enviadoEm: new Date().toISOString() }],
      roteiroId: 'r1'
    }],
    roteiros: [{
      id: 'r1', eventoId: 'e1', status: 'rascunho', versao: 1, bloqueado: false,
      itens: [
        { horario: '15:30', titulo: 'Chegada da equipe', descricao: 'Montagem final', responsavel: 'Cerimonialista', duracao: 30 },
        { horario: '16:00', titulo: 'Chegada dos convidados', descricao: 'Recep\u00e7\u00e3o', responsavel: 'Equipe de recep\u00e7\u00e3o', duracao: 60 },
        { horario: '17:00', titulo: 'Entrada dos padrinhos', descricao: 'Marcha dos padrinhos', responsavel: 'Cerimonialista', duracao: 8 },
        { horario: '17:10', titulo: 'Entrada dos noivos', descricao: 'Marcha nupcial', responsavel: 'Cerimonialista', duracao: 5 },
        { horario: '17:20', titulo: 'Celebra\u00e7\u00e3o', descricao: 'Cerim\u00f4nia', responsavel: 'Celebrante', duracao: 40 },
        { horario: '18:00', titulo: 'Sess\u00e3o de fotos e coquetel', descricao: 'Fotos + coquetel', responsavel: 'Fot\u00f3grafo + Buffet', duracao: 60 },
        { horario: '19:00', titulo: 'Jantar', descricao: 'In\u00edcio do jantar', responsavel: 'Buffet', duracao: 90 },
        { horario: '20:30', titulo: 'Valsa dos noivos', descricao: 'Primeira dan\u00e7a', responsavel: 'DJ + Cerimonialista', duracao: 10 },
        { horario: '20:45', titulo: 'Festa', descricao: 'Pista liberada', responsavel: 'DJ', duracao: 180 }
      ],
      observacoes: 'Manter rigor no hor\u00e1rio. Ter plano B para chuva.',
      historico: [{ id: 'h1', status: 'rascunho', comentario: 'Roteiro criado', data: new Date().toISOString(), autor: 'Viviane' }]
    }]
  };
  saveData(data);
  return data;
}

let db = loadData();

document.querySelectorAll('.nav-item').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + btn.dataset.page).classList.add('active');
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

function renderAll() { renderDashboard(); renderEventos(); renderClientes(); renderRoteiros(); }

function formatDate(dateStr) {
  if (!dateStr) return '\u2014';
  const [y, m, d] = dateStr.split('-');
  return d + '/' + m + '/' + y;
}
function formatDateTime(iso) {
  return new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}
function formatMoney(val) {
  if (val == null || val === '') return '\u2014';
  return 'R$ ' + Number(val).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function getCliente(id) { return db.clientes.find(c => c.id === id) || { nome: '\u2014' }; }
function getRoteiroByEvento(eventoId) { return db.roteiros.find(r => r.eventoId === eventoId); }

function renderDashboard() {
  document.getElementById('stat-eventos').textContent = db.eventos.length;
  document.getElementById('stat-clientes').textContent = db.clientes.length;
  document.getElementById('stat-roteiros').textContent = db.roteiros.length;
  const container = document.getElementById('proximos-eventos');
  const hoje = new Date().toISOString().slice(0, 10);
  const proximos = db.eventos.filter(e => e.data >= hoje).sort((a, b) => a.data.localeCompare(b.data)).slice(0, 5);
  if (proximos.length === 0) { container.innerHTML = '<div class="empty">Nenhum evento pr\u00f3ximo encontrado.</div>'; return; }
  container.innerHTML = proximos.map(e => {
    const cliente = getCliente(e.clienteId);
    const roteiro = getRoteiroByEvento(e.id);
    const status = roteiro ? roteiro.status : null;
    return '<div class="list-item" onclick="abrirDetalhe(\'' + e.id + '\')"><div><div class="list-item-title">' + e.titulo + '</div><div class="list-item-sub">' + cliente.nome + ' \u00b7 ' + formatDate(e.data) + (e.horario ? ' \u00e0s ' + e.horario : '') + '</div></div>' + (status ? '<span class="badge badge-' + status + '">' + STATUS_LABELS[status] + '</span>' : '') + '</div>';
  }).join('');
}

function renderEventos() {
  const tbody = document.getElementById('tabela-eventos');
  if (db.eventos.length === 0) { tbody.innerHTML = '<tr><td colspan="7" class="empty">Nenhum evento cadastrado ainda.</td></tr>'; return; }
  tbody.innerHTML = db.eventos.map(e => {
    const cliente = getCliente(e.clienteId);
    const roteiro = getRoteiroByEvento(e.id);
    const status = roteiro ? roteiro.status : null;
    const pagStatus = e.statusPagamento || 'pendente';
    return '<tr><td><strong>' + e.titulo + '</strong>' + (e.local ? '<div style="font-size:12px;color:var(--slate-400);margin-top:2px">' + e.local + '</div>' : '') + '</td><td>' + cliente.nome + '</td><td>' + formatDate(e.data) + (e.horario ? '<div style="font-size:12px;color:var(--slate-400)">' + e.horario + '</div>' : '') + '</td><td>' + formatMoney(e.valor) + '</td><td><span class="badge badge-' + pagStatus + '">' + (PAG_LABELS[pagStatus] || pagStatus) + '</span></td><td>' + (status ? '<span class="badge badge-' + status + '">' + STATUS_LABELS[status] + '</span>' : '<span style="color:var(--slate-400);font-size:12px">Sem roteiro</span>') + '</td><td><button class="link" onclick="abrirDetalhe(\'' + e.id + '\')">Ver detalhes</button></td></tr>';
  }).join('');
}

function renderClientes() {
  const tbody = document.getElementById('tabela-clientes');
  if (db.clientes.length === 0) { tbody.innerHTML = '<tr><td colspan="4" class="empty">Nenhum cliente cadastrado.</td></tr>'; return; }
  tbody.innerHTML = db.clientes.map(c => {
    const qtd = db.eventos.filter(e => e.clienteId === c.id).length;
    return '<tr><td><strong>' + c.nome + '</strong></td><td>' + (c.email || '\u2014') + '</td><td>' + (c.telefone || '\u2014') + '</td><td>' + qtd + '</td></tr>';
  }).join('');
}

function renderRoteiros() {
  const tbody = document.getElementById('tabela-roteiros');
  if (db.roteiros.length === 0) { tbody.innerHTML = '<tr><td colspan="6" class="empty">Nenhum roteiro cadastrado.</td></tr>'; return; }
  tbody.innerHTML = db.roteiros.map(r => {
    const evento = db.eventos.find(e => e.id === r.eventoId);
    const cliente = evento ? getCliente(evento.clienteId) : { nome: '\u2014' };
    return '<tr><td><strong>' + (evento ? evento.titulo : '\u2014') + '</strong></td><td>' + cliente.nome + '</td><td>' + (evento ? formatDate(evento.data) : '\u2014') + '</td><td>v' + r.versao + '</td><td><span class="badge badge-' + r.status + '">' + STATUS_LABELS[r.status] + '</span></td><td><button class="link" onclick="abrirDetalhe(\'' + r.eventoId + '\')">Ver detalhes</button></td></tr>';
  }).join('');
}

function abrirDetalhe(eventoId) {
  const evento = db.eventos.find(e => e.id === eventoId);
  if (!evento) return;
  const cliente = getCliente(evento.clienteId);
  const roteiro = getRoteiroByEvento(eventoId);
  document.getElementById('detalhe-titulo').textContent = evento.titulo;
  document.getElementById('detalhe-cliente').textContent = cliente.nome;
  document.getElementById('detalhe-info').innerHTML = '<div class="info-card"><span class="icon">\ud83d\udcc5</span><div><label>Data e Hor\u00e1rio</label><strong>' + formatDate(evento.data) + (evento.horario ? ' \u00e0s ' + evento.horario : '') + '</strong></div></div><div class="info-card"><span class="icon">\ud83d\udccd</span><div><label>Local</label><strong>' + (evento.local || 'N\u00e3o informado') + '</strong></div></div><div class="info-card"><span class="icon">\ud83d\udc64</span><div><label>Cliente</label><strong>' + cliente.nome + '</strong>' + (cliente.email ? '<div style="font-size:12px;color:var(--slate-500)">' + cliente.email + '</div>' : '') + '</div></div>';
  renderPainelPagamento(evento);
  const painel = document.getElementById('painel-roteiro');
  if (!roteiro) painel.innerHTML = '<div class="card"><div class="empty">Este evento ainda n\u00e3o possui roteiro.</div></div>';
  else painel.innerHTML = renderPainelRoteiro(roteiro, evento);
  mostrarPagina('page-detalhe');
}

function renderPainelPagamento(evento) {
  const container = document.getElementById('painel-pagamento');
  const pagStatus = evento.statusPagamento || 'pendente';
  const valor = evento.valor || 0;
  const comprovantes = evento.comprovantes || [];
  const totalPago = comprovantes.reduce((s, c) => s + (Number(c.valor) || 0), 0);
  const restante = Math.max(0, valor - totalPago);
  let compsHtml = '';
  if (comprovantes.length > 0) {
    compsHtml = '<div class="comprovantes-lista"><p style="font-size:13px;font-weight:600;margin-bottom:8px;">Comprovantes enviados:</p>' + comprovantes.map(c => '<div class="comprovante-item"><div><strong>' + formatMoney(c.valor) + '</strong> \u00b7 ' + formatDate(c.data) + ' \u00b7 ' + (c.forma ? c.forma.toUpperCase() : '') + (c.obs ? '<div style="font-size:12px;color:var(--slate-500)">' + c.obs + '</div>' : '') + (c.arquivoNome ? '<div style="font-size:11px;color:var(--slate-400)">\ud83d\udcce ' + c.arquivoNome + '</div>' : '') + '</div><small style="color:var(--slate-400)">' + formatDateTime(c.enviadoEm) + '</small></div>').join('') + '</div>';
  }
  const pixKey = '79996002730';
  container.innerHTML = '<div class="card-header" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;"><h3>\ud83d\udcb0 Pagamento do Cliente</h3><div style="display:flex;gap:8px;flex-wrap:wrap;"><button class="btn btn-primary btn-sm" onclick="abrirModalComprovante(\'' + evento.id + '\')">+ Enviar Comprovante</button>' + (restante > 0 ? '<button class="btn btn-secondary btn-sm" onclick="gerarCobrancaPIX(\'' + evento.id + '\')">Gerar Cobran\u00e7a PIX</button><button class="btn btn-success btn-sm" onclick="abrirPagamentoOnline(\'' + evento.id + '\')">Pagar Online</button>' : '') + '</div></div><div style="padding: 20px 24px;"><div class="pagamento-grid"><div class="pagamento-card"><label>Valor do Contrato</label><strong>' + formatMoney(valor) + '</strong></div><div class="pagamento-card"><label>Total Pago</label><strong style="color:#059669">' + formatMoney(totalPago) + '</strong></div><div class="pagamento-card"><label>Restante</label><strong style="color:' + (restante > 0 ? '#dc2626' : '#059669') + '">' + formatMoney(restante) + '</strong></div><div class="pagamento-card"><label>Status</label><strong><span class="badge badge-' + pagStatus + '">' + PAG_LABELS[pagStatus] + '</span></strong></div></div>' + (restante > 0 ? '<div id="pix-box-' + evento.id + '" style="display:none; margin-top:16px; padding:16px; background:#f0fdf4; border:1px solid #bbf7d0; border-radius:12px;"><p style="font-weight:600; margin-bottom:10px; color:#166534;">Cobran\u00e7a PIX gerada</p><p style="font-size:13px; margin-bottom:8px;">Valor: <strong>' + formatMoney(restante) + '</strong></p><p style="font-size:13px; margin-bottom:8px;">Chave PIX (telefone):</p><div style="display:flex; gap:8px; align-items:center; margin-bottom:14px;"><code id="pix-key-' + evento.id + '" style="flex:1; background:white; padding:10px 12px; border-radius:8px; border:1px solid #d1d5db; font-size:14px; font-weight:600;">' + pixKey + '</code><button class="btn btn-secondary btn-sm" onclick="copiarPix(\'' + evento.id + '\')">Copiar</button></div><p style="font-size:13px; font-weight:500; margin-bottom:8px;">Enviar cobran\u00e7a para o cliente:</p><div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:12px;"><button class="btn btn-success btn-sm" onclick="enviarCobrancaWhatsApp(\'' + evento.id + '\')" style="background:#25D366;">\ud83d\udcf1 Enviar por WhatsApp</button><button class="btn btn-secondary btn-sm" onclick="enviarCobrancaEmail(\'' + evento.id + '\')">\u2709\ufe0f Enviar por E-mail</button></div><p style="font-size:12px; color:#64748b;">Ap\u00f3s o pagamento, registre o comprovante clicando em "+ Enviar Comprovante".</p></div>' : '') + compsHtml + '</div>';
}

function gerarCobrancaPIX(eventoId) {
  const box = document.getElementById('pix-box-' + eventoId);
  if (box) box.style.display = box.style.display === 'none' ? 'block' : 'none';
}

function copiarPix(eventoId) {
  const el = document.getElementById('pix-key-' + eventoId);
  if (!el) return;
  navigator.clipboard.writeText(el.textContent).then(function() { alert('Chave PIX copiada!'); }).catch(function() {
    var range = document.createRange(); range.selectNode(el); window.getSelection().removeAllRanges(); window.getSelection().addRange(range); document.execCommand('copy'); alert('Chave PIX copiada!');
  });
}

function enviarCobrancaWhatsApp(eventoId) {
  var evento = db.eventos.find(function(e) { return e.id === eventoId; });
  if (!evento) return;
  var cliente = getCliente(evento.clienteId);
  var restante = Math.max(0, (evento.valor || 0) - (evento.comprovantes || []).reduce(function(s, c) { return s + (Number(c.valor) || 0); }, 0));
  var pixKey = '79996002730';
  var mensagem = 'Ol\u00e1 ' + cliente.nome + '!%0A%0ASegue a cobran\u00e7a referente ao evento *' + evento.titulo + '*.%0A%0A\ud83d\udcb0 *Valor restante:* ' + formatMoney(restante) + '%0A\ud83d\udd11 *Chave PIX:* ' + pixKey + '%0A%0AAp\u00f3s o pagamento, por favor envie o comprovante.%0A%0AAtenciosamente,%0AViviane - Cerimonialista';
  window.open('https://wa.me/?text=' + mensagem, '_blank');
}

function enviarCobrancaEmail(eventoId) {
  var evento = db.eventos.find(function(e) { return e.id === eventoId; });
  if (!evento) return;
  var cliente = getCliente(evento.clienteId);
  var restante = Math.max(0, (evento.valor || 0) - (evento.comprovantes || []).reduce(function(s, c) { return s + (Number(c.valor) || 0); }, 0));
  var pixKey = '79996002730';
  var assunto = encodeURIComponent('Cobran\u00e7a PIX - ' + evento.titulo);
  var corpo = encodeURIComponent('Ol\u00e1 ' + cliente.nome + ',\n\nSegue a cobran\u00e7a referente ao evento "' + evento.titulo + '".\n\nValor restante: ' + formatMoney(restante) + '\nChave PIX: ' + pixKey + '\n\nAp\u00f3s o pagamento, por favor envie o comprovante.\n\nAtenciosamente,\nViviane - Cerimonialista');
  window.open('mailto:' + (cliente.email || '') + '?subject=' + assunto + '&body=' + corpo, '_blank');
}

function abrirPagamentoOnline(eventoId) {
  var evento = db.eventos.find(function(e) { return e.id === eventoId; });
  if (!evento) return;
  var restante = Math.max(0, (evento.valor || 0) - (evento.comprovantes || []).reduce(function(s, c) { return s + (Number(c.valor) || 0); }, 0));
  alert('Pagamento Online (simulado)\n\nEvento: ' + evento.titulo + '\nValor restante: ' + formatMoney(restante) + '\n\nUse a op\u00e7\u00e3o "Gerar Cobran\u00e7a PIX" ou registre o comprovante.');
}

function renderPainelRoteiro(roteiro, evento) {
  var acoes = ACOES[roteiro.status] || [];
  var precisaComentario = roteiro.status === 'em_analise_cliente';
  var acoesHtml = '';
  if (acoes.length > 0) {
    acoesHtml = '<div class="roteiro-actions"><p style="font-size:13px;font-weight:500;margin-bottom:10px;color:var(--slate-700)">A\u00e7\u00f5es dispon\u00edveis:</p>' + (precisaComentario ? '<label>Coment\u00e1rio <span style="color:#dc2626">*</span></label><textarea id="comentario-status" rows="3" placeholder="Descreva os ajustes necess\u00e1rios..."></textarea>' : '') + '<div class="acoes-btns">' + acoes.map(function(a) { return '<button class="btn ' + a.class + '" onclick="alterarStatus(\'' + roteiro.id + '\', \'' + a.status + '\')">' + a.label + '</button>'; }).join('') + '</div></div>';
  }
  var itensHtml = (roteiro.itens || []).map(function(item) {
    return '<div class="roteiro-item"><div class="item-hora"><strong>' + item.horario + '</strong><span>' + item.duracao + 'min</span></div><div class="item-content"><h4>' + item.titulo + '</h4>' + (item.descricao ? '<p>' + item.descricao + '</p>' : '') + '</div><div class="item-resp">' + (item.responsavel || '') + '</div></div>';
  }).join('');
  var historicoHtml = (roteiro.historico || []).slice().reverse().map(function(h) {
    return '<div class="historico-item"><div class="historico-dot"></div><div class="historico-content"><div class="historico-meta"><span class="badge badge-' + h.status + '">' + STATUS_LABELS[h.status] + '</span><small>' + formatDateTime(h.data) + '</small></div>' + (h.comentario ? '<p>' + h.comentario + '</p>' : '') + '<small>por ' + (h.autor || 'Sistema') + '</small></div></div>';
  }).join('');
  return '<div class="roteiro-header"><div class="roteiro-header-top"><div><h3 style="font-size:16px;font-weight:600">Roteiro do Evento</h3><p style="font-size:13px;color:var(--slate-500);margin-top:2px">Vers\u00e3o ' + roteiro.versao + ' \u00b7 ' + (roteiro.bloqueado ? 'Bloqueado' : 'Edit\u00e1vel') + '</p></div><div style="display:flex;align-items:center;gap:10px;"><button class="btn btn-pdf btn-sm" onclick="gerarPDF(\'' + roteiro.id + '\')">\ud83d\udcc4 Baixar PDF</button><span class="badge badge-' + roteiro.status + '">' + STATUS_LABELS[roteiro.status] + '</span></div></div>' + acoesHtml + '</div><div class="roteiro-itens" id="roteiro-conteudo-' + roteiro.id + '"><div style="padding:16px 24px;border-bottom:1px solid var(--slate-100);font-weight:600;font-size:15px">Conte\u00fado do Roteiro' + (roteiro.observacoes ? '<p style="font-size:13px;font-weight:400;color:var(--slate-600);margin-top:8px;background:#fffbeb;border:1px solid #fde68a;padding:10px 12px;border-radius:8px"><strong>Observa\u00e7\u00f5es:</strong> ' + roteiro.observacoes + '</p>' : '') + '</div>' + (itensHtml || '<div class="empty">Nenhum item no roteiro.</div>') + '</div><div class="historico"><div class="historico-header">\ud83d\udccb Hist\u00f3rico de Aprova\u00e7\u00e3o (' + ((roteiro.historico || []).length) + ')</div>' + (historicoHtml || '<div class="empty">Nenhum hist\u00f3rico.</div>') + '</div>';
}

function alterarStatus(roteiroId, novoStatus) {
  var roteiro = db.roteiros.find(function(r) { return r.id === roteiroId; });
  if (!roteiro) return;
  if (!TRANSICOES[roteiro.status] || TRANSICOES[roteiro.status].indexOf(novoStatus) === -1) { alert('Transi\u00e7\u00e3o n\u00e3o permitida.'); return; }
  var comentario = '';
  if (roteiro.status === 'em_analise_cliente') {
    var textarea = document.getElementById('comentario-status');
    comentario = textarea ? textarea.value.trim() : '';
    if (novoStatus === 'ajustes_solicitados' && !comentario) { alert('Coment\u00e1rio \u00e9 obrigat\u00f3rio ao solicitar ajustes.'); return; }
  }
  roteiro.status = novoStatus;
  if (novoStatus === 'aprovado_final') roteiro.bloqueado = true;
  roteiro.historico.push({ id: 'h' + Date.now(), status: novoStatus, comentario: comentario || null, data: new Date().toISOString(), autor: 'Viviane' });
  saveData(db);
  abrirDetalhe(roteiro.eventoId);
}

async function gerarPDF(roteiroId) {
  var roteiro = db.roteiros.find(function(r) { return r.id === roteiroId; });
  if (!roteiro) return;
  var evento = db.eventos.find(function(e) { return e.id === roteiro.eventoId; });
  var cliente = getCliente(evento.clienteId);
  var area = document.getElementById('pdf-area');
  area.innerHTML = '<div style="text-align:center; margin-bottom: 24px; border-bottom: 2px solid #c026d3; padding-bottom: 16px;"><h1 style="margin:0; font-size: 22px; color: #c026d3;">Roteiro do Evento</h1><p style="margin: 6px 0 0; font-size: 14px; color: #64748b;">Cerimonialista Viviane</p></div><div style="margin-bottom: 20px;"><h2 style="font-size: 18px; margin: 0 0 8px;">' + evento.titulo + '</h2><p style="margin: 4px 0; font-size: 13px;"><strong>Cliente:</strong> ' + cliente.nome + '</p><p style="margin: 4px 0; font-size: 13px;"><strong>Data:</strong> ' + formatDate(evento.data) + (evento.horario ? ' \u00e0s ' + evento.horario : '') + '</p><p style="margin: 4px 0; font-size: 13px;"><strong>Local:</strong> ' + (evento.local || '\u2014') + '</p></div>' + (roteiro.observacoes ? '<div style="background:#fffbeb;border:1px solid #fde68a;padding:12px;border-radius:8px;margin-bottom:20px;font-size:13px;"><strong>Observa\u00e7\u00f5es:</strong> ' + roteiro.observacoes + '</div>' : '') + '<table style="width:100%; border-collapse: collapse; font-size: 13px;"><thead><tr style="background:#f1f5f9;"><th style="text-align:left; padding:10px; border-bottom:1px solid #e2e8f0;">Hor\u00e1rio</th><th style="text-align:left; padding:10px; border-bottom:1px solid #e2e8f0;">Atividade</th><th style="text-align:left; padding:10px; border-bottom:1px solid #e2e8f0;">Respons\u00e1vel</th><th style="text-align:left; padding:10px; border-bottom:1px solid #e2e8f0;">Dura\u00e7\u00e3o</th></tr></thead><tbody>' + (roteiro.itens || []).map(function(item) { return '<tr><td style="padding:10px; border-bottom:1px solid #f1f5f9; font-weight:600; color:#c026d3;">' + item.horario + '</td><td style="padding:10px; border-bottom:1px solid #f1f5f9;"><strong>' + item.titulo + '</strong>' + (item.descricao ? '<br><span style="color:#64748b;font-size:12px;">' + item.descricao + '</span>' : '') + '</td><td style="padding:10px; border-bottom:1px solid #f1f5f9;">' + (item.responsavel || '\u2014') + '</td><td style="padding:10px; border-bottom:1px solid #f1f5f9;">' + item.duracao + ' min</td></tr>'; }).join('') + '</tbody></table><div style="margin-top: 40px; text-align: center; font-size: 11px; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 16px;">Documento gerado em ' + new Date().toLocaleString('pt-BR') + ' \u00b7 Sistema Cerimonialista \u00b7 Viviane</div>';
  try {
    var jsPDF = window.jspdf.jsPDF;
    var canvas = await html2canvas(area, { scale: 2, useCORS: true, logging: false });
    var imgData = canvas.toDataURL('image/png');
    var pdf = new jsPDF('p', 'mm', 'a4');
    var pdfWidth = pdf.internal.pageSize.getWidth();
    var pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('Roteiro_' + evento.titulo.replace(/[^a-zA-Z0-9]/g, '_') + '_v' + roteiro.versao + '.pdf');
  } catch (err) { console.error(err); alert('Erro ao gerar PDF. Tente novamente.'); }
}

function abrirModalEvento() {
  var select = document.getElementById('evento-cliente');
  select.innerHTML = db.clientes.map(function(c) { return '<option value="' + c.id + '">' + c.nome + '</option>'; }).join('') || '<option value="">Nenhum cliente cadastrado</option>';
  document.getElementById('form-evento').reset();
  document.getElementById('modal-evento').classList.add('open');
}
function abrirModalCliente() { document.getElementById('form-cliente').reset(); document.getElementById('modal-cliente').classList.add('open'); }
function abrirModalComprovante(eventoId) {
  document.getElementById('comp-evento-id').value = eventoId;
  document.getElementById('form-comprovante').reset();
  document.getElementById('comp-data').value = new Date().toISOString().slice(0, 10);
  document.getElementById('modal-comprovante').classList.add('open');
}
function fecharModal(id) { document.getElementById(id).classList.remove('open'); }

function salvarEvento(e) {
  e.preventDefault();
  var id = 'e' + Date.now();
  var roteiroId = 'r' + Date.now();
  var evento = {
    id: id, titulo: document.getElementById('evento-titulo').value.trim(), clienteId: document.getElementById('evento-cliente').value,
    tipo: document.getElementById('evento-tipo').value, data: document.getElementById('evento-data').value,
    horario: document.getElementById('evento-horario').value, local: document.getElementById('evento-local').value.trim(),
    valor: parseFloat(document.getElementById('evento-valor').value) || 0, statusPagamento: document.getElementById('evento-status-pag').value,
    comprovantes: [], observacoes: document.getElementById('evento-obs').value.trim(), roteiroId: roteiroId
  };
  var roteiro = {
    id: roteiroId, eventoId: id, status: 'rascunho', versao: 1, bloqueado: false, itens: [], observacoes: '',
    historico: [{ id: 'h' + Date.now(), status: 'rascunho', comentario: 'Roteiro criado automaticamente', data: new Date().toISOString(), autor: 'Viviane' }]
  };
  db.eventos.push(evento); db.roteiros.push(roteiro); saveData(db); fecharModal('modal-evento'); renderAll();
  document.querySelector('[data-page="eventos"]').click();
}

function salvarCliente(e) {
  e.preventDefault();
  var cliente = { id: 'c' + Date.now(), nome: document.getElementById('cliente-nome').value.trim(), email: document.getElementById('cliente-email').value.trim(), telefone: document.getElementById('cliente-telefone').value.trim() };
  db.clientes.push(cliente); saveData(db); fecharModal('modal-cliente'); renderAll();
  document.querySelector('[data-page="clientes"]').click();
}

function salvarComprovante(e) {
  e.preventDefault();
  var eventoId = document.getElementById('comp-evento-id').value;
  var evento = db.eventos.find(function(ev) { return ev.id === eventoId; });
  if (!evento) return;
  var arquivoInput = document.getElementById('comp-arquivo');
  var arquivoNome = arquivoInput.files[0] ? arquivoInput.files[0].name : null;
  var comprovante = {
    id: 'comp' + Date.now(), valor: parseFloat(document.getElementById('comp-valor').value) || 0,
    data: document.getElementById('comp-data').value, forma: document.getElementById('comp-forma').value,
    arquivoNome: arquivoNome, obs: document.getElementById('comp-obs').value.trim(), enviadoEm: new Date().toISOString()
  };
  if (!evento.comprovantes) evento.comprovantes = [];
  evento.comprovantes.push(comprovante);
  var totalPago = evento.comprovantes.reduce(function(s, c) { return s + (Number(c.valor) || 0); }, 0);
  var valorContrato = Number(evento.valor) || 0;
  if (totalPago >= valorContrato && valorContrato > 0) evento.statusPagamento = 'pago';
  else if (totalPago > 0) evento.statusPagamento = 'parcial';
  else evento.statusPagamento = 'pendente';
  saveData(db); fecharModal('modal-comprovante'); abrirDetalhe(eventoId);
}

document.querySelectorAll('.modal').forEach(function(modal) {
  modal.addEventListener('click', function(e) { if (e.target === modal) modal.classList.remove('open'); });
});

renderAll();
