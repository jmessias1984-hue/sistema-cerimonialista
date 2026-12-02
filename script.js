// ===================== DADOS =====================
const STATUS_LABELS = { rascunho:'Rascunho', em_revisao_interna:'Em Revis\u00e3o Interna', aguardando_cliente:'Aguardando Cliente', em_analise_cliente:'Em An\u00e1lise do Cliente', ajustes_solicitados:'Ajustes Solicitados', aprovado:'Aprovado', aprovado_final:'Aprovado Final', distribuido:'Distribu\u00eddo', versao_execucao:'Vers\u00e3o de Execu\u00e7\u00e3o', cancelado:'Cancelado' };
const TIPO_LABELS = { casamento:'Casamento', formatura:'Formatura', corporativo:'Corporativo', aniversario:'Anivers\u00e1rio', debutante:'15 Anos', outro:'Outro' };
const PAG_LABELS = { pendente:'Pendente', parcial:'Parcial', pago:'Pago' };
const TRANSICOES = { rascunho:['em_revisao_interna'], em_revisao_interna:['aguardando_cliente'], aguardando_cliente:['em_analise_cliente'], em_analise_cliente:['aprovado','ajustes_solicitados'], ajustes_solicitados:['em_revisao_interna'], aprovado:['aprovado_final'], aprovado_final:['distribuido'], distribuido:['versao_execucao'], versao_execucao:[], cancelado:[] };
const ACOES = {
  rascunho:[{label:'Enviar para Revis\u00e3o Interna',status:'em_revisao_interna',class:'btn-primary'}],
  em_revisao_interna:[{label:'Enviar ao Cliente',status:'aguardando_cliente',class:'btn-primary'}],
  aguardando_cliente:[{label:'Marcar como Em An\u00e1lise',status:'em_analise_cliente',class:'btn-secondary'}],
  em_analise_cliente:[{label:'Aprovar Roteiro',status:'aprovado',class:'btn-success'},{label:'Solicitar Ajustes',status:'ajustes_solicitados',class:'btn-danger'}],
  ajustes_solicitados:[{label:'Voltar para Revis\u00e3o (ap\u00f3s ajustes)',status:'em_revisao_interna',class:'btn-primary'}],
  aprovado:[{label:'Confirmar Aprova\u00e7\u00e3o Final',status:'aprovado_final',class:'btn-success'}],
  aprovado_final:[{label:'Distribuir para Equipe',status:'distribuido',class:'btn-primary'}],
  distribuido:[{label:'Gerar Vers\u00e3o de Execu\u00e7\u00e3o',status:'versao_execucao',class:'btn-secondary'}]
};

function loadData(){const r=localStorage.getItem('cerimonialista_data_v2');if(r)return JSON.parse(r);return seedData()}
function saveData(d){localStorage.setItem('cerimonialista_data_v2',JSON.stringify(d))}
function seedData(){
  const data={
    clientes:[{id:'c1',nome:'Ana e Pedro Silva',email:'ana.pedro@email.com',telefone:'(79) 98888-1234'}],
    eventos:[{id:'e1',titulo:'Casamento Ana & Pedro',clienteId:'c1',tipo:'casamento',data:'2026-12-15',horario:'16:00',local:'Espa\u00e7o Jardim das Flores - Aracaju/SE',observacoes:'Casamento ao ar livre.',valor:4500,statusPagamento:'parcial',comprovantes:[{id:'comp1',valor:2250,data:'2026-11-10',forma:'pix',arquivoNome:'comprovante_sinal.pdf',obs:'Sinal de 50%',enviadoEm:new Date().toISOString()}],roteiroId:'r1'}],
    roteiros:[{id:'r1',eventoId:'e1',status:'rascunho',versao:1,bloqueado:false,itens:[
      {horario:'15:30',titulo:'Chegada da equipe',descricao:'Montagem final',responsavel:'Cerimonialista',duracao:30},
      {horario:'16:00',titulo:'Chegada dos convidados',descricao:'Recep\u00e7\u00e3o',responsavel:'Equipe de recep\u00e7\u00e3o',duracao:60},
      {horario:'17:00',titulo:'Entrada dos padrinhos',descricao:'Marcha dos padrinhos',responsavel:'Cerimonialista',duracao:8},
      {horario:'17:10',titulo:'Entrada dos noivos',descricao:'Marcha nupcial',responsavel:'Cerimonialista',duracao:5},
      {horario:'17:20',titulo:'Celebra\u00e7\u00e3o',descricao:'Cerim\u00f4nia',responsavel:'Celebrante',duracao:40},
      {horario:'18:00',titulo:'Sess\u00e3o de fotos e coquetel',descricao:'Fotos + coquetel',responsavel:'Fot\u00f3grafo + Buffet',duracao:60},
      {horario:'19:00',titulo:'Jantar',descricao:'In\u00edcio do jantar',responsavel:'Buffet',duracao:90},
      {horario:'20:30',titulo:'Valsa dos noivos',descricao:'Primeira dan\u00e7a',responsavel:'DJ + Cerimonialista',duracao:10},
      {horario:'20:45',titulo:'Festa',descricao:'Pista liberada',responsavel:'DJ',duracao:180}
    ],observacoes:'Manter rigor no hor\u00e1rio. Ter plano B para chuva.',historico:[{id:'h1',status:'rascunho',comentario:'Roteiro criado',data:new Date().toISOString(),autor:'Viviane'}]}]
  };
  saveData(data);return data;
}
let db=loadData();

