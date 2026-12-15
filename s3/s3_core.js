/* ══════════ СЕРИЯ 3: каркас ══════════
   состояние, перенос сохранения 2 серии, сцены со стоп-кадрами, шкала «Похуй», дневник, карта, лавка Гены */
(function(){
/* ── картинки серии 3 ── */
window.A3=function(k){
  if(!k) return '';
  if(k.indexOf('/')>=0) return k;
  if(/^s3-/.test(k)) return 'art3/kadry/'+k+'.webp';
  if(/^sk-/.test(k)) return 'art3/stopkadry/'+k+'.webp';
  if(/^mg-/.test(k)) return 'art3/minigry/'+k+'.webp';
  if(/^ic-/.test(k)) return 'art3/ikonki/'+k+'.webp';
  if(/^a3_|^ui3_/.test(k)) return 'art3/boy/'+k+'.webp';
  return ART[k]||('art/'+k+'.webp');
};
window.reg3=function(k){ if(!ART[k]) ART[k]=A3(k); return k; };

/* ── состояние серии 3 ── */
window.S3=function(){ if(!ST.s3) ST.s3={}; const d={pohuy:0,grade:4,money:0,done:{},parts:{},up:{},team:['pasha','andrey'],allies:{},hidden:{},dead:{},stat:{}};
  for(const k in d) if(ST.s3[k]==null) ST.s3[k]=d[k]; return ST.s3; };
const PMAX=10; window.PMAX3=PMAX;

/* ── перенос сохранения 2 серии: что было, то и тянется ── */
window.s3Import=function(old){
  const s2=(old&&old.s2)||{}, imp={};
  imp.andreyAlive = s2.andreyAlive===false ? false : true;
  imp.shoes = old&&old.shoes==='on' ? 'on' : 'hujon';
  imp.rendiGrill = s2.rendiGrill===true ? true : (s2.rendiGrill===false ? false : null);
  imp.sdan = s2.sdan || null;
  imp.alive = old&&old.alive ? {seryoga:old.alive.seryoga!==false, misha:old.alive.misha!==false} : {seryoga:true,misha:true};
  imp.from2 = !!(old&&old.s2&&old.s2.finished);
  return imp;
};
window.IMP3=()=>S3().imp||{andreyAlive:true,shoes:'hujon',rendiGrill:null,sdan:null,alive:{seryoga:true,misha:true}};

/* ── цвета говорящих серии 3 ── */
Object.assign(SPK,{'Андрей':'#b58ad6','Паша':'#f0c860','Доктор Стрёмная':'#6fd3c9','Гена Пукин':'#8fb7e0','Лариса Должина':'#d79ad6','Стас Михалыч':'#ff7a9c',
  'Стас Михалыч 2.0':'#ff7a9c','Дробиган':'#e8c25a','Хасбек':'#ff9a4a','Бабка-завуч':'#c9a0d0','Бабка':'#c9a0d0','Гигачад':'#d8d8d8','М.А.К.С.':'#ff3a3a',
  'Шейх-алгоритм':'#e8c25a','Прапор-бот':'#9cc06a','Бобр Курва':'#c08a5a','Лизаман':'#a6d8ff','Абендштерн':'#b0b0b0','Артемий Лебедько':'#5aa8ff',
  'Е.А.-бот':'#d39a5a','Юрий-бот':'#c9c9c9','Полковник-бот':'#7a9ad0','Ренди-бот':'#d08a4a','Каштан-бот':'#b07a4a','ВВ':'#ff5a4a','Н.О.':'#9fc2d8',
  'Даня':'#e0644c','Серёга':'#9cc06a','Миша':'#d9b05a','Сеня':'#7ac8ff','Артём':'#ff7ac8','Настя':'#ffb0c8','Женя':'#c8a0ff','ЛМ':'#9fe060',
  'Пол МС':'#8fd0ff','Механик-Базуки':'#9fd070','Милф Хантер':'#ff7ac8','Лудоман':'#c0a070','Агент Сигма':'#a0a0a0','Агент Мьюинг':'#a0a0a0','Голос':'#a09786','Бабка-военрук':'#9cc06a'});

/* ── пилюли: «Похуй» и дневник ── */
function pills(){ let p=document.getElementById('s3pills'); if(!p){ p=document.createElement('div'); p.id='s3pills'; document.body.appendChild(p); }
  const s=S3(); let bar=''; for(let i=0;i<PMAX;i++) bar+='<i class="'+(i<s.pohuy?'on':'')+'"></i>';
  p.innerHTML='<span class="pg"><b>Похуй</b><em>'+bar+'</em></span><span class="dn g'+s.grade+'"><b>Дневник</b><em>'+s.grade+'</em></span>';
  return p; }
window.pills3=function(on){ const p=pills(); p.classList.toggle('on',!!on); };
window.pohuyUp=function(n){ const s=S3(); const was=s.pohuy; s.pohuy=Math.max(0,Math.min(PMAX,s.pohuy+(n==null?1:n))); saveST(); const p=pills(); p.classList.add('on','pulse');
  setTimeout(()=>p.classList.remove('pulse'),900); if(s.pohuy>was){ sfxStamp(); } };
window.gradeSet=function(d){ const s=S3(); const was=s.grade; s.grade=Math.max(2,Math.min(5,s.grade+d)); saveST(); const p=pills(); p.classList.add('on','pulse'); setTimeout(()=>p.classList.remove('pulse'),900);
  if(s.grade<was) memo('Дневник: '+s.grade+'. ВВ это запомнит.'); return s.grade; };

/* ── сцена серии 3: всё как во 2 серии + стоп-кадры-плашки, оверлеи и кнопка «Ну и похуй» ── */
function prep(img, lines){
  const out=[]; let cur=img;
  for(let i=0;i<lines.length;i++){ const l=lines[i];
    if(l&&l.intro){ const nx=lines[i+1]; const pl='sk-'+l.intro+'-plashka'; reg3(pl);
      out.push({img:pl, say:nx||'', stamp:1}); i++; if(i+1<lines.length&&!(lines[i+1]&&lines[i+1].img)) { const n2=lines[i+1]; out.push(typeof n2==='object'&&!Array.isArray(n2)?Object.assign({},n2,{img:n2.img||cur}):{img:cur,say:n2}); i++; } continue; }
    if(l&&l.img&&!l.stamp){ reg3(l.img); cur=l.img; }
    out.push(l); }
  return out;
}
window.sc3=function(img, lines, o){
  o=o||{}; reg3(img); lines=prep(img, lines.filter(l=>l!=null&&l!==''));
  const T=o.trans; if(T && !o._t){ transCard(T,()=>sc3(img,lines,Object.assign({},o,{_t:1}))); return; }
  let i=0, curImg=img, beatT=null; document.querySelectorAll('.bintro,.s3ov').forEach(e=>e.remove());
  cut(img,'',[]); document.body.classList.add('s3');
  const txt=$('#cuttxt'), box=$('#cutbtns'), pic=$('#cutpic'); box.classList.toggle('m3b',!!o.grid);
  if(o.overlay) { const ov=document.createElement('div'); ov.className='s3ov '+o.overlay.cls; ov.innerHTML=o.overlay.html; pic.appendChild(ov); }
  function mk(t,go,cls){ const b=document.createElement('button'); b.className='nx'+(cls?' '+cls:''); b.textContent=t; b.onclick=go; box.appendChild(b); }
  function render(){
    clearTimeout(beatT);
    if(lines[i]&&lines[i].beat){ txt.innerHTML=''; box.innerHTML=''; pic.onclick=adv; txt.onclick=adv; beatT=setTimeout(adv,1500); return; }
    const vis=lines.slice(Math.max(0,i-2), i+1).filter(l=>!(l&&l.beat)&&!(l&&l.img&&!l.say&&!l.stamp));
    txt.innerHTML=vis.map((l,j)=>lnHTML(l, j<vis.length-1)).join('');
    let im=img; for(let j=0;j<=i&&j<lines.length;j++) if(lines[j]&&lines[j].img) im=lines[j].img;
    if(im!==curImg){ curImg=im; pic.style.backgroundImage="url('"+A3(im)+"')"; if(lines[i]&&lines[i].stamp){ pic.classList.remove('s3stamp'); void pic.offsetWidth; pic.classList.add('s3stamp'); sfxStamp(); } else if(window.softPic) softPic(pic); }
    if(o.onLine) o.onLine(i,lines[i]);
    box.innerHTML='';
    const last=i>=lines.length-1;
    if(last && (o.choices||o.np)){ const ch=(o.choices||[{t:o.btn||'Дальше',go:o.go||next}]).slice();
      if(o.np) ch.push({t:'Ну и похуй',cls:'np',go:()=>{ pohuyUp(1); o.np(); }});
      ch.forEach(c=>mk(c.t,()=>{ lockBtns(box); c.go(); },c.cls||(c.alt?'alt':'')));
      if(o.timer) startTimer(o.timer, ch); pic.onclick=null; txt.onclick=null; return; }
    mk(last?(o.btn||'Дальше'):'Дальше', adv);
    pic.onclick=adv; txt.onclick=adv;
  }
  function startTimer(sec, ch){ const t=document.createElement('div'); t.className='s3timer'; t.innerHTML='<i></i>'; box.prepend(t); const t0=performance.now();
    (function tk(){ if(!document.body.contains(t)) return; const k=1-(performance.now()-t0)/1000/sec; t.firstChild.style.width=Math.max(0,k*100)+'%';
      if(k<=0){ const b=[...box.querySelectorAll('button')]; if(!b.length||b[0].disabled) return; const c=ch[Math.floor(Math.random()*ch.length)]; lockBtns(box); memo('Не выбрал. Выбрал рандом.'); c.go(); return; }
      requestAnimationFrame(tk); })(); }
  function adv(){ clearTimeout(beatT); if(i>=lines.length-1){ pic.onclick=null; txt.onclick=null; lockBtns(box); (o.go||next)(); } else { i++; render(); } }
  render();
};
/* сцены цепочкой */
window.chain3=function(list, go){ const run=i=>{ if(i>=list.length){ go(); return; } const [img,lines,o]=list[i]; sc3(img,lines,Object.assign({},o||{},{go:()=>run(i+1)})); }; run(0); };

/* ── переход-карточка ── */
window.trans3=function(t,go){ transCard(t,go); };

/* ── «Ранее в Месителях» ── */
window.ranee3=function(go){
  const imp=IMP3(); const list=T3.ranee.map(x=>x[0]==='@andrey'?(imp.andreyAlive?T3.raneeAndrey.spared:T3.raneeAndrey.killed):x);
  show('intro2'); const el=$('#intro2'); document.body.classList.add('s3');
  el.innerHTML='<div class="ibg"></div><div class="r3"><div class="r3h">Ранее в Месителях</div><div class="r3pic"></div><div class="r3tag"></div><div class="r3txt"></div><div class="r3nav"><button class="nx alt r3skip">Пропустить</button><button class="nx r3go">Дальше</button></div></div>';
  let i=0, done=false; const pic=el.querySelector('.r3pic'), tg=el.querySelector('.r3tag'), tx=el.querySelector('.r3txt'), bg=el.querySelector('.ibg');
  list.forEach(x=>{ const im=new Image(); im.src=x[0]; });
  function end(){ if(done) return; done=true; go(); }
  function step(){ if(i>=list.length){ end(); return; } const [im,tag,t]=list[i];
    pic.style.backgroundImage="url('"+im+"')"; bg.style.backgroundImage="url('"+im+"')"; pic.classList.remove('on'); void pic.offsetWidth; pic.classList.add('on');
    tg.textContent=tag; tx.textContent=t; tx.classList.remove('on'); void tx.offsetWidth; tx.classList.add('on'); i++; }
  el.querySelector('.r3go').onclick=step; el.querySelector('.r3skip').onclick=end; pic.onclick=step; tx.onclick=step;
  step();
};
/* ── заставка: «в главных ролях» ── */
window.cast3=function(go){
  show('intro2'); const el=$('#intro2'); document.body.classList.add('s3');
  el.innerHTML='<div class="ibg"></div><div class="c3"><div class="c3pic"></div><div class="c3cap"><i></i><b></b><span></span></div></div><button class="iskip">Пропустить</button>';
  const pic=el.querySelector('.c3pic'), cap=el.querySelector('.c3cap'), bg=el.querySelector('.ibg'); let i=-1, done=false, t=null;
  T3.cast.forEach(x=>{ const im=new Image(); im.src=x[0]; });
  function end(){ if(done) return; done=true; clearTimeout(t); go(); }
  el.querySelector('.iskip').onclick=e=>{ e.stopPropagation(); end(); };
  const L=[['art3/kadry/s3-okno-belyaevo.webp','СЕРИЯ 3','заключительная часть саги']].concat(T3.cast).concat([['art3/kadry/s3-bitva-u-bashni.webp','МЕСИТЕЛИ','серия 3']]);
  (function st(){ if(done) return; i++; if(i>=L.length){ end(); return; } const [im,n,r]=L[i];
    pic.style.backgroundImage="url('"+im+"')"; bg.style.backgroundImage="url('"+im+"')"; pic.classList.remove('on'); void pic.offsetWidth; pic.classList.add('on');
    cap.querySelector('b').textContent=n; cap.querySelector('span').textContent=r; cap.classList.remove('on'); void cap.offsetWidth; cap.classList.add('on');
    cap.classList.toggle('big',i===0||i===L.length-1);
    t=setTimeout(st, i===0?3800:(i===L.length-1?4200:3300)); })();
};

/* ── Допрос от Андрея: сверка итогов 2 серии (с сейвом — проверка на враньё) ── */
window.a1mood=function(on){ document.body.classList.toggle('a1m',!!on); };
/* печать текста по буквам; тап — допечатать сразу */
function typeIn(el,text,cls){ el.className=cls||''; el.textContent=''; let i=0; clearInterval(el._t);
  el._t=setInterval(()=>{ i+=2; el.textContent=text.slice(0,i); if(i>=text.length) clearInterval(el._t); },22);
  el.onclick=()=>{ clearInterval(el._t); el.textContent=text; }; }
/* ── Допрос в темноте: голос без имени, лампа, дело с фото «Ранее» и вопросами ── */
window.dopros3=function(go){
  const D=T3.dopros, s=S3(), imp=s.imp=s.imp||IMP3(), real=imp.from2?{andrey:imp.andreyAlive,sdan:imp.sdan||null,shoes:imp.shoes}:null;
  show('intro2'); const el=$('#intro2'); document.body.classList.add('s3');
  el.innerHTML='<div class="ibg q3bg"></div><div class="q3"><div class="q3lamp"></div><div class="q3foto"><i></i></div><div class="q3tag"></div><div class="q3txt"></div><div class="q3b"></div></div><div class="t3grain"></div>';
  const q=c=>el.querySelector(c), lamp=q('.q3lamp'), foto=q('.q3foto'), fi=q('.q3foto i'), tag=q('.q3tag'), tx=q('.q3txt'), bx=q('.q3b'), bg=q('.q3bg');
  const setLamp=k=>{ const u="url('"+D.lamp[k?'spared':'killed']+"')"; lamp.style.backgroundImage=u; bg.style.backgroundImage=u; };
  setLamp(real?real.andrey:true);
  [D.lamp.spared,D.lamp.killed].concat(T3.ranee.map(x=>x[0])).forEach(u=>{ if(u&&u[0]!=='@'){ const im=new Image(); im.src=u; } });
  const btns=list=>{ bx.innerHTML=''; list.forEach(([t,f,alt])=>{ const b=document.createElement('button'); b.className='nx'+(alt?' alt':''); b.textContent=t; b.onclick=()=>{ lockBtns(bx); f(); }; bx.appendChild(b); }); };
  const photo=(u,t)=>{ fi.style.backgroundImage="url('"+u+"')"; foto.style.setProperty('--r',((Math.random()*6)-3).toFixed(1)+'deg'); foto.classList.remove('on'); void foto.offsetWidth; foto.classList.add('on'); el.classList.add('fot'); tag.textContent=t||''; };
  let si=0, lies=0, skip=false;
  /* 1. темнота → щелчок → лампа */
  typeIn(tx,D.open[0],'q3n'); setTimeout(()=>{ typeIn(tx,D.open[1],'q3n'); el.classList.add('lit'); sfxStamp&&sfxStamp(); setTimeout(()=>{ typeIn(tx,D.first,'q3v'); btns([['Ну давай',step]]); },1100); },1300);
  function step(){ if(si>=D.seq.length){ fin(); return; } const it=D.seq[si++];
    if(it&&it.q){ ask(it.q); return; }
    if(skip){ step(); return; }
    const r=it==='@andrey'?(imp.andreyAlive?T3.raneeAndrey.spared:T3.raneeAndrey.killed):T3.ranee[it]; if(!r){ step(); return; }
    photo(r[0],r[1]); typeIn(tx,r[2],'q3d'); btns([['Пропустить',()=>{ skip=true; step(); },1],['Дальше',step]]); }
  function ask(k){ const Q=D.q[k]; photo(Q.img,'ВОПРОС'); typeIn(tx,Q.t,'q3v'); btns(Q.a.map(([t,v])=>[t,()=>answer(k,Q,v)])); }
  function answer(k,Q,v){
    if(real&&real[k]!==v){ lies++; s.stat.lies=(s.stat.lies||0)+1; typeIn(tx,D.liar[(lies-1)%D.liar.length],'q3v hot'); btns([['Ладно, ладно',()=>ask(k)]]); return; }
    if(k==='andrey'){ imp.andreyAlive=v; setLamp(v); } else if(k==='sdan') imp.sdan=v; else if(k==='shoes'){ imp.shoes=v; ST.shoes=v; }
    saveST(); typeIn(tx,Q.say[String(v)],'q3v'); btns([['Дальше',step]]); }
  function fin(){ el.classList.remove('fot'); typeIn(tx,D.last,'q3v hot'); btns([['…',()=>{ el.classList.remove('lit'); el.classList.add('off'); tx.textContent='Щёлк.'; bx.innerHTML=''; saveST(); setTimeout(go,1400); }]]); }
};
/* ── Вступительные титры «Пока Паша спал»: кадры с наездом, зерно, новостные плашки, имена ── */
window.titry3=function(go){
  show('intro2'); const el=$('#intro2'); document.body.classList.add('s3');
  el.innerHTML='<div class="ibg"></div><div class="t3"><div class="t3pic"><i></i><div class="t3news"><b>НОВОСТИ</b><span></span></div></div><div class="t3cap"><b></b><span></span></div><div class="t3rain"></div></div><div class="t3grain"></div><button class="iskip">Пропустить</button>';
  const pic=el.querySelector('.t3pic'), img=pic.querySelector('i'), nw=el.querySelector('.t3news'), cap=el.querySelector('.t3cap'), bg=el.querySelector('.ibg'); let i=-1, done=false, t=null;
  T3.titry.forEach(x=>{ const im=new Image(); im.src=x[0]; });
  function end(){ if(done) return; done=true; clearTimeout(t); go(); }
  el.querySelector('.iskip').onclick=e=>{ e.stopPropagation(); end(); };
  const L=T3.titry.concat([[null,null,'МЕСИТЕЛИ','серия 3'],[null,null,'ЗЛО ПОБЕДИЛО','пока что']]);
  (function st(){ if(done) return; i++; if(i>=L.length){ end(); return; } const [im,news,n,r]=L[i];
    img.style.backgroundImage=im?"url('"+im+"')":'none'; bg.style.backgroundImage=im?"url('"+im+"')":'none'; pic.classList.toggle('blank',!im);
    pic.classList.remove('on'); void pic.offsetWidth; pic.classList.add('on');
    nw.classList.toggle('on',!!news); nw.querySelector('span').textContent=news||'';
    cap.querySelector('b').textContent=n; cap.querySelector('span').textContent=r; cap.classList.remove('on'); void cap.offsetWidth; cap.classList.add('on');
    cap.classList.toggle('big',i===L.length-2); cap.classList.toggle('fin',i===L.length-1);
    t=setTimeout(st, i===L.length-1?5200:(im?4300:3200)); })();
};

/* ── оверлеи: телефон и телевизор ── */
window.ovPhone=function(){ return {cls:'phone', html:'<div class="ph"><div class="phs"><b>22:40</b><small>год: ???</small><em>1%</em></div>'+
  '<div class="phc"><div class="pht">Месители <i>9999+</i></div>'+
  '<p><b style="color:#9cc06a">Серёга:</b> Рота, все на сбор нахуй, я у</p><p><b style="color:#d9b05a">Миша:</b> Кто должен тот пусть сразу</p>'+
  '<p><b style="color:#7ac8ff">Сеня:</b> Фиксирую при</p><p><b style="color:#e0644c">Даня:</b> Ты где, долбоёб</p></div></div>'}; };
window.ovTV=function(k){ return {cls:'tv', html:'<div class="tvb"><div class="tvs" style="background-image:url(\''+A3(k)+'\')"></div><i class="tvl">LIVE</i></div>'}; };

/* ── карта: как во 2 серии — кадр-карта, строка и кнопки мест ── */
window.map3=function(o){
  pills3(true); const items=o.items.filter(it=>!it.done||it.shop);
  const line=o.title+(o.sub?(/[.!?…]$/.test(o.title)?' ':'. ')+o.sub:'');
  sc3(o.map||o.bg||'s3-okno-belyaevo',[line],{grid:1,overlay:o.overlay,choices:items.map(it=>({t:it.t,alt:!!it.shop,go:it.go}))});
};

/* ── лавка Гены: апгрейды за деньги ── */
const SHOP=[
  {k:'stelki',t:'Кибер-стельки',d:'Бегаешь быстрее. Ноги пахнут медленнее.',p:400,img:'art3/ikonki/ic-st-vatnye-nogi.webp'},
  {k:'podushka',t:'Подушка Дани 2.0',d:'Ульты копятся на четверть быстрее.',p:500,img:'art3/ikonki/ic-ult-podushka.webp'},
  {k:'aptechka',t:'Кибер-антипохуин',d:'Плюс одно сердце в каждом бою.',p:450,img:'art/boy/mg-antipohuin.webp'},
  {k:'chip',t:'Чип из фишки',d:'Фишки Андрея бьют больнее, ставка чаще заходит.',p:550,img:'art/boy/pr-fishka.webp'}
];
window.SHOP3=SHOP;
window.shop3=function(go){
  const s=S3(); const disc=s.disc?0.8:1;
  const draw=(line)=>{ const ch=[]; SHOP.forEach(it=>{ if(s.up[it.k]) return; const pr=Math.round(it.p*disc);
      ch.push({t:it.t+' · '+pr+'\u00a0₽',go:()=>{ if(s.money<pr){ draw(pick3(['Денег нет. Иди подерись с кем-нибудь.','В долг не даю. Даже соседу. Особенно соседу.','Сначала деньги, потом мечты.'])); return; }
        s.money-=pr; s.up[it.k]=1; saveST(); sfxPick(); toast2(it.t,it.d,2200); draw(pick3(['Носи с удовольствием. Ну, или как получится.','Покупка века. Для этого района.','Гарантия до первой бабки.'])); }}); });
    ch.push({t:'Выйти',alt:1,go:()=>go()});
    const own=SHOP.filter(it=>s.up[it.k]).map(it=>it.t);
    sc3('s3-gena-lavka',[['Гена Пукин',(line||'Апгрейды. Возврат не принимаю. Жалобы тоже.')+' У тебя '+s.money+' ₽'+(s.disc?', скидка соседа минус двадцать':'')+'.'+(own.length?' Уже взял: '+own.join(', ')+'.':'')]],{grid:1,choices:ch}); };
  draw();
};
window.pick3=a=>a[Math.floor(Math.random()*a.length)];

/* ── деньги и награды ── */
window.cash3=function(n,why){ const s=S3(); s.money+=n; saveST(); toast2('+'+n+' ₽', why||'', 1800); };

/* ── бой серии 3: апгрейды из лавки, бонусное сердце, деньги за победу ── */
window.fight3=function(cfg, after){
  const s=S3(), up=s.up;
  const c=Object.assign({hp:6,team:s.team.slice(0,2),pohuy:s.pohuy>=PMAX||!!s.noPillow,cert:!!s.cert},cfg);
  if(c.giga&&!c._gw){ c._gw=1; const ot=c.onTick; c.onTick=function(G,dt){ if(!G.giga&&G.me&&G.me.hp>0&&G.me.hp<=1){ G.giga=1; ARC3.heal(G,2); G.me.inv=2; ARC3.flash(G,'ГИГАЧАД','#d8d8d8'); ARC3.say(G,'Гигачад','*кивает*'); } if(ot) ot.call(this,G,dt); }; }
  c.hp=(c.hp||6)+(up.aptechka?1:0)+(s.heart?1:0);
  if(up.stelki) c.spdK=(c.spdK||1)*1.15;
  if(up.podushka) c.ultK=(c.ultK||1)*.75;
  if(up.chip){ c.dmgKid=Object.assign({andrey:1.25},c.dmgKid||{}); c.stavkaLuck=(c.stavkaLuck||0)+.12; }
  if(c.teamAll){ c.team=s.team.filter(k=>!s.dead[k]); }
  const was=s.heart; s.heart=0; saveST();
  if(was) toast2('+1 сердце', 'спасибо, что было не похуй', 2000);
  ARC3.start(c, r=>{ if(r&&r.won!==false&&!c.noCash) cash3(c.cash||300,'за драку'); s.stat.fights=(s.stat.fights||0)+1; saveST(); (after||next)(r); });
};

/* ── мини-игра серии 3 ── */
window.mg3=function(o, after){
  let fired=0; const done=r=>{ if(fired) return; fired=1; window.__mg3skip=null; const s=S3(); if(r.win){ if(!o.noCash) cash3(o.cash||200,'за мини-игру'); if(!o.noGrade&&s.grade<5) gradeSet(+1); } else { s.stat.mgLost=(s.stat.mgLost||0)+1; if(!o.noGrade) gradeSet(-1); }
    saveST(); (after||next)(r); };
  MG.run(o).then(done); window.__mg3skip=w=>{ MG.stop(); done({win:w!==false}); };
};

/* ── сохранение: ярлык «Продолжить» для серии 3, кнопка «Серия 3» и переход между сериями ── */
window.s3Ready=function(){
  if(LABELS['s3-start']==null) return;
  /* после 2 серии сюда сами не проваливаемся */
  const _g=goStep; goStep=function(i){ if(i===LABELS['s3-start'] && !(ST.s3&&ST.s3.go)){ stopMus(); show('menu'); return; } if(i>=LABELS['s3-start']){ document.body.classList.add('s3'); window.__s3play=1; } else document.body.classList.remove('s3'); return _g.apply(this,arguments); };
  /* «Продолжить» понимает третью серию */
  const fixCont=()=>{ const b=$('#btn-cont'), sv=loadST(); if(!sv||!sv.step){ if(b) b.remove(); return; } const at=resumeStep(sv);
    if(sv.s2&&sv.s2.finished&&at<LABELS['s3-start']&&!(sv.s3&&sv.s3.go)){ if(b) b.remove(); return; }
    if(at>=STEPS.length){ if(b) b.remove(); return; }
    if(!b&&window.drawCont){ window.drawCont(sv); }
    const b2=$('#btn-cont'); if(b2){ b2.innerHTML='Продолжить<small>'+(at>=LABELS['s3-start']?'Серия 3':(at>=LABELS['s2-start']?'Серия 2':'Серия 1'))+'</small>'; } };
  fixCont(); const _dc=window.drawCont; window.drawCont=function(sv){ _dc(sv); fixCont(); };
  /* кнопка «Серия 3» — пока только по ссылке с s3 */
  const tg=(window.Telegram&&Telegram.WebApp&&Telegram.WebApp.initDataUnsafe&&Telegram.WebApp.initDataUnsafe.start_param)||'';
  const open=/[?&#]s3\b|[?&#]s3=/.test(location.search+location.hash)||/^s3/.test(tg)||window.__s3open;
  const start3=(lbl)=>{ const old=loadST(); const imp=s3Import(old); wipeST(); ST=freshST(); ST.shoes=imp.shoes; ST.s2=old&&old.s2?{andreyAlive:imp.andreyAlive,rendiGrill:imp.rendiGrill,sdan:imp.sdan,finished:1}:{};
    ST.s3={go:1,imp}; S3(); if(window.__s3test) window.__s3test(ST); goLabel(lbl||'s3-start'); };
  window.start3=start3;
  if(open && !$('#btn-s3')){ const b=document.createElement('button'); b.className='go'; b.id='btn-s3'; b.textContent='Серия 3';
    b.onclick=()=>{ const sv=loadST(); if(sv&&sv.step&&!(sv.s2&&sv.s2.finished)&&!(sv.s3&&sv.s3.go)){ const m=document.createElement('div'); m.className='modal';
        m.innerHTML='<div class="box"><p>Начать серию 3? Текущее сохранение пропадёт. Итоги 2 серии берутся из сохранения, если ты её прошёл.</p><button class="nx" id="c3y">Начать</button> <button class="nx alt" id="c3n">Отмена</button></div>';
        document.body.appendChild(m); m.querySelector('#c3y').onclick=()=>{ m.remove(); start3(); }; m.querySelector('#c3n').onclick=()=>m.remove(); }
      else start3(); };
    $('.mbtns').appendChild(b); }
  /* прыжок к месту серии 3 для проверки: #s3=метка */
  const m=/s3=([\w-]+)/.exec(location.hash+location.search);
  if(m && LABELS[m[1]]!=null){ const b3=document.createElement('button'); b3.className='go sec'; b3.textContent='Серия 3: '+m[1]; b3.onclick=()=>start3(m[1]); $('.mbtns').appendChild(b3); }
  /* пилюли видны только в серии 3 */
  const _sh=show; show=function(id){ const r=_sh.apply(this,arguments); const p=document.getElementById('s3pills'); if(p){ const on=document.body.classList.contains('s3')&&ST&&ST.s3&&ST.s3.go&&(id==='s3map'||id==='cut')&&(ST.s3.pohuy>0||ST.s3.grade!==4); p.classList.toggle('on',!!on); } if(id==='menu') document.body.classList.remove('s3'); return r; };
};
})();
