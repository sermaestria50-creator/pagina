/* Ser maestrIA · interacción de la página (usa D de datos.js) */
{
const {W,V,ENC,T}=D;
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const pd=d=>{const[y,m,dd]=d.split('-').map(Number);return{y,m:m-1,d:dd}};
const fd=d=>{const p=pd(d);return p.d+' de '+MES[p.m]+' de '+p.y};
const CO=['#681A69','#5866B0','#b8546d','#3f6f96','#7553ad','#c06a4f','#4d5a9e'];
const NIV={t0:['Todos los niveles'],e1:['Primario'],e2:['Primario'],e3:['Primario'],t1:['Secundario'],t2:['Especial'],t3:['Secundario'],t4:['Secundario'],t4b:['Secundario'],t5:['Inicial'],e4:['Primario','Inicial'],t6:['Inicial'],t7:['Secundario'],e5:['Secundario']};
const SH={t0:'Taller IA',e1:'Remedios · Primario',e2:'Sargento Cabral · Primario',e3:'Remedios · 6.º grado',t1:'IECA · Docentes',t2:'Escuela Especial',t3:'IPET 372 · Estudiantes',t4:'IECA · 6.º B',t4b:'IECA · 6.º A',t5:'Jardín Sargento Cabral',e4:'Cabrini',t6:'Jardín Remedios',t7:'IPET 372 · Docentes',e5:'IECA · 6.º Naturales'};
const PO={'Jornada abierta':0,Docentes:1,Estudiantes:2};W.forEach(w=>{w.pub=w.id==='t0'?'Jornada abierta':/estudiantes/i.test(w.part)?'Estudiantes':'Docentes'});W.sort((a,b)=>PO[a.pub]-PO[b.pub]||a.n.localeCompare(b.n,'es'));
W.forEach((w,i)=>{w.i=i;w.col=CO[i%CO.length];const p=w.n.split(' · ');w.h=p[0];w.s=p.slice(1).join(' · ');w.niv=NIV[w.id]||[];w.pub=w.id==='t0'?'Jornada abierta':/estudiantes/i.test(w.part)?'Estudiantes':'Docentes';w.v=V.filter(v=>v.d===w.d);w.ht=w.ht||[]});
const ph=w=>(w.fot&&w.fot[0])||null;
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');

/* Carrusel */
const rail=$('#rail');
rail.innerHTML=W.map(w=>{const f=ph(w);return `<button class="tc" style="--c:${w.col}" data-w="${w.i}" aria-label="Abrir taller: ${esc(w.n)}">${f?`<img src="${f.s}" alt="" loading="${w.i<5?'eager':'lazy'}">`:''}<span class="bdg">${esc(w.pub)}</span><span class="tx"><h3>${esc(w.h)}</h3><span class="sb">${esc(w.s||w.part)}</span><span class="go">Ver taller →</span></span></button>`}).join('');
const step=dir=>rail.scrollBy({left:dir*(rail.querySelector('.tc').offsetWidth+18)*2,behavior:'smooth'});
$('#rp').onclick=()=>step(-1);$('#rn').onclick=()=>step(1);
rail.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){step(1);e.preventDefault()}if(e.key==='ArrowLeft'){step(-1);e.preventDefault()}});

/* Collage */
const wi=id=>W.find(w=>w.id===id);
$('#col').innerHTML=[[wi('t0'),'Taller IA',''],[wi('t5'),'Jardín Sargento Cabral',' b']].map(([w,c,t],k)=>`<figure class="f${k+1}"><span class="tape${t}"></span><img src="${ph(w).s}" alt=""><figcaption>${c}</figcaption></figure>`).join('');