document.querySelectorAll('.nav-item').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('.nav-item').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
    document.getElementById('page-'+btn.dataset.page).classList.add('active');
    renderAll();
  });
});
function mostrarPagina(id){document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));document.getElementById(id).classList.add('active');document.querySelectorAll('.nav-item').forEach(b=>b.classList.remove('active'))}
function voltarParaEventos(){mostrarPagina('page-eventos');document.querySelector('[data-page="eventos"]').classList.add('active');renderEventos()}
function renderAll(){renderDashboard();renderEventos();renderClientes();renderRoteiros()}
function formatDate(d){if(!d)return'\u2014';const[y,m,dd]=d.split('-');return dd+'/'+m+'/'+y}
function formatDateTime(iso){return new Date(iso).toLocaleString('pt-BR',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})}
function formatMoney(v){if(v==null||v==='')return'\u2014';return'R$ '+Number(v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})}
function getCliente(id){return db.clientes.find(c=>c.id===id)||{nome:'\u2014'}}
function getRoteiroByEvento(id){return db.roteiros.find(r=>r.eventoId===id)}

function renderDashboard(){
  document.getElementById('stat-eventos').textContent=db.eventos.length;
  document.getElementById('stat-clientes').textContent=db.clientes.length;
  document.getElementById('stat-roteiros').textContent=db.roteiros.length;
  const c=document.getElementById('proximos-eventos'),hoje=new Date().toISOString().slice(0,10);
  const prox=db.eventos.filter(e=>e.data>=hoje).sort((a,b)=>a.data.localeCompare(b.data)).slice(0,5);
  if(!prox.length){c.innerHTML='<div class="empty">Nenhum evento pr\u00f3ximo encontrado.</div>';return}
  c.innerHTML=prox.map(e=>{const cl=getCliente(e.clienteId),r=getRoteiroByEvento(e.id),s=r?r.status:null;
    return'<div class="list-item" onclick="abrirDetalhe(\''+e.id+'\')"><div><div class="list-item-title">'+e.titulo+'</div><div class="list-item-sub">'+cl.nome+' \u00b7 '+formatDate(e.data)+(e.horario?' \u00e0s '+e.horario:'')+'</div></div>'+(s?'<span class="badge badge-'+s+'">'+STATUS_LABELS[s]+'</span>':'')+'</div>'}).join('');
}
function renderEventos(){
  const t=document.getElementById('tabela-eventos');
  if(!db.eventos.length){t.innerHTML='<tr><td colspan="7" class="empty">Nenhum evento cadastrado ainda.</td></tr>';return}
  t.innerHTML=db.eventos.map(e=>{const cl=getCliente(e.clienteId),r=getRoteiroByEvento(e.id),s=r?r.status:null,p=e.statusPagamento||'pendente';
    return'<tr><td><strong>'+e.titulo+'</strong>'+(e.local?'<div style="font-size:12px;color:var(--slate-400);margin-top:2px">'+e.local+'</div>':'')+'</td><td>'+cl.nome+'</td><td>'+formatDate(e.data)+(e.horario?'<div style="font-size:12px;color:var(--slate-400)">'+e.horario+'</div>':'')+'</td><td>'+formatMoney(e.valor)+'</td><td><span class="badge badge-'+p+'">'+(PAG_LABELS[p]||p)+'</span></td><td>'+(s?'<span class="badge badge-'+s+'">'+STATUS_LABELS[s]+'</span>':'<span style="color:var(--slate-400);font-size:12px">Sem roteiro</span>')+'</td><td><button class="link" onclick="abrirDetalhe(\''+e.id+'\')">Ver detalhes</button></td></tr>'}).join('');
}
function renderClientes(){
  const t=document.getElementById('tabela-clientes');
  if(!db.clientes.length){t.innerHTML='<tr><td colspan="4" class="empty">Nenhum cliente cadastrado.</td></tr>';return}
  t.innerHTML=db.clientes.map(c=>{const q=db.eventos.filter(e=>e.clienteId===c.id).length;
    return'<tr><td><strong>'+c.nome+'</strong></td><td>'+(c.email||'\u2014')+'</td><td>'+(c.telefone||'\u2014')+'</td><td>'+q+'</td></tr>'}).join('');
}
function renderRoteiros(){
  const t=document.getElementById('tabela-roteiros');
  if(!db.roteiros.length){t.innerHTML='<tr><td colspan="6" class="empty">Nenhum roteiro cadastrado.</td></tr>';return}
  t.innerHTML=db.roteiros.map(r=>{const e=db.eventos.find(x=>x.id===r.eventoId),cl=e?getCliente(e.clienteId):{nome:'\u2014'};
    return'<tr><td><strong>'+(e?e.titulo:'\u2014')+'</strong></td><td>'+cl.nome+'</td><td>'+(e?formatDate(e.data):'\u2014')+'</td><td>v'+r.versao+'</td><td><span class="badge badge-'+r.status+'">'+STATUS_LABELS[r.status]+'</span></td><td><button class="link" onclick="abrirDetalhe(\''+r.eventoId+'\')">Ver detalhes</button></td></tr>'}).join('');
}

