import * as cloud from './lib/cloud';
import {DECLARATION_DEFAULT,declarationIssues} from './lib/declaration';
import {MISSIONS} from './lib/mission';
import './style.css';
import {MODULES,TOTAL_HOURS} from './lib/curriculum';
import {EMPTY_PROGRESS,isModuleUnlocked,isQuizUnlocked,recordAttempt,completedHours,scoreQuiz} from './lib/progress';
import {SCENARIOS,validateDocs} from './lib/lab';
import {DEFAULT_ITEMS,DEFAULT_PARAMS,calculate,brl} from './lib/calc';
import {askProfessor} from './lib/professor';
import {SOURCES} from './lib/sources';
import {DEFAULT_STEPS,autonomyScore} from './lib/autonomy';
const key='king-comex-academy-v1';
const defaults={progress:EMPTY_PROGRESS,labs:SCENARIOS,logs:[],items:DEFAULT_ITEMS,params:DEFAULT_PARAMS,comparisons:[],declaration:DECLARATION_DEFAULT,scenarioMode:'Regime comum — hipótese',steps:DEFAULT_STEPS,chat:[]};
let st;
try{st={...structuredClone(defaults),...JSON.parse(localStorage.getItem(key)||'{}')}}catch{st=structuredClone(defaults)}
let missionIndex=Number.isInteger(st.missionIndex)&&st.missionIndex>=0&&st.missionIndex<MISSIONS.length?st.missionIndex:0, missionFeedback=typeof st.missionFeedback==='string'?st.missionFeedback:'';
let page='inicio',mi=0,li=0,caseId='relogios',answers=[],showResult=false;
const root=document.getElementById('app');
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=x=>Number(x||0).toLocaleString('pt-BR',{maximumFractionDigits:2});
const save=()=>{st.missionIndex=missionIndex;st.missionFeedback=missionFeedback;try{localStorage.setItem(key,JSON.stringify(st))}catch{alert('Não foi possível salvar localmente. Exporte um backup.')}};
const links=[['inicio','▦','Dashboard'],['jornada','◈','Jornada 60h'],['laboratorio','▣','Documentos'],['tributos','∑','Tributos'],['professor','✦','Professor'],['autonomia','♧','Autonomia'],['fontes','§','Legislação'],['dados','☷','Meus dados'],['missao','◇','Despacho'],['declaracao','▤','Declaração']];
function go(p){const changed=page!==p;page=p;showResult=false;render();if(changed)root.querySelector('main')?.classList.add('king-enter');scrollTo(0,0)}
function title(k,t,d){return '<div class="eyebrow">'+esc(k)+'</div><h1>'+esc(t)+'</h1><p class="subtitle">'+esc(d)+'</p>'}
function card(t,b){return '<section class="card"><h2>'+esc(t)+'</h2>'+b+'</section>'}
function button(t,action,value='',cls='btn'){return '<button class="'+cls+'" data-action="'+action+'" data-value="'+esc(value)+'">'+t+'</button>'}
function field(label,path,value){return '<label class="field">'+esc(label)+'<input data-field="'+esc(path)+'" type="'+(typeof value==='number'?'number':'text')+'" '+(typeof value==='number'?'step="any" min="0"':'')+' value="'+esc(value)+'"></label>'}
function grid(fields){return '<div class="grid">'+fields.join('')+'</div>'}
function getCase(){return st.labs.find(x=>x.id===caseId)}
function render(){
let content='';
const approved=MODULES.filter(m=>st.progress.quiz[m.id]?.passed).length;
if(page==='inicio'){
const h=completedHours(MODULES,st.progress);
content=title('CENTRO DE COMANDO','Bem-vindo à KING Comex Academy','Da trading chinesa à porta da importadora brasileira.')
+'<div class="cards">'+[['Horas concluídas',h+'/'+TOTAL_HOURS],['Módulos dominados',approved+'/'+MODULES.length],['Meta de aprovação','90%'],['Decisões simuladas',st.logs.length]].map(x=>card(x[0],'<div class="metric"><strong>'+x[1]+'</strong></div>')).join('')+'</div>'
+card('Sua próxima missão','<div class="hero"><small>JORNADA CHINA → BRASIL</small><h3>Planeje, documente, calcule e desembarace — ficticiamente</h3><p>Treinamento progressivo com correções e avaliações.</p><div class="bar"><i style="width:'+(approved/MODULES.length*100)+'%"></i></div>'+button('Continuar formação','go','jornada')+'</div>')
+card('Laboratórios',button('Conferir Commercial Invoice e Packing List','go','laboratorio')+' '+button('Simular custo nacionalizado','go','tributos')+' '+button('Perguntar ao professor','go','professor'));
}
if(page==='jornada'){
content=title('FORMAÇÃO PROFISSIONAL','Jornada de 60 horas','15 módulos. O próximo somente é liberado após aprovação no anterior.')
+MODULES.map((m,i)=>{const unlocked=isModuleUnlocked(i,MODULES,st.progress);return '<button class="module" data-action="module" data-value="'+i+'" '+(!unlocked?'disabled':'')+'><span class="num">'+String(i+1).padStart(2,'0')+'</span><div><strong>'+esc(m.title)+'</strong><small>'+m.hours+'h · '+esc(m.summary)+'</small></div><span class="end">'+(st.progress.quiz[m.id]?.passed?'✓ Dominado':unlocked?'Estudar →':'🔒')+'</span></button>'}).join('');
}
if(page==='modulo'){
const m=MODULES[mi],lesson=m.lessons[li];
content=title('MÓDULO '+(mi+1),m.title,m.summary)
+card('Aulas',m.lessons.map((l,i)=>button((st.progress.lessonsDone[l.id]?'✓ ':'○ ')+esc(l.title),'lesson',i,'secondary')).join(' '))
+card(lesson.title,'<div class="lesson">'+lesson.body.map(p=>'<p>'+esc(p)+'</p>').join('')+'</div>'+button(st.progress.lessonsDone[lesson.id]?'✓ Aula concluída':'Concluir esta aula','done')+' '+button('Avaliação','quiz','', 'secondary')+(isQuizUnlocked(m,st.progress)?'':'<p class="tiny">Conclua todas as aulas antes da avaliação.</p>'));
}
if(page==='quiz'){
const m=MODULES[mi],result=scoreQuiz(answers,m.quiz);
content=title('AVALIAÇÃO',m.title,'Meta: 90% de acertos. Erros geram revisão personalizada.');
if(showResult){content+=card('Resultado: '+Math.round(result.ratio*100)+'%',(result.passed?'<p class="ok">Aprovado. Próximo módulo liberado!</p>':'<p class="warn">Revise as respostas incorretas e tente novamente.</p>')+m.quiz.map((q,i)=>'<div class="'+(answers[i]===q.correct?'ok':'warn')+'"><b>'+esc(q.q)+'</b><p>Resposta correta: '+esc(q.options[q.correct])+'</p><p>'+esc(q.explain)+'</p></div>').join('')+button('Tentar novamente','retry')+' '+button('Ver jornada','go','jornada','secondary'))}
else content+=card('Questões',m.quiz.map((q,i)=>'<fieldset><legend>'+(i+1)+'. '+esc(q.q)+'</legend>'+q.options.map((o,j)=>'<label class="opt"><input type="radio" name="q'+i+'" data-answer="'+i+'" value="'+j+'" '+(answers[i]===j?'checked':'')+'> '+esc(o)+'</label>').join('')+'</fieldset>').join('')+button('Corrigir avaliação','submit'));
}
if(page==='laboratorio'){
const c=getCase(),issues=validateDocs(c);
content=title('SIMULADOR DOCUMENTAL','Commercial Invoice e Packing List','Casos com divergências intencionais. Nada é transmitido a sistemas oficiais.')
+card('Selecionar estudo de caso','<select id="casepick">'+SCENARIOS.map(x=>'<option value="'+x.id+'" '+(caseId===x.id?'selected':'')+'>'+esc(x.title)+'</option>').join('')+'</select>')
+card('Commercial Invoice',grid([field('Número da invoice','invoice.number',c.invoice.number),field('Moeda','invoice.currency',c.invoice.currency),field('Incoterm','invoice.incoterm',c.invoice.incoterm),field('Total declarado','invoice.declaredTotal',c.invoice.declaredTotal)])+c.invoice.lines.map((l,i)=>'<h3>'+esc(l.description)+'</h3>'+grid([field('Quantidade','invoice.lines.'+i+'.qty',l.qty),field('Preço unitário','invoice.lines.'+i+'.unitPrice',l.unitPrice),field('Peso líquido kg','invoice.lines.'+i+'.netKg',l.netKg)])).join(''))
+card('Packing List',grid([field('Referência da invoice','packing.invoiceRef',c.packing.invoiceRef),field('Moeda (opcional)','packing.currency',c.packing.currency),field('Peso declarado kg','packing.declaredNetKg',c.packing.declaredNetKg),field('Volumes','packing.packages',c.packing.packages)])+c.packing.lines.map((l,i)=>'<h3>'+esc(l.description)+'</h3>'+grid([field('Quantidade','packing.lines.'+i+'.qty',l.qty),field('Peso líquido kg','packing.lines.'+i+'.netKg',l.netKg),field('Peso bruto kg','packing.lines.'+i+'.grossKg',l.grossKg)])).join(''))
+card('Validação cruzada','<p>'+(issues.length?issues.length+' divergências identificadas':'Nenhuma divergência nas verificações implementadas')+'</p>'+issues.map(x=>'<div class="warn"><strong>'+esc(x.message)+'</strong><p>'+esc(x.consequence)+'</p><small>Consequência simulada, não penalidade legal confirmada.</small></div>').join('')+button('Registrar correção','lablog','corrigir')+' '+button('Prosseguir com erro','lablog','prosseguir','secondary')+' '+button('Restaurar documentos','restore','', 'secondary'))
+card('Histórico',st.logs.filter(x=>x.id===caseId).map(x=>'<p>'+esc(x.date)+' — '+esc(x.event)+'</p>').join('')||'<p>Nenhuma decisão registrada.</p>');
}
if(page==='tributos'){
let r;try{r=calculate(st.items,st.params)}catch{st.items=structuredClone(DEFAULT_ITEMS);st.params=structuredClone(DEFAULT_PARAMS);r=calculate(st.items,st.params);save();alert('Parâmetros inválidos restaurados para o cenário didático padrão.')}
content=title('LABORATÓRIO TRIBUTÁRIO','Custo nacionalizado','Alíquotas, despesas e câmbio hipotéticos. Não utilizar para recolhimento real.')
+card('Modalidade de estudo','<label class="field">Modelo<select id="scenarioMode">'+['Regime comum — hipótese','Remessa expressa — hipótese','DSI — hipótese'].map(m=>'<option '+(st.scenarioMode===m?'selected':'')+'>'+esc(m)+'</option>').join('')+'</select></label><p class="notice">A modalidade é uma etiqueta de comparação. O motor permanece genérico; ajuste os parâmetros manualmente. Não representa o regime tributário legal de cada modalidade.</p>')+card('Parâmetros',grid([['Câmbio BRL/moeda','fxRate'],['Frete','freight'],['Seguro','insurance'],['ICMS %','icms'],['Despesas aduaneiras R$','customsExpensesBRL'],['Outras despesas R$','otherExpensesBRL']].map(([label,k])=>field(label,'params.'+k,st.params[k]))))
+card('Produtos',st.items.map((it,i)=>'<h3>'+esc(it.name)+'</h3>'+grid([['Quantidade','qty'],['Preço FOB unitário','unitPriceFob'],['Peso kg','weightKg'],['II %','ii'],['IPI %','ipi'],['PIS %','pis'],['COFINS %','cofins'],['Preço venda R$','salePriceUnitBRL']].map(([l,k])=>field(l,'items.'+i+'.'+k,it[k])))).join(''))
+'<div class="cards">'+[['Valor aduaneiro',r.totals.customsValue],['Tributos',r.totals.totalTaxes],['Custo total',r.totals.totalCost],['Custo por kg',r.totals.avgCostPerKg]].map(x=>card(x[0],'<div class="metric"><strong>'+brl(x[1])+'</strong></div>')).join('')+'</div>'
+card('Custo por produto','<div class="tablewrap"><table><tr><th>Produto</th><th>Unitário</th><th>Por kg</th><th>Margem preliminar</th></tr>'+r.items.map(x=>'<tr><td>'+esc(x.name)+'</td><td>'+brl(x.unitCost)+'</td><td>'+brl(x.costPerKg)+'</td><td>'+fmt((x.margin||0)*100)+'%</td></tr>').join('')+'</table></div>'+button('Salvar cenário','scenario'))
+card('Cenários salvos',st.comparisons.map((x,i)=>'<p>'+esc(x.name)+' · '+esc(x.mode||'Sem modalidade')+': '+brl(x.cost)+' '+(x.params&&x.items?button('Restaurar','loadScenario',i,'secondary'):'')+' '+button('Excluir','deleteScenario',i,'secondary')+'</p>').join('')||'<p>Salve cenários com diferentes parâmetros para compará-los.</p>');
}
if(page==='professor'){
content=title('TUTOR CONTEXTUAL','Professor KING','Respostas pré-definidas por palavra-chave. IA generativa e voz ainda não estão integradas.')
+card('Conversa','<div>'+st.chat.map(x=>'<div class="chatbubble '+(x.who==='Você'?'user':'')+'"><b>'+esc(x.who)+'</b><p>'+esc(x.text)+'</p></div>').join('')+'</div><form id="chat"><input class="chatinput" name="question" required placeholder="Pergunte sobre NCM, RADAR, invoice, ICMS..."><button class="btn">Enviar</button></form>');
}
if(page==='autonomia'){
content=title('PLANEJAMENTO','Autonomia operacional','As permissões profissionais devem ser verificadas na legislação.')
+card('Autonomia planejada','<div class="metric"><strong>'+fmt(autonomyScore(st.steps)*100)+'%</strong></div>')
+card('Atividades',st.steps.map((x,i)=>'<h3>'+esc(x.title)+'</h3><div class="inline"><label class="field">Modo<select data-step="'+i+'">'+[['sozinho','Faço sozinho'],['apoio','Com apoio'],['terceirizado','Terceirizado']].map(y=>'<option value="'+y[0]+'" '+(x.mode===y[0]?'selected':'')+'>'+y[1]+'</option>').join('')+'</select></label><label class="field">Custo estimado R$<input type="number" min="0" data-cost="'+i+'" value="'+x.cost+'"></label></div><p class="tiny">Habilitação e representação: a validar.</p>').join('')+'<h3>Total estimado: '+brl(st.steps.reduce((a,b)=>a+b.cost,0))+'</h3>');
}
if(page==='fontes'){
content=title('FONTES PRIMÁRIAS','Biblioteca jurídica','Fontes para consulta. Vigência e conteúdo ainda não foram verificados.')
+SOURCES.map(x=>card(x.org,'<p>'+esc(x.title)+'</p><p class="notice">Status: não verificado em 28/11/2026</p><a href="'+esc(x.url)+'" target="_blank" rel="noopener noreferrer">Abrir fonte oficial ↗</a>')).join('');
}
if(page==='declaracao'){
const d=st.declaration, issues=declarationIssues(d);
content=title('AMBIENTE DIDÁTICO','Declaração de importação','Formulário fictício, sem conexão oficial ou validação jurídica.')+card('Identificação e mercadoria',grid([['Empresa fictícia','importer'],['Representação (digite verificada)','representation'],['Procedimento DI / DUIMP / DSI','procedure'],['Invoice','invoice'],['Moeda','currency'],['NCM','ncm'],['Descrição técnica','description'],['Quantidade','quantity'],['Valor aduaneiro BRL','customsValue'],['Tratamento: dispensa verificada / controle identificado','administrativeReview'],['Fonte e justificativa','evidence']].map(([l,k])=>field(l,'declaration.'+k,d[k]))))+card('Conferência prévia',issues.map(x=>'<p class="warn">'+esc(x)+'</p>').join('')||'<p class="ok">Campos básicos completos. Não significa autorização legal.</p>')+card('Registro simulado',button('Registrar declaração fictícia','registerDeclaration')+' '+button('Reiniciar','resetDeclaration','','secondary'));
}
if(page==='missao'){
const m=MISSIONS[missionIndex];
content=title('SIMULAÇÃO INTEGRADA','Despacho fictício','Treine decisões. Não reproduz telas oficiais nem transmite declarações.')+card('Etapa '+(missionIndex+1)+' de '+MISSIONS.length+' — '+m.title,'<p>'+esc(m.question)+'</p>'+m.options.map((o,i)=>button(esc(o),'missionAnswer',i,'secondary')).join(' ')+'<p>'+esc(missionFeedback)+'</p>'+button('Próxima etapa','missionNext')+' '+button('Reiniciar','missionReset','', 'secondary'));
}
if(page==='dados'){
content=title('PERSISTÊNCIA LOCAL','Seus dados','Dados locais com sincronização manual opcional na nuvem.')
+card('Conta e sincronização',cloud.connected()?button('Enviar progresso à nuvem','cloudUpload')+' '+button('Restaurar da nuvem','cloudDownload')+' '+button('Sair','cloudLogout','', 'secondary'):'<form id="cloudLogin"><label class="field">E-mail<input name="email" type="email" required autocomplete="email"></label><label class="field">Senha<input name="password" type="password" required minlength="8" autocomplete="current-password"></label><button class="btn" name="mode" value="login">Entrar</button> <button class="secondary" name="mode" value="signup">Criar conta</button></form><p class="tiny">Confirme seu e-mail se solicitado. A sessão fica somente em memória.</p>')+card('Backup e privacidade',button('Exportar backup JSON','export')+' <label class="secondary">Importar <input id="import" type="file" accept="application/json"></label> '+button('Apagar progresso','clear','','secondary')+'<p class="notice">Não insira dados comerciais reais ou sensíveis. A sincronização é opcional e manual.</p>');
}
root.innerHTML='<div class="layout"><aside class="side"><div class="brand">♛ KING COMEX<small>ACADEMY</small></div>'+links.map(x=>'<button class="'+(page===x[0]?'active':'')+'" data-action="go" data-value="'+x[0]+'">'+x[1]+'　'+x[2]+'</button>').join('')+'<div class="sidefoot">Simulador educacional<br>Nenhuma declaração real</div></aside><div class="work"><header><b>♛ KING COMEX ACADEMY</b><span>● SEM TRANSMISSÃO OFICIAL</span></header><main>'+content+'</main><div class="foot">KING Comex Academy · Alíquotas hipotéticas · Sem validação oficial</div></div></div><div class="mobile">'+links.map(x=>'<button data-action="go" data-value="'+x[0]+'"><span>'+x[1]+'</span>'+x[2]+'</button>').join('')+'</div>';
wire();
}
function setpath(obj,path,value){const parts=path.split('.');let cur=obj;for(const part of parts.slice(0,-1))cur=cur[part];cur[parts.at(-1)]=value}
function wire(){
root.querySelectorAll('[data-action]').forEach(b=>b.addEventListener('click',()=>{
const a=b.dataset.action,v=b.dataset.value;
if(a==='go')return go(v);
if(a==='registerDeclaration'){const issues=declarationIssues(st.declaration);st.logs.push({id:'declaracao',date:new Date().toISOString(),event:issues.length?'Exigência fictícia: '+issues.join('; '):'Registro fictício aceito na validação básica'});save();alert(issues.length?'Exigência simulada: '+issues.join('; '):'Registro fictício concluído. Nenhum envio oficial.');return render()}
if(a==='resetDeclaration'){st.declaration=structuredClone(DECLARATION_DEFAULT);save();return render()}
if(a==='missionAnswer'){const m=MISSIONS[missionIndex];const ok=Number(v)===m.correct;missionFeedback=(ok?'Correto. ':'Incorreto. '+m.effect+' ')+m.why;st.logs.push({id:'missao',date:new Date().toISOString(),event:m.title+': '+(ok?'correto':'incorreto')});save();return render()}
if(a==='missionNext'){if(!missionFeedback)return alert('Responda primeiro.');if(missionIndex===MISSIONS.length-1)return alert('Jornada concluída. Revise suas decisões.');missionIndex++;missionFeedback='';save();return render()}
if(a==='missionReset'){missionIndex=0;missionFeedback='';save();return render()}
if(a==='module'){if(!isModuleUnlocked(+v,MODULES,st.progress))return;mi=+v;li=0;return go('modulo')}
if(a==='lesson'){li=+v;return render()}
if(a==='done'){st.progress.lessonsDone[MODULES[mi].lessons[li].id]=true;save();return render()}
if(a==='quiz'){if(!isQuizUnlocked(MODULES[mi],st.progress))return alert('Conclua todas as aulas.');answers=[];return go('quiz')}
if(a==='submit'){if(answers.filter(Number.isInteger).length!==MODULES[mi].quiz.length)return alert('Responda todas as questões.');st.progress=recordAttempt(st.progress,MODULES[mi],answers);showResult=true;save();return render()}
if(a==='retry'){answers=[];showResult=false;return render()}
if(a==='lablog'){const issues=validateDocs(getCase());st.logs.push({id:caseId,date:new Date().toLocaleString('pt-BR'),event:v+' com '+issues.length+' divergência(s)'});save();return render()}
if(a==='restore'){st.labs[st.labs.findIndex(x=>x.id===caseId)]=structuredClone(SCENARIOS.find(x=>x.id===caseId));save();return render()}
if(a==='scenario'){const name=prompt('Nome do cenário:','Cenário '+(st.comparisons.length+1));if(name){st.comparisons.push({name,cost:calculate(st.items,st.params).totals.totalCost,mode:st.scenarioMode,params:structuredClone(st.params),items:structuredClone(st.items)});save();render()}return}
if(a==='loadScenario'){const s=st.comparisons[+v];try{calculate(s.items,s.params);st.items=structuredClone(s.items);st.params=structuredClone(s.params);st.scenarioMode=s.mode||defaults.scenarioMode;save();render()}catch{alert('Cenário inválido')}return}
if(a==='deleteScenario'){if(confirm('Excluir cenário?')){st.comparisons.splice(+v,1);save();render()}return}
if(a==='cloudUpload'||a==='cloudDownload'||a==='cloudLogout'){(async()=>{try{if(a==='cloudUpload'){if(confirm('Substituir o progresso na nuvem pelos dados deste navegador?')){await cloud.upload(st);alert('Progresso enviado.')}}if(a==='cloudDownload'){const data=await cloud.download();if(!data){alert('Nenhum progresso na nuvem.');return}if(confirm('Substituir progresso local pelo da nuvem?')){st={...structuredClone(defaults),...data};missionIndex=Number.isInteger(st.missionIndex)&&st.missionIndex>=0&&st.missionIndex<MISSIONS.length?st.missionIndex:0;missionFeedback=st.missionFeedback||'';save();render()}}if(a==='cloudLogout'){await cloud.logout();render()}}catch(e){alert(e.message)}})();return}
if(a==='export'){const link=document.createElement('a'),url=URL.createObjectURL(new Blob([JSON.stringify(st,null,2)],{type:'application/json'}));link.href=url;link.download='king-comex-backup.json';link.click();URL.revokeObjectURL(url)}
if(a==='clear'&&confirm('Apagar definitivamente o progresso local?')){st=structuredClone(defaults);missionIndex=0;missionFeedback='';save();go('inicio')}
}));
root.querySelectorAll('[data-answer]').forEach(x=>x.addEventListener('change',()=>{answers[+x.dataset.answer]=+x.value}));
root.querySelectorAll('[data-field]').forEach(x=>x.addEventListener('change',()=>{const path=x.dataset.field,value=x.type==='number'?Number(x.value):x.value;if(x.type==='number'&&(!Number.isFinite(value)||value<0))return alert('Informe um número não negativo.');const obj=page==='laboratorio'?getCase():st;const candidate=structuredClone(obj);setpath(candidate,path,value);if(page==='tributos'){try{calculate(candidate.items,candidate.params)}catch(e){alert(e.message);render();return}}setpath(obj,path,value);save();render()}));
root.querySelector('#scenarioMode')?.addEventListener('change',e=>{st.scenarioMode=e.target.value;save()});
root.querySelector('#casepick')?.addEventListener('change',e=>{caseId=e.target.value;render()});
root.querySelector('#cloudLogin')?.addEventListener('submit',async e=>{e.preventDefault();const form=e.target, data=new FormData(form), mode=e.submitter?.value;const buttons=form.querySelectorAll('button');buttons.forEach(b=>b.disabled=true);try{if(mode==='signup'){await cloud.signup(String(data.get('email')),String(data.get('password')));alert('Cadastro solicitado. Verifique seu e-mail.')}else{await cloud.login(String(data.get('email')),String(data.get('password')));render()}}catch(err){alert(err.message)}finally{buttons.forEach(b=>b.disabled=false)}});
root.querySelector('#chat')?.addEventListener('submit',e=>{e.preventDefault();const q=new FormData(e.target).get('question').toString();st.chat.push({who:'Você',text:q},{who:'Professor (respostas fixas)',text:askProfessor(q).text});save();render()});
root.querySelectorAll('[data-step]').forEach(x=>x.addEventListener('change',()=>{st.steps[+x.dataset.step].mode=x.value;save();render()}));
root.querySelectorAll('[data-cost]').forEach(x=>x.addEventListener('change',()=>{st.steps[+x.dataset.cost].cost=Math.max(0,+x.value||0);save();render()}));
root.querySelector('#import')?.addEventListener('change',async e=>{try{const data=JSON.parse(await e.target.files[0].text());if(!data.progress||!data.labs||!data.items)throw Error();if(confirm('Substituir dados atuais?')){st={...structuredClone(defaults),...data};save();render()}}catch{alert('Backup inválido')}});
}
render();