/* Encuesta */
const EJ=['Tecnología','Educación','Bienestar'];
const EC=['#681A69','#5866B0','#b8546d','#3f6f96','#c06a4f'];
const chart=(g,k)=>{const c=EC[k%EC.length];if(g.k==='d'){const cs=['#681A69','#5866B0','#E9A285'];return `<div class="ch"><h4>${esc(g.h)}</h4><div class="stk" role="img" aria-label="${esc(g.i.map(x=>x[0]+' '+x[1]+'%').join(', '))}">${g.i.map((x,j)=>`<i style="width:${x[1]}%;background:${cs[j%3]}"></i>`).join('')}</div><div class="lg">${g.i.map((x,j)=>`<div style="--c:${cs[j%3]}"><s></s><span>${esc(x[0])}</span><b>${x[1]}%</b></div>`).join('')}</div></div>`}
 return `<div class="ch"><h4>${esc(g.h)}</h4>${g.i.map(x=>`<div class="br" style="--c:${c}"><span>${esc(x[0])}</span><b>${x[1]}%</b><span class="tr"><i style="width:${x[1]}%"></i></span></div>`).join('')}</div>`};
const tabs=$('#tabs');
tabs.innerHTML=EJ.map((t,i)=>`<button role="tab" id="tb${i}" aria-selected="${i===0}" aria-controls="eje">${t}</button>`).join('');
const showEje=i=>{const e=ENC[i];tabs.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-selected',j===i));
 $('#eje').innerHTML=`<p class="nt">${esc(e.nota)}</p><div class="charts" id="charts"></div>${e.lista?`<div class="ch lst"><h4>${esc(e.lista.h)}</h4><ul>${e.lista.i.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}`;cE=i;layC()};
let cE=0,cN=0;
const layC=()=>{const box=$('#charts');if(!box)return;const n=innerWidth>=900?2:1;cN=n;box.style.setProperty('--nc',n);
 const cols=Array.from({length:n},()=>({h:0,s:''}));ENC[cE].g.forEach((g,k)=>{const h=60+g.i.length*(g.k==='d'?26:44)+(g.k==='d'?36:0);const c=cols.reduce((a,b)=>b.h<a.h?b:a);c.h+=h+18;c.s+=chart(g,k)});
 box.innerHTML=cols.map(c=>`<div class="cc">${c.s}</div>`).join('')};
addEventListener('resize',()=>{if((innerWidth>=900?2:1)!==cN)layC()});
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)showEje([...tabs.children].indexOf(b))});
tabs.addEventListener('keydown',e=>{const bs=[...tabs.children],i=bs.indexOf(document.activeElement);if(i<0)return;let n=e.key==='ArrowRight'?i+1:e.key==='ArrowLeft'?i-1:null;if(n===null)return;n=(n+bs.length)%bs.length;bs[n].focus();showEje(n)});
showEje(0);

/* Talleres */
const RF=['Todos','Docentes','Estudiantes','Inicial','Primario','Secundario','Especial'];let rf='Todos';
$('#rf').innerHTML=RF.map(x=>`<button aria-pressed="${x==='Todos'}">${x}</button>`).join('');
const drawTL=()=>{const q=norm($('#rq').value.trim());const af=$('#af');af.hidden=rf==='Todos';af.innerHTML=`${esc(rf)}<span aria-hidden="true">✕</span>`;af.setAttribute('aria-label','Quitar filtro '+rf);
 const L=W.filter(w=>(rf==='Todos'||w.pub===rf||(rf==='Docentes'&&w.id==='t0')||w.niv.includes(rf)||(w.id==='t0'&&['Inicial','Primario','Secundario','Especial'].includes(rf)))&&(!q||norm(w.n+' '+w.desc+' '+(w.obj||[]).join(' ')).includes(q)));
 const GN={'Jornada abierta':'Jornada abierta','Docentes':'Equipos docentes','Estudiantes':'Estudiantes'};const g={};L.forEach(w=>{(g[w.pub]=g[w.pub]||[]).push(w)});
 $('#rc').textContent=L.length===W.length?'':L.length+' de '+W.length+' talleres';
 $('#tl').innerHTML=L.length?Object.keys(g).map(m=>`<div class="mo"><h3>${GN[m]}<small>${g[m].length} ${g[m].length>1?'encuentros':'encuentro'}</small></h3><div class="rows">${g[m].map(w=>{const f=ph(w);return `<button class="row" style="--c:${w.col}" data-w="${w.i}">${f?`<img src="${f.t}" alt="" loading="lazy">`:'<span></span>'}<span><h4>${esc(w.n)}</h4><p>${esc(w.part)}</p></span><span class="tg">${[w.pub,...w.niv].map(x=>`<span>${esc(x)}</span>`).join('')}</span></button>`}).join('')}</div></div>`).join(''):'<p class="empty">No hay encuentros con ese filtro. Probá con otra palabra.</p>'};
$('#rf').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;rf=b.textContent;$('#rf').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));drawTL()});
$('#rq').addEventListener('input',drawTL);drawTL();
const sbx=$('#sbx'),fp=$('#fp');const fpShow=o=>{fp.hidden=!o;$('#rq').setAttribute('aria-expanded',o)};
sbx.addEventListener('focusin',()=>fpShow(true));
sbx.addEventListener('focusout',()=>setTimeout(()=>{if(!sbx.contains(document.activeElement))fpShow(false)},0));
sbx.addEventListener('keydown',e=>{if(e.key==='Escape'){fpShow(false);$('#rq').blur()}});
document.addEventListener('pointerdown',e=>{if(!sbx.contains(e.target))fpShow(false)});
$('#af').onclick=()=>{rf='Todos';$('#rf').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.textContent==='Todos'));drawTL()};

/* Ficha del taller */
const sh=$('#sh'),sp=$('#sp');let cur=-1,pushed=false;
const fileLink=(t,ty,u)=>`<a class="lk" href="${esc(u)}" target="_blank" rel="noopener"><i>${esc(ty)}</i><span>${esc(t)}</span>↗</a>`;
const num=s=>parseInt(String(s),10)||0;
const sheet=i=>{const w=W[i];cur=i;const ht=w.ht;const c=w.col;
 const mats=w.mfs?w.mfs.map(x=>fileLink(x[0],'Carpeta',x[1])).join(''):w.mf?fileLink('Carpeta de materiales','Carpeta',w.mf):[...(w.mat||[]),...(w.res||[])].map(x=>fileLink(x[0],x[1],x[2])).join('');
 const tot=(w.asis||[]).reduce((a,x)=>a+num(x[1]),0);
 const asis=(w.asis||[]).map(x=>`<div class="br" style="--c:${c}"><span>${esc(x[0])}${/\(/.test(x[1])?` <small style="color:var(--mut)">${esc(String(x[1]).replace(/^\d+\s*/,''))}</small>`:''}</span><b>${num(x[1])}</b><span class="tr"><i style="width:${tot?num(x[1])/tot*100:0}%"></i></span></div>`).join('');
 const ev=Object.entries(w.ev||{}).map(([k,v])=>`<div class="br" style="--c:${c}"><span>${esc(k)}</span><b>${v}%</b><span class="tr"><i style="width:${v}%"></i></span></div>`).join('');
 const vs=w.v.flatMap(v=>v.it);
 const boxes=[!ht.includes(1)&&asis?`<div class="box"><h4>Asistencia</h4><div class="tot">${tot}<small>participantes</small></div><div style="margin-top:16px">${asis}</div></div>`:'',
  ev?`<div class="box"><h4>Autoevaluación</h4>${ev}</div>`:'',
  !ht.includes(2)&&w.aut&&w.aut.length?`<div class="box"><h4>Autoevaluaciones</h4>${w.aut.map(x=>fileLink(x[0],x[1],x[2])).join('')}</div>`:'',
  !ht.includes(3)&&w.link?`<div class="box"><h4>Fotos</h4>${fileLink('Todas las fotos en Google Drive','Carpeta',w.link)}</div>`:''].join('');
 sp.innerHTML=`<div class="sbar"><span class="cn">${esc(w.pub)}</span><button class="ib" id="sP" aria-label="Encuentro anterior" ${i===0?'disabled':''}>‹</button><button class="ib" id="sN" aria-label="Encuentro siguiente" ${i===W.length-1?'disabled':''}>›</button><button class="ib" id="sX" aria-label="Cerrar ficha">✕</button></div>
 ${!ht.includes(3)&&w.fot&&w.fot.length?`<div class="ph" aria-label="Fotos del encuentro">${w.fot.map((f,j)=>`<button data-f="${j}" aria-label="Ampliar foto ${j+1}"><img src="${f.s}" alt="${esc(f.a)}" loading="lazy"></button>`).join('')}</div>`:''}
 <div class="sb2" style="--c:${c}"><div class="meta"><span class="k">${esc(w.part)}</span>${[w.pub,...w.niv].map(x=>`<span>${esc(x)}</span>`).join('')}</div>
 <h2 id="shT">${esc(w.n)}</h2>
 <div class="blk"><h3>Sobre el encuentro</h3><p class="desc">${esc(w.desc)}</p></div>
 ${w.obj&&w.obj.length?`<div class="blk"><h3>Objetivos</h3><ul class="ob">${w.obj.map(o=>`<li>${esc(o)}</li>`).join('')}</ul></div>`:''}
 ${boxes?`<div class="blk"><div class="boxes">${boxes}</div></div>`:''}
 ${!ht.includes(0)&&mats?`<div class="blk"><h3>Materiales y recursos</h3><div class="lks">${mats}</div></div>`:''}
 ${vs.length?`<div class="blk"><h3>Voces de este encuentro <small>${vs.length} comentarios · ${esc(w.v[0].c)}</small></h3><div class="sv2" id="sv">${vs.slice(0,6).map(x=>`<p>${esc(x)}</p>`).join('')}</div>${vs.length>6?`<button class="lnk" id="sM">Ver los ${vs.length} comentarios</button>`:''}</div>`:''}
 </div>`;
 if(!sh.open)sh.showModal();sp.scrollTop=0;
 $('#sX').onclick=closeSheet;$('#sP').onclick=()=>go(i-1);$('#sN').onclick=()=>go(i+1);
 const m=$('#sM');if(m)m.onclick=()=>{$('#sv').innerHTML=vs.map(x=>`<p>${esc(x)}</p>`).join('');m.remove()};
 sp.querySelectorAll('.ph button').forEach(b=>b.onclick=()=>lightbox(w.fot.map(f=>({...f,w})),+b.dataset.f));
 $('#sX').focus()};
const go=i=>{if(i<0||i>=W.length)return;history.replaceState(null,'','#taller-'+W[i].id);sheet(i)};
const openW=i=>{location.hash='taller-'+W[i].id;pushed=true};
const closeSheet=()=>{if(pushed){pushed=false;history.back()}else{history.replaceState(null,'','#'+last);sh.close()}};
sh.addEventListener('cancel',e=>{e.preventDefault();closeSheet()});
sh.addEventListener('click',e=>{if(e.target===sh)closeSheet()});
sh.addEventListener('keydown',e=>{if(lb.open||/INPUT|SELECT/.test(e.target.tagName))return;if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(b)openW(+b.dataset.w)});

/* Vistas */
const VW={inicio:'inicio',talleres:'talleres',voces:'talleres',encuesta:'miradas',diagnostico:'miradas',miradas:'miradas',galeria:'miradas',materiales:'materiales','ser-maestria':'inicio',contacto:'inicio',modalidades:'inicio',proyecto:'inicio'};
let view='',last='inicio';
const showView=h=>{const v=VW[h]||'inicio';
 if(v!==view){document.querySelectorAll('.view').forEach(x=>x.hidden=x.dataset.view!==v);view=v;window.scrollTo(0,0)}
 const vw=document.querySelector(`.view[data-view="${v}"]`),subs=[...vw.querySelectorAll('.sub')];if(subs.length){const s=subs.some(x=>x.dataset.sub===h)?h:subs[0].dataset.sub;const was=subs.find(x=>!x.hidden);subs.forEach(x=>x.hidden=x.dataset.sub!==s);vw.querySelectorAll('.seg a').forEach(a=>a.setAttribute('aria-current',a.dataset.sub===s?'page':'false'));if(was&&was.dataset.sub!==s){window.scrollTo(0,0);if(s==='galeria')fill()}}
 const cv=['ser-maestria','contacto','modalidades'].includes(h)?'sm':v;document.querySelectorAll('[data-v]').forEach(a=>a.setAttribute('aria-current',a.dataset.v===cv?'page':'false'));
 const tgt=h==='contacto'?$('#contacto-box'):h==='modalidades'?$('#mods'):h==='ser-maestria'?$('#s-sm'):null;
 if(tgt)requestAnimationFrame(()=>tgt.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
 else if(VW[h])window.scrollTo(0,0);
 last=VW[h]?h:'inicio'};
const route=()=>{const h=location.hash.slice(1);const m=h.match(/^taller-(.+)$/);const i=m?W.findIndex(w=>w.id===m[1]):-1;if(i>=0){if(!view)showView('inicio');sheet(i)}else{if(sh.open){pushed=false;sh.close()}showView(h)}};
window.addEventListener('hashchange',route);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.getAttribute('href')===location.hash)setTimeout(route)});

/* Lightbox */
const lb=$('#lb');let LS=[],li=0;
const lshow=()=>{const f=LS[li];$('#lbi').src=f.s;$('#lbi').alt=f.a||'';$('#lbt').textContent=f.a||'';$('#lbc').textContent=(f.w?f.w.n+' · ':'')+(li+1)+' de '+LS.length};
const lightbox=(list,i)=>{LS=list;li=i;lshow();if(!lb.open)lb.showModal();$('#lbx').focus()};
$('#lbx').onclick=()=>lb.close();$('#lbp').onclick=()=>{li=(li-1+LS.length)%LS.length;lshow()};$('#lbn').onclick=()=>{li=(li+1)%LS.length;lshow()};
lb.addEventListener('keydown',e=>{if(e.key==='ArrowRight')$('#lbn').click();if(e.key==='ArrowLeft')$('#lbp').click()});
lb.addEventListener('click',e=>{if(e.target===lb||e.target.tagName==='FIGURE')lb.close()});
let tx=0;lb.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)(d<0?$('#lbn'):$('#lbp')).click()});

/* Voces */
const VN=['Todos','Inicial','Primario','Secundario','Especial'];const VB=innerWidth<640?10:24;let vn='Todos',vlim=VB;
$('#vn').innerHTML=VN.map(x=>`<button aria-pressed="${x==='Todos'}">${x}</button>`).join('');
$('#ve').innerHTML='<option value="">Todos los encuentros</option>'+V.map((v,i)=>[v.esp,i]).sort((a,b)=>a[0].localeCompare(b[0],'es')).map(([e,i])=>`<option value="${i}">${esc(e)}</option>`).join('');
const AL=V.flatMap((v,i)=>v.it.map(t=>({t,v,i,c:(W.find(w=>w.d===v.d)||{}).col||'#681A69'})));
const hl=(t,q)=>{if(!q)return esc(t);const n=norm(t),j=n.indexOf(q);return j<0?esc(t):esc(t.slice(0,j))+'<mark>'+esc(t.slice(j,j+q.length))+'</mark>'+esc(t.slice(j+q.length))};
const drawV=()=>{const q=norm($('#vq').value.trim()),e=$('#ve').value;
 const L=AL.filter(x=>(vn==='Todos'||x.v.niv.includes(vn))&&(e===''||x.i===+e)&&(!q||norm(x.t).includes(q)));
 $('#vc').textContent=L.length+' de '+AL.length+' comentarios';
 $('#vl').innerHTML=L.slice(0,vlim).map(x=>`<div class="cm" style="--c:${x.c}"><p>${hl(x.t,q)}</p><small>${esc(x.v.esp)}</small></div>`).join('')||'<p class="empty">No hay comentarios con ese filtro.</p>';
 $('#vm').hidden=L.length<=vlim};
$('#vn').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;vn=b.textContent;vlim=VB;$('#vn').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));drawV()});
$('#ve').addEventListener('change',()=>{vlim=VB;drawV()});$('#vq').addEventListener('input',()=>{vlim=VB;drawV()});$('#vm').onclick=()=>{vlim+=VB;drawV()};
drawV();

/* Materiales */
const DR=id=>'https://drive.google.com/file/d/'+id+'/view';
const MZ=[
 {n:'Apertura emocional y contextual',d:'El docente necesita sentirse visto antes de aprender. Estos ebooks abren el camino desde lo emocional y lo identitario.',p:'20% 30%',b:[
  ['La inteligencia emocional en tiempos de IA','Humanizar la innovación educativa: volver a mirarnos como docentes en tiempos de IA.','1PcuEnffcDBPJncSgnhUC4jBZABX_Q1Kf','emocional'],
  ['Identidad, rol docente y transformación en la era de la IA','No estás perdiendo valor. Estás siendo invitado a redefinirlo.','1wqMCoNAOkk7cYJ6yQDjEg8ebmIhfv-yj','identidad'],
  ['Aprender a Aprender y Aprender a Ser en la era de la IA','Un recurso para docentes que integran IA con sentido crítico y ético.','1tjtowTOIY3evw9RQxZAvxaNACf2xiQch','aprender'],
  ['Anexo · Secundario, ciclo orientado','Una secuencia didáctica para desarrollar autonomía, pensamiento crítico y ética.','1YWgPgfQHqqEkI7oaY-GhBIRTLLCrCrRj','anexo']]},
 {n:'Pensamiento crítico y ética',d:'Una mirada crítica sobre la IA en la educación: ciudadanía digital, riesgos y uso responsable.',p:'80% 20%',b:[
  ['Ciudadanía digital en la era de la IA','El rol docente en la formación de usuarios críticos, éticos y responsables.','1IIAeYtOplCyC8gKEmaF7NyE7AIZdICo3','ciudadania'],
  ['Riesgos del uso inadecuado de la IA en la actividad docente','Una guía para prevenir sesgos, proteger datos y promover un uso crítico, ético y responsable.','1j9pcg5Vl1mUNVNeaMf0YPKKrPkSn4Fmg','riesgos'],
  ['Checklist de uso responsable de la IA en educación','Preguntas clave para antes, durante y después de cualquier actividad educativa.','1Z5vLWfnBZYnw6WBcIcxPtLTYf5t0r9W3','check']]},
 {n:'Pensar diferente, crear diferente',d:'La IA como aliada para la creatividad y el diálogo.',p:'40% 85%',b:[
  ['No le pidas ideas a la Inteligencia Artificial','Pedile que te devuelva la mirada. IA, observación y creatividad.','1hkXPdxXv_4snve0WFYhMwMXEcP91wCDu','ideas'],
  ['La IA como aliada en el proceso creativo','Cómo acompañar la creación con IA sin perder la voz propia.','14n8ZSuz11qibMZXS0GIOpIBD0L0LJFi6'],
  ['Desarrollo del pensamiento lateral con IA','La IA como espejo que desafía las propias ideas.','1wOnULPKnU8S33F7JI62dQw__3pOyzPpe']]},
 {n:'IA para aula sin miedo',d:'La integración de la IA en la planificación, los recursos y la evaluación.',p:'75% 75%',b:[
  ['IA para aulas sin miedo','Qué es la IA generativa y cómo rediseñar las consignas.','1fry1qdTx6x8SlKl5aiEvI4tK7-l1K3TO'],
  ['Hablando con la máquina','Escritura de prompts con una fórmula de cuatro componentes y plantillas.','1IoeEnHmrcu3ZnROuX9wDkEytxfPX9Shi'],
  ['La IA como asistente de planificación','Secuencias didácticas y objetivos con la Taxonomía de Bloom.','1NZXyxP3spwiV3G0-_2FBoTgrxBm6hGDP'],
  ['Creando materiales didácticos que sorprendan','Generadores de texto, imagen y audio para crear recursos.','1HEEvoxuNH9O5oIdaNorZNqdbI94iWn-h'],
  ['La IA en la evaluación','Evaluación formativa y retroalimentación personalizada.','1Mx4OVm6L2DXGi37u42ntAmVsYMBCjW5e'],
  ['IA aplicada a la práctica docente','Guía paso a paso para usar la IA en la rutina diaria.','1VVS1uk4NJvbn7ozbRtGgASWqdkGtxpTz']]}];
const MT=['#681A69','#2f4aa0','#b8546d','#3f6f96'];
$('#mf').innerHTML=MZ.map((z,i)=>`<button role="tab" aria-pressed="${i===0}" aria-selected="${i===0}">Fase ${i+1} · ${esc(z.n)}</button>`).join('');
const showMz=i=>{const z=MZ[i];$('#mf').querySelectorAll('button').forEach((b,j)=>{b.setAttribute('aria-pressed',j===i);b.setAttribute('aria-selected',j===i)});
 $('#mz').innerHTML=`<div class="fz" style="--p:${z.p}"><h3><small>Fase ${i+1}</small>“${esc(z.n)}”</h3><p>${esc(z.d)}</p></div>`;
 const nb=z.b.length;$('#ml').className='ebs '+(nb%3===0?(nb%2===0?'c3x':'c3'):nb%2===0?'c2':'');
 $('#ml').innerHTML=z.b.map((b,k)=>`<a class="eb" href="${DR(b[2])}" target="_blank" rel="noopener">${b[3]&&D.CV[b[3]]?`<span class="cv im"><img src="${D.CV[b[3]]}" alt="Portada de ${esc(b[0])}" loading="lazy"></span>`:`<span class="cv" style="--p:${(k*23+i*17)%100}% ${(k*41+i*29)%100}%;--t:${MT[i]}" aria-hidden="true"><small>Fase ${i+1}</small></span>`}<span><h4>${esc(b[0])}</h4><p>${esc(b[1])}</p><span class="rd">Comenzar lectura ↗</span></span></a>`).join('')};
$('#mf').addEventListener('click',e=>{const b=e.target.closest('button');if(b)showMz([...$('#mf').children].indexOf(b))});
showMz(0);

/* Galería */
const GA=W.flatMap(w=>(w.fot||[]).map(f=>({...f,w})));let gf=-1,glim=12;
$('#gf').innerHTML=`<button aria-pressed="true" data-g="-1">Todas</button>`+W.filter(w=>w.fot&&w.fot.length).map(w=>`<button aria-pressed="false" data-g="${w.i}">${esc(SH[w.id]||w.h)}</button>`).join('');
const fill=()=>{const g=$('#gr'),bs=[...g.children];if(!bs.length)return;bs.forEach(b=>b.style.gridColumn='');const cols=getComputedStyle(g).gridTemplateColumns.split(' ').length;
 const cells=bs.reduce((a,b)=>a+(b.classList.contains('big')?(cols>2?4:2):1),0);const r=cells%cols;if(r){const l=bs[bs.length-1];if(!l.classList.contains('big'))l.style.gridColumn='span '+(cols-r+1)}};
const drawG=()=>{const L=gf<0?GA:GA.filter(x=>x.w.i===gf);
 $('#gc').textContent=(gf<0?L.length+' fotos de los 14 encuentros.':L.length+' fotos · '+W[gf].n+'.')+' Tocá una foto para ampliarla.';
 $('#gr').innerHTML=L.slice(0,glim).map((x,j)=>`<button data-g="${j}" class="${j%6===0?'big':''}" aria-label="Ampliar: ${esc(x.a)}"><img src="${j%6===0?x.s:x.t}" alt="${esc(x.a)}" loading="lazy"></button>`).join('');
 $('#gr').querySelectorAll('button').forEach(b=>b.onclick=()=>lightbox(L,+b.dataset.g));
 $('#gm').hidden=L.length<=glim;fill()};
$('#gf').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;gf=+b.dataset.g;glim=12;$('#gf').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));drawG()});
$('#gm').onclick=()=>{glim+=12;drawG()};drawG();
const gro=new ResizeObserver(fill);gro.observe($('#gr'));

/* Copiar correo */
$('#cpMail').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('sermaestria5.0@gmail.com');b.textContent='¡Copiado!'}catch(_){b.textContent='Seleccioná y copiá'}setTimeout(()=>b.textContent='Copiar',2200)};

/* Contadores */
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){const kio=new IntersectionObserver(es=>{es.forEach(en=>{if(!en.isIntersecting)return;kio.disconnect();document.querySelectorAll('#kp b').forEach(b=>{const n=+b.dataset.n,t0=performance.now();const tick=t=>{const p=Math.min(1,(t-t0)/1300);b.textContent=Math.round(n*(1-(1-p)**3));if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)})})},{threshold:.4});kio.observe($('#kp'))}

/* Tema y contraste */
const R=document.documentElement;const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
if(!R.dataset.theme&&ls.get('sm-theme'))R.dataset.theme=ls.get('sm-theme');
$('#bTheme').onclick=()=>{R.dataset.theme=R.dataset.theme==='dark'?'light':'dark';ls.set('sm-theme',R.dataset.theme)};

route();
}