function abrirDetalhe(eventoId){
  const evento=db.eventos.find(e=>e.id===eventoId);if(!evento)return;
  const cliente=getCliente(evento.clienteId),roteiro=getRoteiroByEvento(eventoId);
  document.getElementById('detalhe-titulo').textContent=evento.titulo;
  document.getElementById('detalhe-cliente').textContent=cliente.nome;
  document.getElementById('detalhe-info').innerHTML='<div class="info-card"><span class="icon">\ud83d\udcc5</span><div><label>Data e Hor\u00e1rio</label><strong>'+formatDate(evento.data)+(evento.horario?' \u00e0s '+evento.horario:'')+'</strong></div></div><div class="info-card"><span class="icon">\ud83d\udccd</span><div><label>Local</label><strong>'+(evento.local||'N\u00e3o informado')+'</strong></div></div><div class="info-card"><span class="icon">\ud83d\udc64</span><div><label>Cliente</label><strong>'+cliente.nome+'</strong>'+(cliente.email?'<div style="font-size:12px;color:var(--slate-500)">'+cliente.email+'</div>':'')+'</div></div>';
  renderPainelPagamento(evento);
  document.getElementById('painel-roteiro').innerHTML=roteiro?renderPainelRoteiro(roteiro,evento):'<div class="card"><div class="empty">Este evento ainda n\u00e3o possui roteiro.</div></div>';
  mostrarPagina('page-detalhe');
}

function renderPainelPagamento(evento){
  const container=document.getElementById('painel-pagamento');
  const pagStatus=evento.statusPagamento||'pendente',valor=evento.valor||0;
  const comprovantes=evento.comprovantes||[];
  const totalPago=comprovantes.reduce((s,c)=>s+(Number(c.valor)||0),0);
  const restante=Math.max(0,valor-totalPago);
  let compsHtml='';
  if(comprovantes.length){
    compsHtml='<div class="comprovantes-lista"><p style="font-size:13px;font-weight:600;margin-bottom:8px;">Comprovantes enviados:</p>'+comprovantes.map(c=>'<div class="comprovante-item"><div><strong>'+formatMoney(c.valor)+'</strong> \u00b7 '+formatDate(c.data)+' \u00b7 '+(c.forma||'').toUpperCase()+(c.obs?'<div style="font-size:12px;color:var(--slate-500)">'+c.obs+'</div>':'')+(c.arquivoNome?'<div style="font-size:11px;color:var(--slate-400)">\ud83d\udcce '+c.arquivoNome+'</div>':'')+'</div><small style="color:var(--slate-400)">'+formatDateTime(c.enviadoEm)+'</small></div>').join('')+'</div>';
  }
  const pixKey='79996002730';
  container.innerHTML='<div class="card-header" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;"><h3>\ud83d\udcb0 Pagamento do Cliente</h3><div style="display:flex;gap:8px;flex-wrap:wrap;"><button class="btn btn-primary btn-sm" onclick="abrirModalComprovante(\''+evento.id+'\')">+ Enviar Comprovante</button>'+(restante>0?'<button class="btn btn-secondary btn-sm" onclick="gerarCobrancaPIX(\''+evento.id+'\')">Gerar Cobran\u00e7a PIX</button><button class="btn btn-success btn-sm" onclick="abrirPagamentoOnline(\''+evento.id+'\')">Pagar Online</button>':'')+'</div></div><div style="padding:20px 24px;"><div class="pagamento-grid"><div class="pagamento-card"><label>Valor do Contrato</label><strong>'+formatMoney(valor)+'</strong></div><div class="pagamento-card"><label>Total Pago</label><strong style="color:#059669">'+formatMoney(totalPago)+'</strong></div><div class="pagamento-card"><label>Restante</label><strong style="color:'+(restante>0?'#dc2626':'#059669')+'">'+formatMoney(restante)+'</strong></div><div class="pagamento-card"><label>Status</label><strong><span class="badge badge-'+pagStatus+'">'+PAG_LABELS[pagStatus]+'</span></strong></div></div>'+(restante>0?'<div id="pix-box-'+evento.id+'" style="display:none;margin-top:16px;padding:16px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;"><p style="font-weight:600;margin-bottom:10px;color:#166534;">Cobran\u00e7a PIX gerada</p><p style="font-size:13px;margin-bottom:8px;">Valor: <strong>'+formatMoney(restante)+'</strong></p><p style="font-size:13px;margin-bottom:8px;">Chave PIX (telefone):</p><div style="display:flex;gap:8px;align-items:center;margin-bottom:14px;"><code id="pix-key-'+evento.id+'" style="flex:1;background:white;padding:10px 12px;border-radius:8px;border:1px solid #d1d5db;font-size:14px;font-weight:600;">'+pixKey+'</code><button class="btn btn-secondary btn-sm" onclick="copiarPix(\''+evento.id+'\')">Copiar</button></div><p style="font-size:13px;font-weight:500;margin-bottom:8px;">Enviar cobran\u00e7a para o cliente:</p><div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px;"><button class="btn btn-success btn-sm" onclick="enviarCobrancaWhatsApp(\''+evento.id+'\')" style="background:#25D366;">\ud83d\udcf1 Enviar por WhatsApp</button><button class="btn btn-secondary btn-sm" onclick="enviarCobrancaEmail(\''+evento.id+'\')">\u2709\ufe0f Enviar por E-mail</button></div><p style="font-size:12px;color:#64748b;">Ap\u00f3s o pagamento, registre o comprovante clicando em "+ Enviar Comprovante".</p></div>':'')+compsHtml+'</div>';
}

