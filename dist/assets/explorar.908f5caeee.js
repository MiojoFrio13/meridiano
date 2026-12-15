
(()=>{
const win=$('#xp'),bodyX=$('#xBody'),tabX=$('#xTabs'),A=new Map(),K=new Map();
const names={iq:'Iraque',sy:'Síria',us:'Estados Unidos',ir:'Irã',il:'Israel',sa:'Arábia Saudita',cn:'China',ye:'Governo do Iêmen',un:'Nações Unidas',eu:'União Europeia',lk:'Sri Lanka',gb:'Reino Unido',tr:'Turquia',ca:'Canadá',th:'Tailândia',ph:'Filipinas',pk:'Paquistão',cl:'Chile',br:'Brasil',ru:'Rússia'};
const union={'siria-1':'fds','nordeste-sirio-1':'fds','siria-2':'curdos-siria','nordeste-sirio-2':'curdos-siria','siria-3':'ei','sinjar-1':'ei','kirkuk-1':'kurd','sinjar-3':'kurd','iemen-0':'houthis','bab-el-mandeb-0':'houthis','somalia-3':'ua-org','nilo-3':'ua-org','essequibo-2':'cij','bolivia-2':'cij','jerusalem-2':'csnu','bab-el-mandeb-2':'csnu'};
const titles={ei:'Estado Islâmico',kurd:'Curdistão iraquiano',fds:'FDS',csnu:'Conselho de Segurança',cij:'CIJ','ua-org':'União Africana',un:'ONU','iraque-2':'Kataib Hezbollah','iraque-1':'FMP','afeganistao-0':'Talibã afegão'};
const regionsX={me:'Oriente Médio',eu:'Europa',as:'Ásia',am:'Américas',af:'África',oc:'Oceania',pl:'Polos e Oceanos'};
const types={fight:['Conflito','#c23d39'],tension:['Disputa','#ac6103'],talk:['Política','#7745ba'],aid:['Vínculo','#057562'],civil:['Sociedade','#2864c7'],sea:['Recursos','#087693']};
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const B=(k,id,t,cls='',attr='')=>'<button class="'+cls+'" data-x="'+k+'" data-v="'+esc(id)+'" '+attr+'>'+t+'</button>';
const picture=a=>ball(a.c,a.i),count=(n,s,p)=>n+' '+(n===1?s:p);
function index(){
 if(A.size)return;
 for(const c of all)K.set(c.id,c.atores.map(([f,n,r,d],i)=>{
 const local=c.id+'-'+i,id=union[local]||(['civil','inst','grupo','ps'].includes(f)||f==='un'&&['libia','colombia','taiwan','xinjiang'].includes(c.id)?local:f);
 if(!A.has(id))A.set(id,{id,c,i,name:names[id]||n,nick:titles[id]||cast[c.id][i],items:[],edges:new Map()});
 A.get(id).items.push({c,i,n,r,d});return id
 }));
 for(const c of all)strips[c.id].forEach((t,j)=>{
 const [u,v]=t.slice(0,2).map(i=>A.get(K.get(c.id)[i]));
 for(const [a,b] of [[u,v],[v,u]]){
 if(!a.edges.has(b.id))a.edges.set(b.id,[]);a.edges.get(b.id).push({c,t,j,u,v})
 }});
 for(const a of A.values())a.words=norm([a.name,a.nick,...a.items.flatMap(o=>[o.n,o.r,o.c.nome,cast[o.c.id][o.i]])].join(' '));
}
let tab=0,center='ir',peer='libano-0',pg=0,num=0,stack=[],hist,era=0,quiz;
const links=()=>[...A.get(center).edges];
const preview=(c,j)=>B('scene',c.id+':'+j,stage(c,j,false)+'<span class="xPlay">Ver cena ›</span>','xPreview x'+zoneOf(c)+(c.series?'2':''),'aria-label="Abrir cena · '+esc(strips[c.id][j][5])+'"');
function directory(){
 const q=norm($('#xQ').value),score=a=>q?(norm(a.name)===q?6:norm(a.nick)===q?5:norm(a.name).startsWith(q)?4:0):a.id===center?5:a.items.some(o=>o.c===chosen)?4:0;
 const found=[...A.values()].filter(a=>q.split(/ +/).every(k=>a.words.includes(k))).sort((a,b)=>score(b)-score(a)||b.edges.size-a.edges.size||a.name.localeCompare(b.name,'pt'));
 $('#xCount').textContent=count(found.length,'ator','atores');
 $('#xList').innerHTML=found.map(a=>B('actor',a.id,picture(a).replace('<img ','<img loading="lazy" decoding="async" ')+'<span>'+esc(a.name)+'<small>'+esc(a.items.length>1?count(a.items.length,'tema','temas'):a.c.nome)+'</small></span>','xItem','aria-pressed="'+(a.id===center)+'"')).join('')||'<p>Sem resultado. Tente outro nome.</p>';$('#xList').scrollTop=0
}
function network(){
 bodyX.innerHTML='<div class="xNet"><div class="xSide"><div class="xSearch">'+icon('buscar')+'<input id="xQ" placeholder="Buscar ator ou lugar" type="search" aria-label="Buscar ator ou lugar"></div><small id="xCount"></small><div id="xList"></div></div><div class="xCenter"><div id="xGraph"></div><div id="xFoot"></div></div><div id="xReader"></div></div>';
 directory();graph();const q=$('#xQ');q.onfocus=()=>$('.xSide').classList.add('finding');q.oninput=()=>{q.onfocus();directory()};q.onkeydown=e=>{if(e.key==='Enter')$('#xList button')?.click();if(e.key==='ArrowDown')$('#xList button')?.focus()}
}
function graph(){
 const a=A.get(center),set=links().slice(pg*6,pg*6+6),pages=Math.ceil(a.edges.size/6);
 const xy={1:[[50,15]],2:[[19,26],[81,74]],3:[[50,14],[19,73],[81,73]],4:[[21,22],[79,22],[79,78],[21,78]],5:[[50,13],[84,36],[72,80],[28,80],[16,36]],6:[[28,14],[72,14],[85,50],[72,86],[28,86],[15,50]]};
 let lines='',dots='',legend=new Set();
 set.forEach(([id,events],i)=>{
 const b=A.get(id),[x,y]=xy[set.length][i],on=id===peer,k=events[on?num:0].t[2],color=types[k][1];legend.add(k);
 lines+='<line x1="50" y1="50" x2="'+x+'" y2="'+y+'" stroke="'+color+'" stroke-width="'+(on?3.5:2)+'" stroke-dasharray="'+(on?'none':'5 4')+'" vector-effect="non-scaling-stroke"/>';
 dots+=B('peer',id,picture(b)+'<span>'+esc(b.nick)+'</span>','xNode','aria-label="'+esc(b.name)+'" aria-pressed="'+on+'" style="left:'+x+'%;top:'+y+'%;--edge:'+color+'"')
 });
 $('#xGraph').innerHTML='<div class="xTitle">'+B('back','',arr(-1),'xRound','aria-label="Ator anterior" '+(!stack.length?'disabled':''))+'<div><h2>'+esc(a.name)+'</h2><small>'+count(a.edges.size,'conexão','conexões')+' · '+count(a.items.length,'tema','temas')+'</small></div>'+B('profile','','Perfil','xBtn')+'</div><div class="xChart"><i></i><i></i><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+lines+'</svg>'+dots+B('profile','',picture(a)+'<span>'+esc(a.nick)+'</span>','xNode xHub')+'</div>';
 $('#xFoot').innerHTML='<div class="xLeg">'+[...legend].map(k=>'<span><i style="background:'+types[k][1]+'"></i>'+types[k][0]+'</span>').join('')+'</div>'+(pages>1?pager('page',pg,pages):'')+'<small>Toque num personagem para ver a ligação. As linhas reúnem cenas de épocas diferentes.</small>';read()
}
const pager=(k,i,n)=>'<div class="xPager">'+B(k,-1,arr(-1),'xRound','aria-label="Anterior"')+(i+1)+' / '+n+B(k,1,arr(1),'xRound','aria-label="Próximo"')+'</div>';
function read(){
 let a=A.get(center),el=$('#xReader');el.scrollTop=0;
 if(!peer){
 el.innerHTML='<div class="xMeta">Perfil</div><h2>'+esc(a.name)+'</h2>'+a.items.map(o=>'<section><small>'+o.c.nome+'</small><h3>'+o.r+'</h3><p>'+o.d+'</p>'+B('topic',o.c.id,'Abrir ficha '+arr(1),'xLink')+'</section>').join('')+(!a.edges.size?'<p>Este perfil aparece na ficha, sem uma cena própria.</p>':'');return
 }
 const b=A.get(peer),ev=a.edges.get(peer),{c,j,t,u,v}=ev[num],m=c.marcos.find(m=>m[1]===t[5]);
 el.innerHTML='<div class="xMeta">'+c.nome+(m?' · '+m[0]:'')+'</div><div class="xDuo">'+esc(u.nick)+' <em style="color:'+types[t[2]][1]+'">'+esc(t[3]==='Apoia'?'apoia':t[3]==='Integra'?'integra':'· '+t[3]+' ·')+'</em> '+esc(v.nick)+'</div>'+preview(c,j)+'<h3>'+t[5]+'</h3><p>'+t[6]+'</p>'+anchor(t[7],ref[t[7]][0],'xLink')+(ev.length>1?pager('event',num,ev.length):'')+'<div class="xRow">'+B('actor',peer,'Explorar '+esc(b.nick)+arr(1),'xBlue')+B('topic',c.id,'Abrir ficha','xBtn')+'</div>'
}
function story(){
 bodyX.innerHTML='<div class="xStory"><div class="xNav"><label class="xMeta" for="xChoose">História do tema</label><select id="xChoose">'+Object.entries(regionsX).map(([z,n])=>'<optgroup label="'+n+'">'+groups[z].map(c=>'<option value="'+c.id+'">'+esc(c.nome)+'</option>').join('')+'</optgroup>').join('')+'<option value="afeganistao">Afeganistão</option></select><div id="xTimes"></div></div><div class="xPane"><div id="xEvent"></div><div class="xSlider">'+B('stepX',-1,arr(-1),'xRound','aria-label="Anterior"')+'<input aria-label="Percorrer cronologia" type="range" id="xSlide" min="0" step="1">'+B('stepX',1,arr(1),'xRound','aria-label="Próximo"')+'</div></div></div>';
 const sel=$('#xChoose');sel.value=hist.id;sel.onchange=()=>{hist=get(sel.value);era=0;time()};
 $('#xSlide').oninput=e=>{era=+e.target.value;time()};time()
}
function time(){
 let c=hist,[date,t,desc,src]=c.marcos[era],j=strips[c.id].findIndex(x=>x[5]===t);
 $('#xTimes').innerHTML=c.marcos.map(([date,t],i)=>B('date',i,'<b>'+esc(date)+'</b><span>'+esc(t)+'</span>','xDate','aria-pressed="'+(i===era)+'"')).join('');
 $('#xSlide').max=c.marcos.length-1;$('#xSlide').value=era;$('#xSlide').setAttribute('aria-valuetext',date+' · '+t);
 $$('.xSlider button').forEach((b,i)=>b.disabled=i?era===c.marcos.length-1:era===0);
 $('#xEvent').innerHTML='<div class="xMeta">'+esc(c.nome)+' · '+(era+1)+' / '+c.marcos.length+'</div><div class="xWhen">'+esc(date)+'</div><h2>'+t+'</h2><p>'+desc+'</p>'+anchor(src,ref[src][0],'xLink')+(j>=0?preview(c,j):'<div class="xRow">'+c.atores.map((a,i)=>B('actor',K.get(c.id)[i],ball(c,i)+esc(cast[c.id][i]),'xBtn')).join('')+'</div>')+'<div class="xRow">'+B('topic',c.id,'Ver no atlas '+arr(1),'xBtn')+'</div>';$('#xEvent').scrollTop=0;
 if(innerWidth<800){const d=$('.xDate[aria-pressed=true]');$('#xTimes').scrollLeft=d.offsetLeft-innerWidth/2}
}

function layerPage(){
 bodyX.innerHTML='<div class="xLayers"><h2>Camadas do mapa</h2><p>Escolha um assunto e uma região para filtrar os pontos do mapa. Os números indicam quantas fichas tratam de cada assunto.</p><div class="xGrid">'+layers.map(([title,info,ids],i)=>'<section style="--accent:'+['#087792','#986219','#315bba','#7148a8','#117360','#b33f35'][i]+'"><h3>'+title+'</h3><p>'+info+'</p><div class="xRow">'+Object.entries(regionsX).map(([z,n])=>{let count=groups[z].filter(c=>ids.includes(c.id)).length;return count?B('layer',i+':'+z,n+' <b>'+count+'</b>','xBtn'):''}).join('')+'</div></section>').join('')+'</div></div>'
}
const quizzes=[
 ['libano',3,'Qual país apoia o Hezbollah libanês e também os houthis no Iêmen?'],
 ['iraque',2,'Qual facção iraquiana tem nome parecido com o de um grupo libanês?'],
 ['iemen',2,'Quem apoiou o governo reconhecido internacionalmente contra os houthis?'],
 ['afeganistao',1,'Qual organização também é conhecida como Talibã paquistanês?'],
 ['jerusalem',1,'Quem reivindica a parte oriental de Jerusalém como capital de um Estado palestino?'],
 ['ucrania',2,'Quem ativou o mecanismo europeu de proteção temporária para os deslocados da Ucrânia?'],
 ['baltico',2,'A qual aliança a Finlândia e a Suécia decidiram aderir?'],
 ['basco',2,'Qual destas organizações é conhecida pela sigla ETA?'],
 ['sudao',3,'Qual vizinho recebeu refugiados que cruzaram a fronteira de Darfur?'],
 ['nilo',0,'Qual país construiu a Grande Barragem do Renascimento no Nilo Azul?'],
 ['congo',1,'Qual grupo é conhecido como M23 e entrou em Goma?'],
 ['somalia',3,'Qual organização continental apoiou o governo federal somali?'],
 ['essequibo',2,'Que instituição examina a controvérsia entre Venezuela e Guiana?'],
 ['malvinas',1,'Qual país administra as ilhas reivindicadas pela Argentina?'],
 ['amazonia',3,'Além dos Yanomami, qual outro povo vive na terra indígena citada na ficha?'],
 ['taiwan',2,'Qual órgão aprovou a Resolução 2758 sobre a representação da China?'],
 ['sri-lanka',1,'Quem defendia um Estado separado no norte e no leste do Sri Lanka?'],
 ['bangsamoro',1,'Qual movimento negociou com Manila o acordo de autonomia de 2014?'],
 ['mekong',0,'Em que país foi construída a usina de Xayaburi?'],
 ['indo',2,'Qual instituição financeira participou das negociações sobre as águas do Indo?'],
 ['bougainville',1,'De qual país a maioria dos eleitores de Bougainville votou para se separar?'],
 ['falepili',1,'Qual país assinou o tratado de Falepili com Tuvalu?'],
 ['noroeste',0,'Qual país considera a Passagem do Noroeste parte de suas águas internas?'],
 ['bab-el-mandeb',0,'Qual grupo do Iêmen está associado aos ataques à navegação mercante?'],
 ['ross',2,'Qual comissão aprovou a área marinha protegida do Mar de Ross?']
];
function shuffle(rows){let a=rows.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function challenge(){
 if(!quiz){const deck=shuffle(quizzes).slice(0,5);quiz={deck,index:0,answers:[]};for(let q of deck)q.order=shuffle(get(q[0]).atores.map((_,i)=>i))}
 let {deck,index,answers}=quiz,hit=answers.filter((a,i)=>a===deck[i][1]).length;
 if(index===5){bodyX.innerHTML='<div class="xQuiz"><div class="xMeta">Resultado</div><h2>'+hit+' de 5 acertos</h2><p>Reveja as fichas da rodada.</p>'+deck.map(([k,i],j)=>B('topic',k,(answers[j]===i?'✓ ':'✗ ')+get(k).nome+' · '+get(k).atores[i][1]+arr(1),'xAnswer')).join('')+B('again','','Nova rodada','xBlue')+'</div>';return}
 let q=deck[index],[k,i,ask]=q,c=get(k),done=answers.length>index;
 bodyX.innerHTML='<div class="xQuiz"><div class="xMeta">'+regionsX[zoneOf(c)]+' · Pergunta '+(index+1)+' de 5</div><div class="xSteps">'+deck.map((r,j)=>'<span style="background:'+(answers.length>j?answers[j]===r[1]?'#108069':'#c24e38':index===j?'#2358c2':'#e2e9f1')+'"></span>').join('')+'</div><h2>'+ask+'</h2>'+q.order.map((j,z)=>B('answer',j,'<small>'+('ABCDE'[z])+'</small>'+ball(c,j)+esc(c.atores[j][1])+(done&&j===i?' ✓':done&&answers[index]===j?' ✗':''),'xAnswer '+(done?j===i?'xWin':answers[index]===j?'xLoss':'':''),done?'disabled':'')).join('')+(done?'<div aria-live="polite" class="xReply"><h3>'+(answers[index]===i?'Acertou!':'Resposta correta · '+c.atores[i][1])+'</h3><p>'+c.atores[i][3]+'</p><div class="xRow">'+B('next','',index===4?'Ver resultado':'Próxima pergunta '+arr(1),'xBlue')+B('topic',k,'Rever ficha','xLink')+'</div></div>':'')+'</div>'
}
function drawX(m){tab=m;tabX.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',m===i));bodyX.scrollTop=0;[network,story,layerPage,challenge][m]()}
function openX(m,id){
 index();endSearch();drop(false);hist=chosen;era=0;
 if(id){center=id;stack=[];pg=num=0;peer=null}
 drawX(m);if(!win.open)win.showModal()
}
tabX.innerHTML=['Rede de atores','História','Camadas','Desafio'].map((s,i)=>B('tab',i,s)).join('');
$('#expOpen').onclick=()=>openX(0);
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-profile],[data-history]');if(!t)return;
 index();if(t.hasAttribute('data-history'))openX(1);else openX(0,K.get(chosen.id)[+t.dataset.profile])
});
win.addEventListener('click',e=>{
 if(e.target===win){let r=win.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)win.close()}
 let b=e.target.closest('[data-x]');
 if(!e.target.closest('.xSide'))$('.xSide')?.classList.remove('finding');
 if(!b)return;let v=b.dataset.v,n=+v;
 switch(b.dataset.x){
 case 'close':win.close();return;
 case 'tab':drawX(n);return;
 case 'peer':peer=v;num=0;graph();break;
 case 'actor':if(center!==v){stack.push([center,peer,pg,num]);if(stack.length>40)stack.shift()}center=v;peer=null;pg=num=0;drawX(0);return;
 case 'profile':peer=null;num=0;graph();break;
 case 'back':if(stack.length){[center,peer,pg,num]=stack.pop();drawX(0)}return;
 case 'page':{const p=Math.ceil(links().length/6);pg=(pg+n+p)%p;num=0;peer=null;graph();return}
 case 'event':{const p=A.get(center).edges.get(peer).length;num=(num+n+p)%p;graph();break}
 case 'stepX':era+=n;time();return;
 case 'date':era=n;time();return;
 case 'scene':case 'topic':{
 const [k,j]=v.split(':');win.close();if(theater.open)theater.close();select(k);
 if(j!==undefined){advance(+j);$('#openBook').click()}else if(small())main.classList.add('read');return}
 case 'layer':{
 let [i,z]=v.split(':'),c=groups[z].find(c=>layers[+i][2].includes(c.id));win.close();if(theater.open)theater.close();
 layer=-1;filter=-1;select(c.id,false);layer=+i;listing=true;main.classList.remove('read');legend();labels();show();resetRegion();draw();return}
 case 'answer':if(quiz.answers.length===quiz.index){quiz.answers.push(n);challenge();$('.xReply').scrollIntoView({block:'nearest'});$('.xReply button').focus({preventScroll:true})}return;
 case 'next':quiz.index++;challenge();bodyX.scrollTop=0;return;
 case 'again':quiz=null;challenge();bodyX.scrollTop=0;return
 }
 if(innerWidth<800)$('#xReader').scrollIntoView({block:'nearest'})
});
})();