function gerarCobrancaPIX(id){const b=document.getElementById('pix-box-'+id);if(b)b.style.display=b.style.display==='none'?'block':'none'}
function copiarPix(id){const el=document.getElementById('pix-key-'+id);if(!el)return;navigator.clipboard.writeText(el.textContent).then(()=>alert('Chave PIX copiada!')).catch(()=>{const r=document.createRange();r.selectNode(el);window.getSelection().removeAllRanges();window.getSelection().addRange(r);document.execCommand('copy');alert('Chave PIX copiada!')})}
function enviarCobrancaWhatsApp(eventoId){
  const evento=db.eventos.find(e=>e.id===eventoId);if(!evento)return;
  const cliente=getCliente(evento.clienteId);
  const restante=Math.max(0,(evento.valor||0)-(evento.comprovantes||[]).reduce((s,c)=>s+(Number(c.valor)||0),0));
  const msg='Ol\u00e1 '+cliente.nome+'!%0A%0ASegue a cobran\u00e7a referente ao evento *'+evento.titulo+'*.%0A%0A\ud83d\udcb0 *Valor restante:* '+formatMoney(restante)+'%0A\ud83d\udd11 *Chave PIX:* 79996002730%0A%0AAp\u00f3s o pagamento, por favor envie o comprovante.%0A%0AAtenciosamente,%0AViviane - Cerimonialista';
  window.open('https://wa.me/?text='+msg,'_blank');
}
function enviarCobrancaEmail(eventoId){
  const evento=db.eventos.find(e=>e.id===eventoId);if(!evento)return;
  const cliente=getCliente(evento.clienteId);
  const restante=Math.max(0,(evento.valor||0)-(evento.comprovantes||[]).reduce((s,c)=>s+(Number(c.valor)||0),0));
  const assunto=encodeURIComponent('Cobran\u00e7a PIX - '+evento.titulo);
  const corpo=encodeURIComponent('Ol\u00e1 '+cliente.nome+',\n\nSegue a cobran\u00e7a referente ao evento "'+evento.titulo+'".\n\nValor restante: '+formatMoney(restante)+'\nChave PIX: 79996002730\n\nAp\u00f3s o pagamento, por favor envie o comprovante.\n\nAtenciosamente,\nViviane - Cerimonialista');
  window.open('mailto:'+(cliente.email||'')+'?subject='+assunto+'&body='+corpo,'_blank');
}
function abrirPagamentoOnline(eventoId){
  const evento=db.eventos.find(e=>e.id===eventoId);if(!evento)return;
  const restante=Math.max(0,(evento.valor||0)-(evento.comprovantes||[]).reduce((s,c)=>s+(Number(c.valor)||0),0));
  alert('Pagamento Online (simulado)\n\nEvento: '+evento.titulo+'\nValor restante: '+formatMoney(restante)+'\n\nUse "Gerar Cobran\u00e7a PIX" ou registre o comprovante.');
}

function renderPainelRoteiro(roteiro,evento){
  const acoes=ACOES[roteiro.status]||[],precisa=roteiro.status==='em_analise_cliente';
  let acoesHtml='';
  if(acoes.length){
    acoesHtml='<div class="roteiro-actions"><p style="font-size:13px;font-weight:500;margin-bottom:10px;color:var(--slate-700)">A\u00e7\u00f5es dispon\u00edveis:</p>'+(precisa?'<label>Coment\u00e1rio <span style="color:#dc2626">*</span></label><textarea id="comentario-status" rows="3" placeholder="Descreva os ajustes necess\u00e1rios..."></textarea>':'')+'<div class="acoes-btns">'+acoes.map(a=>'<button class="btn '+a.class+'" onclick="alterarStatus(\''+roteiro.id+'\',\''+a.status+'\')">'+a.label+'</button>').join('')+'</div></div>';
  }
  const itensHtml=(roteiro.itens||[]).map(item=>'<div class="roteiro-item"><div class="item-hora"><strong>'+item.horario+'</strong><span>'+item.duracao+'min</span></div><div class="item-content"><h4>'+item.titulo+'</h4>'+(item.descricao?'<p>'+item.descricao+'</p>':'')+'</div><div class="item-resp">'+(item.responsavel||'')+'</div></div>').join('');
  const histHtml=(roteiro.historico||[]).slice().reverse().map(h=>'<div class="historico-item"><div class="historico-dot"></div><div class="historico-content"><div class="historico-meta"><span class="badge badge-'+h.status+'">'+STATUS_LABELS[h.status]+'</span><small>'+formatDateTime(h.data)+'</small></div>'+(h.comentario?'<p>'+h.comentario+'</p>':'')+'<small>por '+(h.autor||'Sistema')+'</small></div></div>').join('');
  return'<div class="roteiro-header"><div class="roteiro-header-top"><div><h3 style="font-size:16px;font-weight:600">Roteiro do Evento</h3><p style="font-size:13px;color:var(--slate-500);margin-top:2px">Vers\u00e3o '+roteiro.versao+' \u00b7 '+(roteiro.bloqueado?'Bloqueado':'Edit\u00e1vel')+'</p></div><div style="display:flex;align-items:center;gap:10px;"><button class="btn btn-pdf btn-sm" onclick="gerarPDF(\''+roteiro.id+'\')">\ud83d\udcc4 Baixar PDF</button><span class="badge badge-'+roteiro.status+'">'+STATUS_LABELS[roteiro.status]+'</span></div></div>'+acoesHtml+'</div><div class="roteiro-itens"><div style="padding:16px 24px;border-bottom:1px solid var(--slate-100);font-weight:600;font-size:15px">Conte\u00fado do Roteiro'+(roteiro.observacoes?'<p style="font-size:13px;font-weight:400;color:var(--slate-600);margin-top:8px;background:#fffbeb;border:1px solid #fde68a;padding:10px 12px;border-radius:8px"><strong>Observa\u00e7\u00f5es:</strong> '+roteiro.observacoes+'</p>':'')+'</div>'+(itensHtml||'<div class="empty">Nenhum item no roteiro.</div>')+'</div><div class="historico"><div class="historico-header">\ud83d\udccb Hist\u00f3rico de Aprova\u00e7\u00e3o ('+((roteiro.historico||[]).length)+')</div>'+(histHtml||'<div class="empty">Nenhum hist\u00f3rico.</div>')+'</div>';
}

function alterarStatus(roteiroId,novoStatus){
  const roteiro=db.roteiros.find(r=>r.id===roteiroId);if(!roteiro)return;
  if(!TRANSICOES[roteiro.status]||!TRANSICOES[roteiro.status].includes(novoStatus)){alert('Transi\u00e7\u00e3o n\u00e3o permitida.');return}
  let comentario='';
  if(roteiro.status==='em_analise_cliente'){
    const ta=document.getElementById('comentario-status');
    comentario=ta?ta.value.trim():'';
    if(novoStatus==='ajustes_solicitados'&&!comentario){alert('Coment\u00e1rio \u00e9 obrigat\u00f3rio ao solicitar ajustes.');return}
  }
  roteiro.status=novoStatus;
  if(novoStatus==='aprovado_final')roteiro.bloqueado=true;
  roteiro.historico.push({id:'h'+Date.now(),status:novoStatus,comentario:comentario||null,data:new Date().toISOString(),autor:'Viviane'});
  saveData(db);abrirDetalhe(roteiro.eventoId);
}

async function gerarPDF(roteiroId){
  const roteiro=db.roteiros.find(r=>r.id===roteiroId);if(!roteiro)return;
  const evento=db.eventos.find(e=>e.id===roteiro.eventoId),cliente=getCliente(evento.clienteId);
  const area=document.getElementById('pdf-area');
  area.innerHTML='<div style="text-align:center;margin-bottom:24px;border-bottom:2px solid #c026d3;padding-bottom:16px;"><h1 style="margin:0;font-size:22px;color:#c026d3;">Roteiro do Evento</h1><p style="margin:6px 0 0;font-size:14px;color:#64748b;">Cerimonialista Viviane</p></div><div style="margin-bottom:20px;"><h2 style="font-size:18px;margin:0 0 8px;">'+evento.titulo+'</h2><p style="margin:4px 0;font-size:13px;"><strong>Cliente:</strong> '+cliente.nome+'</p><p style="margin:4px 0;font-size:13px;"><strong>Data:</strong> '+formatDate(evento.data)+(evento.horario?' \u00e0s '+evento.horario:'')+'</p><p style="margin:4px 0;font-size:13px;"><strong>Local:</strong> '+(evento.local||'\u2014')+'</p></div>'+(roteiro.observacoes?'<div style="background:#fffbeb;border:1px solid #fde68a;padding:12px;border-radius:8px;margin-bottom:20px;font-size:13px;"><strong>Observa\u00e7\u00f5es:</strong> '+roteiro.observacoes+'</div>':'')+'<table style="width:100%;border-collapse:collapse;font-size:13px;"><thead><tr style="background:#f1f5f9;"><th style="text-align:left;padding:10px;border-bottom:1px solid #e2e8f0;">Hor\u00e1rio</th><th style="text-align:left;padding:10px;border-bottom:1px solid #e2e8f0;">Atividade</th><th style="text-align:left;padding:10px;border-bottom:1px solid #e2e8f0;">Respons\u00e1vel</th><th style="text-align:left;padding:10px;border-bottom:1px solid #e2e8f0;">Dura\u00e7\u00e3o</th></tr></thead><tbody>'+(roteiro.itens||[]).map(i=>'<tr><td style="padding:10px;border-bottom:1px solid #f1f5f9;font-weight:600;color:#c026d3;">'+i.horario+'</td><td style="padding:10px;border-bottom:1px solid #f1f5f9;"><strong>'+i.titulo+'</strong>'+(i.descricao?'<br><span style="color:#64748b;font-size:12px;">'+i.descricao+'</span>':'')+'</td><td style="padding:10px;border-bottom:1px solid #f1f5f9;">'+(i.responsavel||'\u2014')+'</td><td style="padding:10px;border-bottom:1px solid #f1f5f9;">'+i.duracao+' min</td></tr>').join('')+'</tbody></table><div style="margin-top:40px;text-align:center;font-size:11px;color:#94a3b8;border-top:1px solid #e2e8f0;padding-top:16px;">Documento gerado em '+new Date().toLocaleString('pt-BR')+' \u00b7 Sistema Cerimonialista \u00b7 Viviane</div>';
  try{
    const{jsPDF}=window.jspdf;
    const canvas=await html2canvas(area,{scale:2,useCORS:true,logging:false});
    const img=canvas.toDataURL('image/png');
    const pdf=new jsPDF('p','mm','a4');
    const w=pdf.internal.pageSize.getWidth(),h=(canvas.height*w)/canvas.width;
    pdf.addImage(img,'PNG',0,0,w,h);
    pdf.save('Roteiro_'+evento.titulo.replace(/[^a-zA-Z0-9]/g,'_')+'_v'+roteiro.versao+'.pdf');
  }catch(err){console.error(err);alert('Erro ao gerar PDF.')}
}

function abrirModalEvento(){
  document.getElementById('evento-cliente').innerHTML=db.clientes.map(c=>'<option value="'+c.id+'">'+c.nome+'</option>').join('')||'<option value="">Nenhum cliente</option>';
  document.getElementById('form-evento').reset();document.getElementById('modal-evento').classList.add('open');
}
function abrirModalCliente(){document.getElementById('form-cliente').reset();document.getElementById('modal-cliente').classList.add('open')}
function abrirModalComprovante(id){document.getElementById('comp-evento-id').value=id;document.getElementById('form-comprovante').reset();document.getElementById('comp-data').value=new Date().toISOString().slice(0,10);document.getElementById('modal-comprovante').classList.add('open')}
function fecharModal(id){document.getElementById(id).classList.remove('open')}

function salvarEvento(e){
  e.preventDefault();
  const id='e'+Date.now(),rid='r'+Date.now();
  db.eventos.push({id:id,titulo:document.getElementById('evento-titulo').value.trim(),clienteId:document.getElementById('evento-cliente').value,tipo:document.getElementById('evento-tipo').value,data:document.getElementById('evento-data').value,horario:document.getElementById('evento-horario').value,local:document.getElementById('evento-local').value.trim(),valor:parseFloat(document.getElementById('evento-valor').value)||0,statusPagamento:document.getElementById('evento-status-pag').value,comprovantes:[],observacoes:document.getElementById('evento-obs').value.trim(),roteiroId:rid});
  db.roteiros.push({id:rid,eventoId:id,status:'rascunho',versao:1,bloqueado:false,itens:[],observacoes:'',historico:[{id:'h'+Date.now(),status:'rascunho',comentario:'Roteiro criado',data:new Date().toISOString(),autor:'Viviane'}]});
  saveData(db);fecharModal('modal-evento');renderAll();document.querySelector('[data-page="eventos"]').click();
}
function salvarCliente(e){
  e.preventDefault();
  db.clientes.push({id:'c'+Date.now(),nome:document.getElementById('cliente-nome').value.trim(),email:document.getElementById('cliente-email').value.trim(),telefone:document.getElementById('cliente-telefone').value.trim()});
  saveData(db);fecharModal('modal-cliente');renderAll();document.querySelector('[data-page="clientes"]').click();
}

function salvarComprovante(e){
  e.preventDefault();
  const eventoId=document.getElementById('comp-evento-id').value;
  const evento=db.eventos.find(ev=>ev.id===eventoId);if(!evento)return;
  const arquivoInput=document.getElementById('comp-arquivo');
  const comprovante={id:'comp'+Date.now(),valor:parseFloat(document.getElementById('comp-valor').value)||0,data:document.getElementById('comp-data').value,forma:document.getElementById('comp-forma').value,arquivoNome:arquivoInput.files[0]?arquivoInput.files[0].name:null,obs:document.getElementById('comp-obs').value.trim(),enviadoEm:new Date().toISOString()};
  if(!evento.comprovantes)evento.comprovantes=[];
  evento.comprovantes.push(comprovante);
  const totalPago=evento.comprovantes.reduce((s,c)=>s+(Number(c.valor)||0),0);
  const valorContrato=Number(evento.valor)||0;
  if(totalPago>=valorContrato&&valorContrato>0)evento.statusPagamento='pago';
  else if(totalPago>0)evento.statusPagamento='parcial';
  else evento.statusPagamento='pendente';
  saveData(db);fecharModal('modal-comprovante');
  mostrarOpcoesComprovante(evento,comprovante);
  abrirDetalhe(eventoId);
}

function mostrarOpcoesComprovante(evento,comprovante){
  const cliente=getCliente(evento.clienteId);
  const totalPago=(evento.comprovantes||[]).reduce((s,c)=>s+(Number(c.valor)||0),0);
  const restante=Math.max(0,(evento.valor||0)-totalPago);
  let modal=document.getElementById('modal-opcoes-comprovante');
  if(!modal){modal=document.createElement('div');modal.id='modal-opcoes-comprovante';modal.className='modal';document.body.appendChild(modal)}
  modal.innerHTML='<div class="modal-content"><div class="modal-header"><h3>Comprovante registrado!</h3><button class="modal-close" onclick="fecharModalOpcoesComprovante()">\u00d7</button></div><div style="padding:20px 24px;"><p style="margin-bottom:16px;font-size:14px;color:var(--slate-600);">O pagamento de <strong>'+formatMoney(comprovante.valor)+'</strong> foi registrado com sucesso.</p><div style="background:var(--slate-50);border-radius:10px;padding:14px 16px;margin-bottom:20px;font-size:13px;"><p><strong>Cliente:</strong> '+cliente.nome+'</p><p><strong>Evento:</strong> '+evento.titulo+'</p><p><strong>Valor pago:</strong> '+formatMoney(comprovante.valor)+'</p><p><strong>Data:</strong> '+formatDate(comprovante.data)+'</p><p><strong>Forma:</strong> '+(comprovante.forma||'').toUpperCase()+'</p>'+(comprovante.obs?'<p><strong>Obs:</strong> '+comprovante.obs+'</p>':'')+'<p style="margin-top:8px;"><strong>Total pago:</strong> '+formatMoney(totalPago)+' \u00b7 <strong>Restante:</strong> '+formatMoney(restante)+'</p></div><p style="font-size:13px;font-weight:500;margin-bottom:10px;">O que deseja fazer agora?</p><div style="display:flex;flex-direction:column;gap:10px;"><button class="btn btn-success" style="background:#25D366;width:100%;" onclick="enviarComprovanteWhatsApp(\''+evento.id+'\',\''+comprovante.id+'\')">\ud83d\udcf1 Enviar recibo por WhatsApp</button><button class="btn btn-pdf" style="width:100%;" onclick="baixarReciboPDF(\''+evento.id+'\',\''+comprovante.id+'\')">\ud83d\udcc4 Baixar recibo em PDF</button><button class="btn btn-secondary" style="width:100%;" onclick="fecharModalOpcoesComprovante()">Fechar</button></div></div></div>';
  modal.classList.add('open');
}
function fecharModalOpcoesComprovante(){const m=document.getElementById('modal-opcoes-comprovante');if(m)m.classList.remove('open')}

function enviarComprovanteWhatsApp(eventoId,comprovanteId){
  const evento=db.eventos.find(e=>e.id===eventoId);if(!evento)return;
  const cliente=getCliente(evento.clienteId);
  const comprovante=(evento.comprovantes||[]).find(c=>c.id===comprovanteId);if(!comprovante)return;
  const totalPago=(evento.comprovantes||[]).reduce((s,c)=>s+(Number(c.valor)||0),0);
  const restante=Math.max(0,(evento.valor||0)-totalPago);
  const msg='*Recibo de Pagamento*%0A%0AOl\u00e1 '+cliente.nome+'!%0A%0AConfirmamos o recebimento do pagamento referente ao evento *'+evento.titulo+'*.%0A%0A\ud83d\udcb0 *Valor pago:* '+formatMoney(comprovante.valor)+'%0A\ud83d\udcc5 *Data:* '+formatDate(comprovante.data)+'%0A\ud83d\udcb3 *Forma:* '+(comprovante.forma||'').toUpperCase()+'%0A'+(comprovante.obs?'\ud83d\udcdd *Obs:* '+comprovante.obs+'%0A':'')+'%0A*Resumo do contrato:*%0AValor total: '+formatMoney(evento.valor)+'%0ATotal pago: '+formatMoney(totalPago)+'%0ARestante: '+formatMoney(restante)+'%0A%0AAtenciosamente,%0AViviane - Cerimonialista%0AChave PIX: 79996002730';
  window.open('https://wa.me/?text='+msg,'_blank');
}

async function baixarReciboPDF(eventoId,comprovanteId){
  const evento=db.eventos.find(e=>e.id===eventoId);if(!evento)return;
  const cliente=getCliente(evento.clienteId);
  const comprovante=(evento.comprovantes||[]).find(c=>c.id===comprovanteId);if(!comprovante)return;
  const totalPago=(evento.comprovantes||[]).reduce((s,c)=>s+(Number(c.valor)||0),0);
  const restante=Math.max(0,(evento.valor||0)-totalPago);
  const area=document.getElementById('pdf-area');
  area.innerHTML='<div style="text-align:center;margin-bottom:24px;border-bottom:2px solid #c026d3;padding-bottom:16px;"><h1 style="margin:0;font-size:22px;color:#c026d3;">Recibo de Pagamento</h1><p style="margin:6px 0 0;font-size:14px;color:#64748b;">Cerimonialista Viviane</p></div><div style="margin-bottom:20px;font-size:13px;line-height:1.7;"><p><strong>Cliente:</strong> '+cliente.nome+'</p>'+(cliente.email?'<p><strong>E-mail:</strong> '+cliente.email+'</p>':'')+(cliente.telefone?'<p><strong>Telefone:</strong> '+cliente.telefone+'</p>':'')+'<p><strong>Evento:</strong> '+evento.titulo+'</p><p><strong>Data do evento:</strong> '+formatDate(evento.data)+(evento.horario?' \u00e0s '+evento.horario:'')+'</p></div><div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:16px;margin-bottom:20px;"><h3 style="margin:0 0 12px;font-size:15px;color:#166534;">Dados do pagamento</h3><p style="margin:4px 0;font-size:13px;"><strong>Valor pago:</strong> '+formatMoney(comprovante.valor)+'</p><p style="margin:4px 0;font-size:13px;"><strong>Data do pagamento:</strong> '+formatDate(comprovante.data)+'</p><p style="margin:4px 0;font-size:13px;"><strong>Forma de pagamento:</strong> '+(comprovante.forma||'').toUpperCase()+'</p>'+(comprovante.obs?'<p style="margin:4px 0;font-size:13px;"><strong>Observa\u00e7\u00e3o:</strong> '+comprovante.obs+'</p>':'')+(comprovante.arquivoNome?'<p style="margin:4px 0;font-size:13px;"><strong>Arquivo anexado:</strong> '+comprovante.arquivoNome+'</p>':'')+'</div><div style="background:#f8fafc;border-radius:10px;padding:16px;margin-bottom:20px;font-size:13px;"><p style="margin:4px 0;"><strong>Valor total do contrato:</strong> '+formatMoney(evento.valor)+'</p><p style="margin:4px 0;"><strong>Total j\u00e1 pago:</strong> '+formatMoney(totalPago)+'</p><p style="margin:4px 0;"><strong>Valor restante:</strong> '+formatMoney(restante)+'</p><p style="margin:8px 0 0;"><strong>Status:</strong> '+(evento.statusPagamento||'pendente').toUpperCase()+'</p></div><div style="margin-top:30px;text-align:center;font-size:11px;color:#94a3b8;border-top:1px solid #e2e8f0;padding-top:16px;">Documento gerado em '+new Date().toLocaleString('pt-BR')+'<br>Sistema Cerimonialista \u00b7 Viviane \u00b7 Chave PIX: 79996002730</div>';
  try{
    const{jsPDF}=window.jspdf;
    const canvas=await html2canvas(area,{scale:2,useCORS:true,logging:false});
    const img=canvas.toDataURL('image/png');
    const pdf=new jsPDF('p','mm','a4');
    const w=pdf.internal.pageSize.getWidth(),h=(canvas.height*w)/canvas.width;
    pdf.addImage(img,'PNG',0,0,w,h);
    pdf.save('Recibo_'+cliente.nome.replace(/[^a-zA-Z0-9]/g,'_')+'_'+formatDate(comprovante.data).replace(/\//g,'-')+'.pdf');
  }catch(err){console.error(err);alert('Erro ao gerar PDF do recibo.')}
}

document.querySelectorAll('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)m.classList.remove('open')}));
renderAll();
