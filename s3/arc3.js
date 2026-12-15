const ARC3=(function(){
let A=null, cv=null, cx=null, W=0, H=0;
const BOY='art/boy/';
const bp=k=>ART[k]||(/^a3_|^ui3_/.test(k)?'art3/boy/':BOY)+k+'.webp';
const IMG={};
const FOES={"babka": {"n": "Бабка-сварщица"}, "babkaV": {"n": "Бабка Н.О."}, "himiya": {"n": "«Я не на химии»", "taunts": ["Я не на химии! Это гречка!"]}, "ellips": {"n": "Бабка на эллипсе"}, "trener": {"n": "Фитнес-тренер"}, "ludoman": {"n": "Лудоман"}, "mangal": {"n": "Мангальщик"}, "golub": {"n": "Голубь на спидах"}, "lebed": {"n": "Лебедь-гопник"}, "kurer": {"n": "Курьер на самокате"}, "serzhant": {"n": "Сержант с шаурмой"}, "golem": {"n": "Голем из протоколов"}, "recidiv": {"n": "Бабка-рецидивистка"}, "striptiz": {"n": "Стриптизёрша"}, "andreyB": {"n": "Андрей", "taunts": ["Ставлю на Носатого 1 к 100. Хотя нет, ставлю на то, что он проиграет.", "Пэвел, я ведь тобой притворялся на даче. Пришлось жрать в два раза больше."]}, "artyom": {"n": "Артём", "taunts": ["Брат, ты скуф. У тебя ипотека и кроссовки на липучках.", "Судак — это лор. Вам не понять.", "Это не кроксы, это кринж на ногах."]}, "polkovnik": {"n": "Полковник", "taunts": ["Гражданин Носатый, предъявите кроксы.", "Жирный Пэвел, вы задержаны за превышение массы.", "Павел, я подожду. Антипохуин не вечный."]}, "rendi": {"n": "Ренди", "taunts": ["Пэвел, сдвинься, ты мне весь мангал заслоняешь.", "Доктор, ты нос над углями не держи, обгорит же."]}, "vv": {"n": "ВВ", "taunts": ["Кукоцкий, к доске. Нос длиной L движется со скоростью v. Через сколько он войдёт в кабинет раньше тебя?", "Фигма, масса твоя m, ускорение a = 0. Сила равна нулю. Как и твоя мотивация.", "Телефоны на край парты."]}, "yuriy": {"n": "Юрий Кукоцкий", "taunts": ["Пэвел, ещё разок! А, тебе нельзя, у тебя одышка.", "Доктор, это у тебя не нос, это у тебя третий бицепс.", "Фейк-Кукоцкий пришёл! Настоящий Кукоцкий тут один.", "Даня, ты Кукоцкий-лайт. Без сахара и без бицепса."]}, "ea": {"n": "Е.А.", "taunts": ["Даниил, столица Зимбабве? Ну? Нос не подскажет?", "Павел, садись, два. Жирная двойка, как ты."]}, "giena": {"n": "Гиена-ЕГЭшница"}, "kashtan": {"n": "Каштан", "taunts": ["Бум!", "Пэвел, это был не я, это ты на весы встал.", "Бум. Шучу. Пока."]}, "mongol": {"n": "Монгол"}, "mishaKhan": {"n": "Миша-хан", "taunts": ["Холопы! Справку 2-НДФЛ на стол!", "Я Хан Залупей! Кредит одобрен — в жопу!"]}, "gienaB": {"n": "Гиена-отличница"}};
/* спрайты как в первой части: анфас, все одного роста */
const A1={babka:'bs_babka',babkaV:'bs_babka',himiya:'a1_himiya',ellips:'a1_babka-ellips',trener:'a1_trener',serzhant:'a1_serzhant',golem:'a1_golem',recidiv:'a1_babka-recidiv',
  mangal:'a1_mangalshik',golub:'a1_golub',lebed:'a1_lebed',kurer:'a1_kurer',striptiz:'a1_striptiz',ludoman:'a1_ludoman',
  yuriy:'a1_boss-yuriy',polkovnik:'a1_boss-polkovnik',rendi:'a1_boss-rendi',artyom:'a1_artyom',andreyB:'a1_boss-andrey',vv:'a1_boss-vv',
  ea:'e_boss',giena:'a1_giena',gienaB:'a1_giena',kashtan:'a1_boss-kashtan',mongol:'a1_mongol',mishaKhan:'a1_misha-khan'};
const A1H={golub:.09,lebed:.12};
const A1AR={'b2_arena-baza':'bs_arena','b2_arena-kachalka':'a1_ar-kachalka','b2_arena-otdelenie':'a1_ar-otdelenie','b2_arena-park':'a1_ar-park',
  'b2_arena-klub':'a1_ar-klub','b2_arena-kazino':'a1_ar-kazino','b2_arena-fizkab':'a1_ar-fizkab','b2_arena-savanna':'a1_arv-savanna','b2_arena-servernaya':'a1_arv-servernaya'};
let SHPA=.12;
const A1V={'b2_arena-baza':'a1_arv-baza','b2_arena-kachalka':'a1_arv-kachalka','b2_arena-otdelenie':'a1_arv-otdelenie','b2_arena-park':'a1_arv-park','b2_arena-klub':'a1_arv-klub','b2_arena-kazino':'a1_arv-kazino','b2_arena-fizkab':'a1_arv-fizkab','b2_arena-savanna':'a1_arv-savanna','b2_arena-servernaya':'a1_arv-servernaya'};
const arenaImg=k=>(W<H&&A1V[k])?A1V[k]:(A1AR[k]||k);
/* препятствия как в первой части: стоят на поле, мешают бегать, закрывают от выстрелов */
const OBS={'b2_arena-baza':['a1_o-sunduk','a1_o-banki','a1_o-shveika','a1_o-lavochka'],'b2_arena-kachalka':['a1_o-skamya','a1_o-ganteli'],'b2_arena-otdelenie':['a1_o-stol','a1_o-shkaf'],
  'b2_arena-park':['a1_o-mangal','a1_o-lavka'],'b2_arena-klub':['a1_o-barstol','a1_o-kolonka'],'b2_arena-kazino':['a1_o-slot','a1_o-stolik'],'b2_arena-fizkab':['a1_o-parta','a1_o-fizstol'],
  'b2_arena-savanna':['a1_o-parta','a1_o-lavka'],'b2_arena-servernaya':['a1_o-shkaf','a1_o-stol']};
function mkObs(G){ const a=field(), ks=G.cfg.obs||OBS[G.cfg.arena]; if(!ks||G.cfg.noObs) return [];
  return [[.15,.3],[.85,.36],[.2,.72],[.8,.8]].map(([px,py],i)=>({img:ks[i%ks.length],x:a.x+a.w*px,y:a.y+a.h*py,w:U()*(W<H?.115:.11),d:U()*(W<H?.05:.045)})); }
function pushOut(G,o,r){ for(const t of G.obs){ const dx=o.x-t.x, dy=o.y-t.y, ox=t.w/2+r-Math.abs(dx), oy=t.d/2+r*.5-Math.abs(dy);
  if(ox>0&&oy>0){ if(ox<oy) o.x+=dx>0?ox:-ox; else o.y+=dy>0?oy:-oy; } } }
function inCover(G,x,y){ for(const t of G.obs){ const i=img(t.img), sh=i?t.w*.95*i.naturalHeight/i.naturalWidth:t.w*.7;
  if(Math.abs(x-t.x)<t.w*.42&&y<t.y+t.d/2&&y>t.y+t.d/2-sh*.8) return true; } return false; } let HH=.14, BH=.21;   // рост героя/мелочи и босса, доля U
/* позы: -atk (атака), -hit (получил), -rage (босс в 3-й фазе); нет файла — базовый спрайт */
function pose(base,e,boss){ if(!base||!e) return base; const k=base; let s=null;
  if(e.hitT>0) s=k+'-hit'; else if(e.atkT>0||(boss&&e.dash)) s=k+'-atk'; else if(boss&&e.ph>=3&&!e.dead) s=k+'-rage';
  return s&&(POSES.has(s)||POSES3.has(s))&&img(s)?s:base; }
/* ── перчатка Андрея: рисуем столько карт, сколько у него реально ── */
const GLOVE={'a1_boss-andrey':[[3.1,18.2,-50],[10.1,13.5,-12],[18.5,13.5,0],[26.9,14.7,15],[32.9,18.2,35]],
  'a1_boss-andrey-atk':[[3.9,20.3,-55],[11.4,14.3,-15],[21,13.1,0],[30.2,15.3,20],[36.7,19.2,40]],
  'a1_boss-andrey-hit':[[2.5,19,-45],[8.7,16.2,-15],[14.8,15.4,0],[20.9,16.2,12],[26.4,17.9,30]]};
const CARDCOL={dvoyka:'#c23b2e',podhod:'#2f6fb5',protokol:'#3c8f4a',ogon:'#d9851c',ctrl:'#7a49b0'};
let gloveKey='';
function gloveBake(cards){
  const key=cards.join(','); if(key===gloveKey) return; gloveKey=key;
  const slot=[2,1,3,0,4];
  Object.keys(GLOVE).forEach(k=>{ const src=BOY+k+'.webp', im=new Image(); im.onload=()=>{
    const W0=im.naturalWidth, H0=im.naturalHeight, c=document.createElement('canvas'); c.width=W0; c.height=H0; const x=c.getContext('2d');
    x.drawImage(im,0,0); x.globalCompositeOperation='destination-over'; const ch=H0*.08, cw=ch*.64;
    cards.forEach((ck,i)=>{ const a=GLOVE[k][slot[i]]; if(!a) return; x.save(); x.translate(W0*a[0]/100,H0*a[1]/100+ch*.3); x.rotate(a[2]*Math.PI/180);
      x.fillStyle='#e8c25a'; x.strokeStyle='#6b4e12'; x.lineWidth=2; x.beginPath(); x.roundRect(-cw*.28,-ch*.78,cw*.5,ch*.2,3); x.fill(); x.stroke();
      x.fillStyle='rgba(255,255,255,.25)'; x.fillRect(-cw/2+2,-ch+2,cw*.35,ch-4);
      x.fillStyle=CARDCOL[ck]||'#999'; x.beginPath(); x.roundRect(-cw/2,-ch,cw,ch,4); x.fill();
      x.fillStyle='#111'; x.beginPath(); x.roundRect(-cw/2-3,-ch-3,cw+6,ch+6,6); x.fill();
      x.restore(); });
    try{ ART[k]=c.toDataURL('image/webp',.9); delete IMG[k]; document.querySelectorAll('img').forEach(e=>{ if(e.getAttribute('src')===src) e.src=ART[k]; }); }
    catch(_){ c.complete=true; c.naturalWidth=W0; c.naturalHeight=H0; IMG[k]=c; } }; im.src=src; });
}
function img(k){ if(!k) return null; if(!IMG[k]){ const i=new Image(); i.src=bp(k); IMG[k]=i; } const i=IMG[k]; return i.complete&&i.naturalWidth?i:null; }
const rnd=(a,b)=>a+Math.random()*(b-a), pick=a=>a[Math.floor(Math.random()*a.length)];
const sfxDart=()=>blip(520,.04,'square',.02), sfxPop=()=>blip(240,.08,'square',.04), sfxBig=()=>blip(90,.5,'sawtooth',.07);


function el(){ return $('#arc'); }
function fit(){ const r=Math.min(devicePixelRatio||1,2); W=cv.clientWidth; H=cv.clientHeight; cv.width=Math.round(W*r); cv.height=Math.round(H*r); cx.setTransform(r,0,0,r,0,0); HH=W<H?.135:.12; BH=W<H?.2:.18; }
addEventListener('resize',()=>{ if(A) fit(); });
/* низ: кнопки + полоса текста (реплики/надписи), поле боя заканчивается над ней */
const BTNH=()=>W<H?96:80, BANDH=()=>W<H?104:52;
const field=()=>{ const top=W<H?76:Math.max(70,H*.17), bot=BTNH()+BANDH()+6; return {x:W*.03,y:top,w:W*.94,h:H-top-bot}; };
const U=()=>Math.min(W,H*1.6);          // масштаб: от него размеры спрайтов и скорости

function say(G,who,t,ms){ voSay(who,t); G.say={who,t,ms:ms||2600}; const b=el().querySelector('.asay'); b.innerHTML='<span><b>'+who+':</b> '+t+'</span>'; b.classList.remove('on'); void b.offsetWidth; b.classList.add('on'); }
function flash(G,t,col){ if(G&&G._ph&&!G._phDone){ phaseBanner(G,G.boss,G._ph,t,col); return; } const f=el().querySelector('.aflash'), bd=el().querySelector('.aband'); f.textContent=t; f.style.color=col||'#fff6d8'; f.classList.remove('on'); void f.offsetWidth; f.classList.add('on');
  if(bd){ bd.classList.add('fl'); clearTimeout(flash.tm); flash.tm=setTimeout(()=>bd.classList.remove('fl'),1400); } }
function phaseBanner(G,b,ph,t,col){ G._phDone=1; const e=el(), o=document.createElement('div'); o.className='aphase';
  const k=(POSES.has(b.img+'-rage')||POSES3.has(b.img+'-rage'))?b.img+'-rage':b.img;
  o.innerHTML='<img src="'+bp(k)+'" alt=""><div><small>Фаза '+['','I','II','III'][ph]+' из III</small><b>'+t+'</b></div>';
  o.style.setProperty('--c',col||'#ff8a70'); e.appendChild(o); setTimeout(()=>o.remove(),2000); }
function pop(G,x,y,t,col){ G.pops.push({x,y,t,col:col||'#fff6d8',life:1}); }
function boom(G,x,y){ G.booms.push({x,y,t:0}); G.shake=12; sfxBig(); }

/* ── урон ── */
function hurtFoe(G,f,d){ if(f.hp<=0||f.inv) return; f.hp-=d; f.flash=.12; if(!(f.hitCd>0)){ f.hitT=.25; f.hitCd=.6; } if(f.hp<=0){ f.dead=.4; G.kills++; sfxPop(); if(f.onDie) f.onDie(G,f);
    if(G.me.hp<G.me.max&&Math.random()<(G.cfg._losses?.18:.12)) G.picks.push({x:f.x,y:f.y,t:7}); } }
function hitAll(G,d,bossPart){ G.foes.forEach(f=>hurtFoe(G,f,d)); if(bossPart) hitBoss(G,bossPart); G.shake=8; }
function hitBoss(G,part){ const b=G.boss; if(!b||b.hp<=0||b.away) return; const d=b.max*part; b.hp-=d; b.flash=.2; b.hitT=.35; b.hitCd=1; pop(G,b.x,b.y-b.h*.7,'-'+Math.round(part*100)+'%','#ffe066'); }
function stunAll(G,s){ G.foes.forEach(f=>f.stun=s); if(G.boss) G.boss.stun=s; G.bullets=[]; }
function heal(G,n){ G.me.hp=Math.min(G.me.max,G.me.hp+n); pop(G,G.me.x,G.me.y-G.me.h,'+'+n,'#9fe060'); hud(G); }
function hurt(G,n,force){ const me=G.me; if(!force&&(me.inv>0||me.shield>0)) return; me.hp-=n; me.inv=1.1; me.hitT=.45; G.shake=10; sfxHit(); haptic();
  pop(G,me.x,me.y-me.h,G.cfg.ouch?pick(G.cfg.ouch):'-'+n,'#ff8a70');
  if(G.cfg.burn&&me.hp>0){ const was=me.burn>0; me.burn=4; if(!was){ const L=G.cfg.burn[me.id]||G.cfg.burn.any; if(L&&!(G.say&&G.say.ms>0&&G.burnSaid>G.t-6)){ G.burnSaid=G.t; say(G,me.n,pick(L)); } } }
  hud(G); if(me.hp<=0) end(G,false); }

/* ── HUD ── */
function hud(G){
  const e=el(); const hp=e.querySelector('.ahp'); hp.innerHTML='';
  for(let i=0;i<G.me.max;i++){ const s=document.createElement('i'); if(i>=G.me.hp) s.className='off'; hp.appendChild(s); }
  const bb=e.querySelector('.aboss'); if(G.boss&&!G.boss.gone){ const b=G.boss, p=Math.max(0,b.hp/b.max*100); bb.style.display='';
    if(bb.dataset.k!==b.key){ bb.dataset.k=b.key; bb.querySelector('b').textContent=b.n; const im=bb.querySelector('img'); im.src=bp(b.img); }
    bb.querySelector('i').style.width=p+'%'; G.trail=G.trail==null?p:G.trail; bb.querySelector('em').style.width=G.trail+'%';
    bb.querySelector('s').textContent=['','I','II','III'][b.ph]||''; bb.className='aboss ph'+b.ph+(b.inv>0?' inv':''); }
  else bb.style.display='none';
}
/* ── герои серии 3: на поле двое, кнопка переключения крутит всю команду по кругу ── */
const HERO={
  pasha:{n:'Паша',img:'a3_pasha',atk:'Шрифт',proj:'let',dmg:2,fireCd:.42,need:24},
  andrey:{n:'Андрей',img:'a3_andrey',atk:'Фишки',proj:'img',pimg:'pr-fishka',dmg:1.6,fireCd:.36,need:22,bounce:2,ult:'Ставка',uico:'ui3_ult-stavka'},
  danya:{n:'Даня',img:'a3_danya',atk:'Шприц',proj:'shp',dmg:1,fireCd:.3,need:26,ult:'Укол',uico:'a3_danya-atk'},
  seryoga:{n:'Серёга',img:'a3_seryoga',atk:'Автомат',proj:'bul',dmg:.7,fireCd:.15,need:28,ult:'Дуршлаг',uico:'a3_seryoga-atk'},
  misha:{n:'Миша',img:'a3_misha',atk:'Кредитки',proj:'img',pimg:'b2_ic-kreditka',dmg:1.3,fireCd:.32,need:26,ult:'Конница',uico:'a3_misha-atk'},
  senya:{n:'Сеня',img:'a3_senya',atk:'Блесна',proj:'img',pimg:'pr-sudak',dmg:1.5,fireCd:.38,need:24,ult:'Купюры',uico:'a3_senya-atk'},
  artyom:{n:'Артём',img:'a3_artyom',atk:'Судак',proj:'img',pimg:'pr-sudak',dmg:1.4,fireCd:.36,need:24,ult:'Минус аура',uico:'a3_artyom-atk'}
};
const GLYPHS='ПОХУЙ'; /* буквы Паши всегда по порядку */
function mkHero(G,id,x,y,hp){ const d=HERO[id]; let need=d.need; if(G&&G.cfg&&G.cfg.ultK) need=Math.round(need*G.cfg.ultK); if(G&&G.cfg&&G.cfg.ultKid&&G.cfg.ultKid[id]) need=Math.round(need*G.cfg.ultKid[id]);
  return {id,n:d.n,img:d.img,x,y,h:U()*HH,hp,max:hp,cd:.5,inv:0,shield:0,rage:0,face:1,ultC:0,need}; }
function heroOf(G,id){ G.hset=G.hset||{}; if(!G.hset[id]){ const a=field(); G.hset[id]=mkHero(G,id,a.x+a.w*.5,a.y+a.h*.86,G.me?G.me.max:6); } return G.hset[id]; }
function icon(k){ return k==='bs_shpric'?(ART.bs_shpric||BOY+'b2_ic-ukol.webp'):bp(k); }
function mkBtns(G){
  const box=el().querySelector('.abtns'); box.innerHTML=''; G.btns=[]; G.firing=false;
  const add=(o)=>{ const b=document.createElement('button'); b.className='abtn '+(o.cls||''); b.innerHTML='<img alt=""><span></span><em></em>';
    box.appendChild(b); o.el=b; G.btns.push(o); return o; };
  const sw0=add({k:'sw',cls:'sw'}); const ult0=add({k:'ult',cls:'ult'});
  const fire=add({k:'fire',cls:'fire'});
  fire.el.onpointerdown=e=>{ e.preventDefault(); e.stopPropagation(); if(A!==G||G.over) return; G.firing=true; fire.el.classList.add('hold'); try{ fire.el.setPointerCapture(e.pointerId); }catch(_){} };
  fire.el.onpointerup=fire.el.onpointercancel=fire.el.onlostpointercapture=()=>{ G.firing=false; fire.el.classList.remove('hold'); };
  ult0.el.onpointerdown=e=>{ e.preventDefault(); e.stopPropagation(); useUlt(G); };
  sw0.el.onpointerdown=e=>{ e.preventDefault(); e.stopPropagation(); swap(G); };
  if(G.cfg.cert){ const c=document.createElement('button'); c.className='acert'; c.innerHTML='<img alt="" src="'+bp('ui3_ult-vydelit')+'"><span>Выделить всё</span>'; el().appendChild(c); G.certEl=c;
    c.onpointerdown=e=>{ e.preventDefault(); e.stopPropagation(); certUse(G); }; }
  btnLabels(G);
}
function certUse(G){ if(!A||A!==G||G.pause||G.over||G.certUsed) return; G.certUsed=1; if(G.certEl) G.certEl.classList.add('used'); sfxBig();
  G.selAll=1.1; flash(G,'ВЫДЕЛИТЬ ВСЁ → DELETE','#5aa8ff'); say(G,'Паша','Ctrl+A. Delete. Сертификат не говно.');
  setTimeout(()=>{ if(A!==G) return; G.foes.forEach(f=>{ if(f.hp>0){ f.hp=0; f.dead=.4; G.kills++; } }); G.bullets=[]; hitBoss(G,.1); },700); }
function ultName(G,h){ if(h.id==='pasha') return pohuy(G)?'Похуй':'Подушка'; return HERO[h.id].ult; }
function ultIco(G,h){ if(h.id==='pasha') return pohuy(G)?'ui3_ult-pohuy':'ui3_ult-podushka'; return HERO[h.id].uico; }
function btnLabels(G){ const me=G.me, d=HERO[me.id], o=nextHero(G);
  G.btns.forEach(b=>{ const im=b.el.querySelector('img'), sp=b.el.querySelector('span');
    if(b.k==='fire'){ im.src=d.proj==='shp'?icon('bs_shpric'):d.proj==='let'?icon('a1_o-font'):icon(d.pimg||d.img); sp.textContent=d.atk; b.el.classList.toggle('pasha',d.proj==='let'); }
    if(b.k==='ult'){ im.src=icon(ultIco(G,me)); sp.textContent=ultName(G,me); }
    if(b.k==='sw'){ b.el.classList.toggle('off',!o); if(o){ im.src=icon(HERO[o].img); sp.textContent=HERO[o].n; } } }); }
const pohuy=G=>!!(G.cfg.pohuy||G.pohuy);
/* кто выйдет следующим по кнопке переключения */
function nextHero(G){ const R=G.roster||[]; if(!G.mate&&R.length<2) return null; if(R.length<=2) return G.mate?G.mate.id:null;
  const i=R.indexOf(G.me.id); return R[(i+1)%R.length]; }
function swap(G){ if(!A||A!==G||G.pause||G.over) return; if(G.swapCd>0) return; const nx=nextHero(G); if(!nx) return; G.swapCd=.4;
  const o=G.me; let n;
  if(G.mate&&nx===G.mate.id){ n=G.mate; }
  else { n=heroOf(G,nx); const m=G.mate||o; n.x=m.x; n.y=m.y; if(G.mate&&G.mate!==o) G.booms.push({x:G.mate.x,y:G.mate.y-G.mate.h*.3,t:0,s:.35,dust:1}); }
  ['hp','max','inv','shield','slow'].forEach(k=>n[k]=o[k]); G.me=n; G.mate=o; o.moving=0;
  sfxPick(); pop(G,n.x,n.y-n.h-6,n.n.toUpperCase(),'#f0c860'); btnLabels(G); }
function addMate(G,id,line){ const a=field(), h=heroOf(G,id); h.x=a.x+a.w*.85; h.y=a.y+a.h*.75; ['hp','max'].forEach(k=>h[k]=G.me[k]); G.mate=h;
  if(!G.roster.includes(id)) G.roster.push(id); G.booms.push({x:h.x,y:h.y-h.h*.3,t:0,s:.6}); sfxBig(); btnLabels(G); if(line) say(G,h.n,line); }
function useUlt(G){ if(!A||A!==G||G.pause||G.over) return; const me=G.me; if(me.ultC<me.need) return; me.ultC=0; sfxBig(); me.atkT=.5; const mt=G.mate;
  const id=me.id;
  if(id==='danya'){ me.rage=4; flash(G,'УКОЛ В ЖОПУ','#9fe060'); say(G,'Даня','Укол в жопу! Всем! Без очереди!'); }
  else if(id==='pasha'&&!pohuy(G)){ me.shield=4; if(mt) mt.shield=4; stunAll(G,1.5); flash(G,'ПОДУШКА','#a0d2ff'); say(G,'Паша',pick(['Ложись на подушку. Мне похуй, а тебе полезно.','Подушка Дани. Он бы не одобрил. Похуй.'])); }
  else if(id==='pasha'){ const r=Math.random(); flash(G,'ПОХУЙ','#ff7ac8');
    if(r<.34){ me.shield=3; if(mt) mt.shield=3; say(G,'Паша','Похуй. Но щит держи.'); } else if(r<.67){ hitAll(G,5,.06); say(G,'Паша','Похуй. *пинает всех*'); } else { stunAll(G,2.5); say(G,'Паша','Мне похуй. Им, оказывается, тоже.'); } }
  else if(id==='andrey'){ const r=Math.random(); const t=G.cfg.stavkaLuck||0;
    if(r<.45+t){ G.crit=5; flash(G,'СТАВКА: КРАСНОЕ ×3','#ff4a3a'); say(G,'Андрей','Красное! Всё на красное! Урон втрое, сука!'); }
    else if(r<.8+t*.5){ me.shield=3.5; if(mt) mt.shield=3.5; flash(G,'СТАВКА: ДЖЕКПОТ','#f0c860'); hitAll(G,3,.03); say(G,'Андрей','Джекпот! Щиты всем, бабки в шоке!'); }
    else { flash(G,'СТАВКА: ЗЕРО','#9a9a9a'); me.inv=0; hurt(G,1,true); say(G,'Андрей','Зеро. Сука. Казино всегда побеждает. Даже меня.'); } }
  else if(id==='seryoga'){ let best=null,bd=1e9; G.foes.concat(G.boss&&!G.boss.away&&G.boss.hp>0?[G.boss]:[]).forEach(f=>{ if(f.hp<=0) return; const d=Math.hypot(f.x-me.x,f.y-me.y); if(d<bd){ bd=d; best=f; } });
    const x=best?best.x:me.x, y=best?best.y:me.y-U()*.2; boom(G,x,y); G.foes.forEach(f=>{ if(Math.hypot(f.x-x,f.y-y)<U()*.22) hurtFoe(G,f,7); }); if(G.boss&&Math.hypot(G.boss.x-x,G.boss.y-y)<U()*.3) hitBoss(G,.07);
    flash(G,'ГРАНАТА-ДУРШЛАГ','#9cc06a'); say(G,'Серёга',pick(['Ложись, нахуй! Дуршлаг пошёл!','Граната! Из макарон, но граната!'])); }
  else if(id==='misha'){ hitAll(G,6,.06); G.konnica=1.2; flash(G,'КОННИЦА','#d9b05a'); say(G,'Миша',pick(['Монголы! Долги собрать! Всех!','Кредит закрыт! Копытом!'])); }
  else if(id==='senya'){ stunAll(G,3); heal(G,1); G.kupyury=2; flash(G,'ДОЖДЬ ИЗ КУПЮР','#9fe060'); say(G,'Сеня',pick(['Налетай! Купюры фальшивые, но вы не поймёте!','Дивиденды! Всем! Не трогайте только Пашу.'])); }
  else if(id==='artyom'){ stunAll(G,2); hitBoss(G,.04); flash(G,'МИНУС АУРА','#ff7ac8'); say(G,'Артём','Минус аура. Всем. Даже бобру.'); }
  if(G.cfg.onUlt) G.cfg.onUlt(G,me); }

function ultCharge(G,h,n){ if(h.rage>0) return; const was=h.ultC>=h.need; h.ultC=Math.min(h.need,h.ultC+n);
  if(!was&&h.ultC>=h.need&&h===G.me){ pop(G,h.x,h.y-h.h-14,'УЛЬТА ГОТОВА','#f0c860'); blip(660,.08,'square',.04); setTimeout(()=>blip(990,.1,'square',.04),80); haptic(); } }
function btnTick(G,dt){ if(G.swapCd>0) G.swapCd-=dt;
  G.btns.forEach(o=>{ let p=1;
    if(o.k==='ult'){ p=G.me.rage>0?1:G.me.ultC/G.me.need; }
    else if(o.k==='sw'){ p=G.swapCd>0?0:1; }
    o.el.style.setProperty('--p',(p*100).toFixed(1)+'%'); o.el.classList.toggle('rdy',o.k==='ult'&&p>=1&&!(G.me.rage>0)); });
}

/* ── враги ── */
function mkFoe(G,key,x,y){
  const d=FOES[key]||{}; const ar=G.cfg.add&&G.cfg.add[key]||{};
  const f={key,n:ar.n||d.n||key,img:ar.img||A1[key]||d.img||'b2_e-'+key,x,y,h:U()*(ar.h?ar.h*(W<H?.75:.7):(A1H[key]||HH)),hp:(ar.hp||3)*1.4*(G.cfg.foeHp||1),spd:U()*(ar.spd||.09),
    shoot:ar.shoot||0,tcd:rnd(1,2.5),dmg:1,flash:0,stun:0,t:rnd(0,6),kind:ar.kind||'walk',onTouch:ar.onTouch,onDie:ar.onDie,bul:ar.bul,tint:ar.tint};
  f.max=f.hp; f.spawn=.35; G.foes.push(f); G.booms.push({x,y:y-f.h*.3,t:0,s:.35,dust:1}); return f;
}
function edge(G){ const a=field(), s=Math.floor(Math.random()*3);
  if(s===0) return [a.x+10,rnd(a.y+a.h*.2,a.y+a.h)]; if(s===1) return [a.x+a.w-10,rnd(a.y+a.h*.2,a.y+a.h)]; return [rnd(a.x,a.x+a.w),a.y+10]; }
function spawnWave(G){
  const w=(G.cfg.waves||[])[G.wave]; if(!w) return false;
  for(let i=0;i<w.n;i++){ const k=pick(w.keys||G.cfg.adds); const [x,y]=edge(G); setTimeout(()=>{ if(A===G&&!G.over) mkFoe(G,k,x,y); },i*450); }
  G.waveLeft=w.n; flash(G,w.t||('ВОЛНА '+(G.wave+1)));
  if(w.say) say(G,w.say[0],w.say[1]);
  if(w.on) w.on(G);
  G.wave++; return true;
}

/* ── пули ── */
function shot(G,x,y,ang,spd,o){ G.bullets.push(Object.assign({x,y,vx:Math.cos(ang)*spd,vy:Math.sin(ang)*spd,r:U()*.016,col:'#ffcf6a',rot:0,life:6},o||{})); }
function aimAt(G,x,y){ return Math.atan2(G.me.y-G.me.h*.4-y,G.me.x-x); }

/* ── босс ── */
function mkBoss(G){
  const c=G.cfg, d=FOES[c.boss]||{}; const a=field();
  const b={key:c.boss,n:c.bossName||d.n||'Босс',img:c.bossImg||A1[c.boss]||d.img,x:a.x+a.w*.5,y:a.y+a.h*.38,h:U()*BH,max:(c.bossHpU||120)*1.9*1.2*(c.bossHp||1),
    cd:2,ph:1,flash:0,stun:0,tx:a.x+a.w*.5,ty:a.y+a.h*.38,taunt:4,away:0,cnt:0};
  b.hp=b.max*(c.bossStart||1); G.boss=b; flash(G,b.n.toUpperCase(),'#ff8a70'); sfxBig(); hud(G);
  if(c.onBoss) c.onBoss(G,b);
}
function bossAttack(G,b){
  const pats=(G.cfg.pats&&G.cfg.pats[b.ph-1])||G.cfg.pats&&G.cfg.pats[0]||['aim','ring'];
  b.atkT=.5; const p=b.next||pick(pats); const bx=b.x, by=b.y-b.h*.5, sp=U()*.32*(1+.12*(b.ph-1)), bo=G.cfg.bul||{};
  if(p==='aim'){ const a=aimAt(G,bx,by); [-.22,0,.22].forEach(d=>shot(G,bx,by,a+d,sp,bo)); }
  else if(p==='ring'){ const n=10+b.ph*2, o=rnd(0,1); for(let i=0;i<n;i++) shot(G,bx,by,o+i/n*Math.PI*2,sp*.8,bo); }
  else if(p==='burst'){ const a=aimAt(G,bx,by); for(let i=0;i<5;i++) setTimeout(()=>{ if(A===G&&!G.over&&!b.stun) shot(G,b.x,b.y-b.h*.5,aimAt(G,b.x,b.y-b.h*.5),sp*1.1,bo); },i*140); }
  else if(p==='rain'){ const a=field(); for(let i=0;i<5+b.ph;i++){ const x=i===0?G.me.x:rnd(a.x+30,a.x+a.w-30), y=i===0?G.me.y:rnd(a.y+a.h*.3,a.y+a.h-20);
      G.marks.push({x,y,t:1.1,r:U()*.05,o:G.cfg.rainBul||bo}); } }
  else if(p==='dash'){ b.dash={t:.75,ang:aimAt(G,b.x,b.y-b.h*.4),go:0}; }
  else if(p==='summon'){ for(let i=0;i<2;i++){ const [x,y]=edge(G); mkFoe(G,pick(G.cfg.adds),x,y); } }
  else if(p==='fire'){ const a=field(); for(let i=0;i<2;i++) G.fires.push({x:i?G.me.x:rnd(a.x+60,a.x+a.w-60),y:i?G.me.y:rnd(a.y+a.h*.3,a.y+a.h-30),r:U()*.07,t:0,life:7}); }
  if(G.cfg.onAttack) G.cfg.onAttack(G,b,p);
  b.cd=Math.max(.9,(G.cfg.bossCd||2.2)-.35*(b.ph-1))*rnd(.85,1.15);
}
function bossTick(G,dt){
  const b=G.boss; if(!b||b.gone) return;
  if(b.flash>0) b.flash-=dt;
  if(b.hp<=0&&!b.dead&&G.cfg.stages&&(G.stI||0)<G.cfg.stages.length-1){ b.dead=1; b.gone=1; G.bullets=[]; G.marks=[]; G.fires=[]; G.foes.forEach(f=>f.hp=0); boom(G,b.x,b.y-b.h*.4); G.shake=14; sfxBig(); haptic();
    G.stI=(G.stI||0)+1; const st=G.cfg.stages[G.stI]; Object.assign(G.cfg,st); flash(G,st.stageT||'СЛЕДУЮЩИЙ','#ff8a70');
    setTimeout(()=>{ if(A!==G||G.over) return; G.boss=null; mkBoss(G); if(st.say) say(G,st.say[0],st.say[1]); if(st.onStage) st.onStage(G); },1500); return; }
  if(b.hp<=0){ if(!b.dead){ b.dead=1; G.bullets=[]; G.marks=[]; G.foes.forEach(f=>f.hp=0); el().querySelectorAll('.aphase').forEach(x=>x.remove()); boom(G,b.x,b.y-b.h*.4); G.ko=1.4; G.slow=1.2; haptic(); flash(G,G.cfg.winFlash||'НОКАУТ','#9fe060'); setTimeout(()=>end(G,true),1900); } return; }
  const endAt=G.cfg.endAt||0; if(endAt&&b.hp<=b.max*endAt){ b.hp=b.max*endAt; if(!b.dead){ b.dead=1; G.bullets=[]; G.marks=[]; G.ko=1.4; G.slow=1.2; flash(G,G.cfg.winFlash||'ЗВОНОК','#9fc2d8'); setTimeout(()=>end(G,true),1900); } return; }
  const ph=b.hp<=b.max*.33?3:b.hp<=b.max*.66?2:1;
  if(ph!==b.ph){ b.ph=ph; G.bullets=[]; G.marks=[]; b.inv=1.8; b.next=null; b.cd=Math.max(b.cd,2); G.slow=.7; G.shake=16; sfxBig(); haptic();
    G.foes.forEach(f=>{ if(f.hp>0) f.stun=1.2; });
    G._ph=ph; G._phDone=0; if(G.cfg.onPhase){ G.cfg.onPhase(G,b,ph); } if(!G._phDone) phaseBanner(G,b,ph,'ФАЗА '+['','I','II','III'][ph]); G._ph=0; }
  if(b.inv>0) b.inv-=dt;
  if(b.away){ return; }
  if(b.stun>0){ b.stun-=dt; return; }
  const a=field();
  if(b.dash){ const d=b.dash; d.t-=dt;
    if(d.t<=0){ const s=U()*1.4; b.x+=Math.cos(d.ang)*s*dt; b.y+=Math.sin(d.ang)*s*dt; d.go+=dt;
      if(Math.hypot(G.me.x-b.x,G.me.y-b.y)<b.h*.35) hurt(G,1);
      if(d.go>.55||b.x<a.x||b.x>a.x+a.w||b.y<a.y+a.h*.2||b.y>a.y+a.h){ b.dash=null; b.x=Math.max(a.x+b.h*.3,Math.min(a.x+a.w-b.h*.3,b.x)); b.y=Math.max(a.y+a.h*.25,Math.min(a.y+a.h,b.y)); } }
    return; }
  if(Math.hypot(b.tx-b.x,b.ty-b.y)<10){ b.tx=rnd(a.x+a.w*.15,a.x+a.w*.85); b.ty=rnd(a.y+a.h*.42,a.y+a.h*.72); }
  const ang=Math.atan2(b.ty-b.y,b.tx-b.x), sp=U()*.07*(1+.2*(b.ph-1)); b.x+=Math.cos(ang)*sp*dt; b.y+=Math.sin(ang)*sp*dt; if(!b.dash) pushOut(G,b,b.h*.14);
  if(Math.hypot(G.me.x-b.x,G.me.y-b.y)<b.h*.3) hurt(G,1);
  b.cd-=dt*(G.cfg.bossSpeed||1); if(b.cd<=.5&&!b.next){ const pats=(G.cfg.pats&&G.cfg.pats[b.ph-1])||G.cfg.pats&&G.cfg.pats[0]||['aim','ring']; b.next=pick(pats); blip(700,.05,'square',.02); }
  if(b.cd<=0){ bossAttack(G,b); b.next=null; }
  b.taunt-=dt; if(b.taunt<=0){ b.taunt=rnd(7,10); const t=G.cfg.taunts||(FOES[b.key]&&FOES[b.key].taunts); if(t&&t.length) say(G,b.n,pick(t)); }
}

/* ── шаг ── */
function step(G,dt){
  const me=G.me, a=field();
  G.t+=dt; if(G.shake>0) G.shake=Math.max(0,G.shake-dt*30);
  [me,G.boss].concat(G.foes).forEach(e=>{ if(!e) return; if(e.atkT>0) e.atkT-=dt; if(e.hitT>0) e.hitT-=dt; if(e.hitCd>0) e.hitCd-=dt; });
  if(me.inv>0) me.inv-=dt; if(me.burn>0) me.burn-=dt; if(G.mate&&G.mate.burn>0) G.mate.burn-=dt; if(G.crit>0) G.crit-=dt; if(G.selAll>0) G.selAll-=dt; if(G.konnica>0) G.konnica-=dt; if(G.kupyury>0) G.kupyury-=dt; if(me.shield>0) me.shield-=dt; if(me.rage>0) me.rage-=dt; if(me.slow>0) me.slow-=dt;
  /* движение */
  let dx=G.stick.dx, dy=G.stick.dy; const K=G.keys;
  if(K.ArrowLeft||K.KeyA) dx=-1; if(K.ArrowRight||K.KeyD) dx=1; if(K.ArrowUp||K.KeyW) dy=-1; if(K.ArrowDown||K.KeyS) dy=1;
  const m=Math.hypot(dx,dy); const spd=U()*.42*(G.cfg.spdK||1)*(me.slow>0?.5:1)*(me.burn>0?1.35:1)*(G.law&&G.law.k==='run'?1.4:1);
  if(m>0){ const k=Math.min(1,m); me.x+=dx/m*k*spd*dt; me.y+=dy/m*k*spd*dt; if(Math.abs(dx)>.15) me.face=dx>0?1:-1; me.moving=1; } else me.moving=0;
  me.x=Math.max(a.x+me.h*.3,Math.min(a.x+a.w-me.h*.3,me.x)); me.y=Math.max(a.y+me.h*.6,Math.min(a.y+a.h,me.y)); pushOut(G,me,me.h*.16);
  /* атака: держишь кнопку — активный герой стреляет в ближайшего; второй идёт следом и иногда помогает */
  const noFire=G.law&&G.law.k==='nofire';
  const shoot=(h,force,slow)=>{ h.cd-=dt; if(h.cd>0||noFire||!force) return;
    const targets=G.foes.filter(f=>f.hp>0&&!f.inv).concat(G.boss&&!G.boss.gone&&!G.boss.away&&G.boss.hp>0?[G.boss]:[]);
    let best=null,bd=1e9; targets.forEach(t=>{ const d=Math.hypot(t.x-h.x,t.y-h.y); if(d<bd){ bd=d; best=t; } }); if(!best) return;
    const d=HERO[h.id], ang=Math.atan2(best.y-best.h*.45-(h.y-h.h*.55),best.x-h.x), n=h.rage>0?2:1, isP=d.proj==='let';
    for(let i=0;i<n;i++){ const a2=ang+(i-(n-1)/2)*.18+(d.proj==='bul'?rnd(-.08,.08):0), sp=U()*(isP?.75:d.proj==='bul'?1.1:.9);
      let g=''; if(isP){ g=GLYPHS[(G.gi=((G.gi==null?-1:G.gi)+1))%GLYPHS.length]; if(G.cfg.glyphs) g=G.cfg.glyphs(G,g); }
      G.darts.push({x:h.x,y:h.y-h.h*.55,vx:Math.cos(a2)*sp,vy:Math.sin(a2)*sp,ang:a2,who:h,kind:isP?'let':d.proj,pimg:d.pimg,g,dmg:d.dmg*(G.cfg.dmgK||1)*((G.cfg.dmgKid||{})[h.id]||1)*(isP&&G.cfg.letK?G.cfg.letK:1),bounce:d.bounce||0,spin:0}); }
    h.cd=(h.rage>0?.16:(d.fireCd*(G.cfg.fireK||1)))*(slow||1); h.atkT=.13; h.face=Math.cos(ang)>0?1:-1; if(!slow) sfxDart(); };
  shoot(me,G.firing||G.keys.Space||G.keys.KeyJ);
  if(G.mate){ const o=G.mate; [o].forEach(e=>{ if(e.atkT>0) e.atkT-=dt; if(e.hitT>0) e.hitT-=dt; if(e.shield>0) e.shield-=dt; if(e.rage>0) e.rage-=dt; });
    const tx=me.x+(me.x>a.x+a.w*.5?-1:1)*me.h*.9, ty=me.y-me.h*.08, d=Math.hypot(tx-o.x,ty-o.y);
    if(d>4){ const k=Math.min(d,U()*.38*dt*(d>me.h?1.4:1)); o.x+=(tx-o.x)/d*k; o.y+=(ty-o.y)/d*k; o.moving=1; } else o.moving=0;
    o.x=Math.max(a.x+o.h*.3,Math.min(a.x+a.w-o.h*.3,o.x)); o.y=Math.max(a.y+o.h*.6,Math.min(a.y+a.h,o.y)); pushOut(G,o,o.h*.16);
    shoot(o,true,1.6); }
  /* законы */
  if(G.law){ G.law.t-=dt; const L=G.law;
    if(L.k==='stand'&&me.moving){ L.bad+=dt; if(L.bad>.9){ L.bad=0; hurt(G,1); pop(G,me.x,me.y-me.h*1.1,'НАРУШЕНИЕ','#ff8a70'); } }
    if(L.k==='move'&&!me.moving){ L.bad+=dt; if(L.bad>1.2){ L.bad=0; hurt(G,1); pop(G,me.x,me.y-me.h*1.1,'СТОЯТЬ ЗАПРЕЩЕНО','#ff8a70'); } }
    if(L.t<=0){ G.law=null; el().querySelector('.alaw').classList.remove('on'); } }
  /* шприцы */
  G.darts.forEach(s=>{ s.x+=s.vx*dt; s.y+=s.vy*dt;
    if(s.bounce>0){ if(s.x<a.x||s.x>a.x+a.w){ s.vx=-s.vx; s.bounce--; s.x=Math.max(a.x,Math.min(a.x+a.w,s.x)); s.ang=Math.atan2(s.vy,s.vx); } else if(s.y<a.y||s.y>a.y+a.h){ s.vy=-s.vy; s.bounce--; s.y=Math.max(a.y,Math.min(a.y+a.h,s.y)); s.ang=Math.atan2(s.vy,s.vx); } }
    if(s.x<0||s.x>W||s.y<0||s.y>H) s.dead=1;
    if(!s.dead&&inCover(G,s.x,s.y)){ s.dead=1; s.cov=1; G.pops.push({x:s.x,y:s.y,t:'дзынь',col:'#c8c0a8',life:.5}); return; }
    if(s.dead) return;
    const ck=G.crit>0?3:1;
    for(const f of G.foes){ if(f.hp>0&&!f.inv&&Math.abs(s.x-f.x)<f.h*.36&&s.y>f.y-f.h*.9&&s.y<f.y){ hurtFoe(G,f,(s.dmg||1)*ck); s.dead=1; G.hits++; break; } }
    const b=G.boss; if(!s.dead&&b&&!b.gone&&!b.away&&b.hp>0&&Math.abs(s.x-b.x)<b.h*.3&&s.y>b.y-b.h*.9&&s.y<b.y){
      s.dead=1; if(b.inv>0){ G.pops.push({x:s.x,y:s.y,t:'дзынь',col:'#c8c0a8',life:.5}); return; } if(G.cfg.bossHitOk&&!G.cfg.bossHitOk(G,b,s)){ G.pops.push({x:s.x,y:s.y,t:G.cfg.bossNoHit||'дзынь',col:'#c8c0a8',life:.5}); return; } const dm=(G.cfg.bossMul||1)*(b.stun>0?2:1)*(s.dmg||1)*ck*(b.vuln||1); b.hp-=dm; b.flash=.08; if(!(b.hitCd>0)&&!(b.atkT>0)){ b.hitT=.2; b.hitCd=1.1; } G.hits++; if(G.cfg.onBossHit) G.cfg.onBossHit(G,b); }
    if(s.dead&&!s.cov&&s.who) ultCharge(G,s.who,s.who===G.me?1:.5); if(s.kind==='let') s.spin+=dt*9; });
  G.darts=G.darts.filter(s=>!s.dead);
  /* враги */
  G.foes.forEach(f=>{ f.t+=dt; if(f.flash>0) f.flash-=dt;
    if(f.hp<=0){ f.dead-=dt; return; }
    if(f.stun>0){ f.stun-=dt; return; }
    const ang=Math.atan2(me.y-f.y,me.x-f.x), d=Math.hypot(me.x-f.x,me.y-f.y);
    let sp=f.spd; if(f.kind==='zig') sp*=1.5; if(f.kind==='keep'&&d<U()*.35) sp=-f.spd*.6;
    const wob=f.kind==='zig'?Math.sin(f.t*6)*.9:0;
    f.x+=Math.cos(ang+wob)*sp*dt; f.y+=Math.sin(ang+wob)*sp*dt; f.face=me.x>f.x?1:-1;
    f.x=Math.max(a.x,Math.min(a.x+a.w,f.x)); f.y=Math.max(a.y+f.h*.5,Math.min(a.y+a.h,f.y)); pushOut(G,f,f.h*.16);
    if(d<(f.h+me.h)*.7&&!f.shoot) f.atkT=.2;
    if(d<(f.h+me.h)*.22){ if(f.onTouch) f.onTouch(G,f); else hurt(G,1); }
    if(f.shoot){ f.tcd-=dt; if(f.tcd<=0){ f.tcd=f.shoot*rnd(.8,1.3); f.atkT=.35; shot(G,f.x,f.y-f.h*.6,aimAt(G,f.x,f.y-f.h*.6),U()*.26,f.bul||G.cfg.addBul||{}); } } });
  G.foes=G.foes.filter(f=>f.hp>0||f.dead>0);
  /* пули */
  G.bullets.forEach(b=>{ b.x+=b.vx*dt; b.y+=b.vy*dt; b.rot+=dt*8; b.life-=dt;
    if(b.x<-40||b.x>W+40||b.y<-40||b.y>H+40||b.life<=0) b.dead=1;
    if(!b.dead&&!b.over&&inCover(G,b.x,b.y)) b.dead=1;
    if(!b.dead&&Math.hypot(b.x-me.x,b.y-(me.y-me.h*.45))<b.r+me.h*.17){ b.dead=1; hurt(G,1); } });
  G.bullets=G.bullets.filter(b=>!b.dead);
  /* метки «сверху падает» */
  G.marks.forEach(m=>{ m.t-=dt; if(m.t<=0&&!m.done){ m.done=1; if(Math.hypot(me.x-m.x,me.y-m.y)<m.r*1.1) hurt(G,1); G.booms.push({x:m.x,y:m.y,t:0,s:.5}); } });
  G.marks=G.marks.filter(m=>!m.done);
  /* огонь */
  G.fires.forEach(f=>{ f.t+=dt; if(f.t>f.life) f.dead=1; if(f.t>.6&&Math.hypot(me.x-f.x,(me.y-f.y)*1.6)<f.r) hurt(G,1); });
  G.fires=G.fires.filter(f=>!f.dead);
  /* конница */
  G.booms.forEach(b=>b.t+=dt); G.booms=G.booms.filter(b=>b.t<.6);
  G.pops.forEach(p=>{ p.life-=dt*.9; p.y-=dt*40; }); G.pops=G.pops.filter(p=>p.life>0);
  if(G.cfg.onTick) G.cfg.onTick(G,dt);
  bossTick(G,dt);
  /* выживание: держись, пока не дойдёт полоска */
  if(G.cfg.survive){ G.surv=(G.surv||0)+dt; const k=Math.min(1,G.surv/G.cfg.survive); let sv=el().querySelector('.asurv'); if(!sv){ sv=document.createElement('div'); sv.className='asurv'; sv.innerHTML='<b></b><span><i></i></span>'; el().appendChild(sv); }
    sv.querySelector('i').style.width=(k*100)+'%'; sv.querySelector('b').textContent=G.cfg.survLabel?G.cfg.survLabel(k,G):(Math.ceil(G.cfg.survive-G.surv)+' с');
    const alive=G.foes.filter(f=>f.hp>0).length; if(alive<(G.cfg.survMax||8)&&Math.random()<dt*(G.cfg.survRate||1.6)*(1+k)){ const [x,y]=edge(G); mkFoe(G,pick(G.cfg.adds),x,y); }
    if(k>=1&&!G.over&&!G.waiting){ G.waiting=1; G.bullets=[]; flash(G,G.cfg.winFlash||'ПРОДЕРЖАЛИСЬ','#9fe060'); setTimeout(()=>end(G,true),900); } }
  /* волны → босс */
  if(!G.cfg.survive&&!G.boss&&G.foes.filter(f=>f.hp>0).length===0&&!G.waiting){
    if(G.wave<G.cfg.waves.length){ G.waiting=1; setTimeout(()=>{ if(A===G){ G.waiting=0; spawnWave(G); } },900); }
    else if(G.cfg.boss){ G.waiting=1; setTimeout(()=>{ if(A===G){ G.waiting=0; mkBoss(G); } },700); }
    else if(!G.over){ G.waiting=1; setTimeout(()=>end(G,true),900); flash(G,G.cfg.winFlash||'ЧИСТО','#9fe060'); }
  }
  if(G.boss&&G.cfg.bossAdds&&!G.boss.away&&G.foes.filter(f=>f.hp>0).length<G.cfg.bossAdds&&Math.random()<dt*.25){ const [x,y]=edge(G); mkFoe(G,pick(G.cfg.adds),x,y); }
  if(G.trail!=null&&G.boss){ const p=Math.max(0,G.boss.hp/G.boss.max*100); if(G.trail>p) G.trail=Math.max(p,G.trail-dt*(G.trail-p>8?30:12)); else G.trail=p; }
  el().classList.toggle('low',me.hp<=2&&me.hp>0);
  G.picks.forEach(k=>{ k.t-=dt; if(Math.hypot(me.x-k.x,me.y-k.y)<me.h*.45&&!k.got){ k.got=1; heal(G,1); sfxPick(); } }); G.picks=G.picks.filter(k=>k.t>0&&!k.got);
  btnTick(G,dt); if(Math.floor(G.t*10)%3===0) hud(G);
}

/* ── рисование ── */
let TINT=null;
function sprite(k,x,y,h,face,alpha,flash,flip0,rot){
  const i=img(k); if(!i) return; const w=h*i.naturalWidth/i.naturalHeight;
  cx.save(); if(TINT) cx.filter=TINT; cx.translate(x,y); if(flip0==='side'&&face<0) cx.scale(-1,1); if(rot) cx.rotate(rot); if(alpha!=null) cx.globalAlpha=alpha;
  cx.drawImage(i,-w/2,-h,w,h);
  if(flash>0){ cx.globalCompositeOperation='lighter'; cx.globalAlpha=.55; cx.drawImage(i,-w/2,-h,w,h); }
  cx.restore();
}
function shadow(x,y,w){ cx.fillStyle='rgba(0,0,0,.35)'; cx.beginPath(); cx.ellipse(x,y,w,w*.28,0,0,7); cx.fill(); }
function draw(G){
  const a=field(); cx.save();
  if(G.shake>0) cx.translate(rnd(-G.shake,G.shake),rnd(-G.shake,G.shake));
  if(G.ko>0&&G.boss){ const k=1+.35*Math.min(1,(1.4-G.ko)*2.5), fx=G.boss.x, fy=G.boss.y-G.boss.h*.5; cx.translate(W/2,H*.42); cx.scale(k,k); cx.translate(-(W/2+(fx-W/2)*.7),-(H*.42+(fy-H*.42)*.7)); }
  const bg=img(arenaImg(G.cfg.arena)); cx.fillStyle='#0b0e08'; cx.fillRect(-20,-20,W+40,H+40);
  if(bg){ const s=Math.max(W/bg.naturalWidth,H/bg.naturalHeight); cx.drawImage(bg,(W-bg.naturalWidth*s)/2,(H-bg.naturalHeight*s)/2,bg.naturalWidth*s,bg.naturalHeight*s); }
  cx.fillStyle='rgba(8,10,6,.12)'; cx.fillRect(0,0,W,H);
  /* огонь и метки */
  G.fires.forEach(f=>{ const al=Math.min(1,f.t/.6)*(f.life-f.t<1?f.life-f.t:1); cx.globalAlpha=al*.55; cx.fillStyle='#ff6a2a'; cx.beginPath(); cx.ellipse(f.x,f.y,f.r,f.r*.55,0,0,7); cx.fill(); cx.globalAlpha=1;
    if(f.t>.6){ cx.globalAlpha=al; for(let k=0;k<5;k++){ const ox=(k-2)*f.r*.32, fl=f.r*(.7+.35*Math.sin(G.t*9+k*1.7));
        cx.fillStyle=k%2?'#ffb03a':'#ff6a2a'; cx.strokeStyle='#0b0e08'; cx.lineWidth=2; cx.beginPath(); cx.moveTo(f.x+ox-f.r*.2,f.y); cx.quadraticCurveTo(f.x+ox-f.r*.25,f.y-fl*.6,f.x+ox,f.y-fl);
        cx.quadraticCurveTo(f.x+ox+f.r*.25,f.y-fl*.6,f.x+ox+f.r*.2,f.y); cx.closePath(); cx.fill(); cx.stroke(); } cx.globalAlpha=1; } });
  G.marks.forEach(m=>{ const k=Math.max(0,Math.min(1,1-m.t));
    cx.fillStyle='rgba(0,0,0,'+(0.15+0.35*k)+')'; cx.beginPath(); cx.ellipse(m.x,m.y,m.r*(.35+.65*k),m.r*.5*(.35+.65*k),0,0,7); cx.fill();
    cx.save(); cx.setLineDash([8,6]); cx.lineDashOffset=-G.t*30; cx.strokeStyle='rgba(255,110,70,.95)'; cx.lineWidth=2.5; cx.beginPath(); cx.ellipse(m.x,m.y,m.r,m.r*.5,0,0,7); cx.stroke(); cx.restore();
    const fy=m.y-m.t*H*.6; drawBullet(Object.assign({x:m.x,y:fy,r:U()*.028,rot:m.t*9},m.o)); });
  /* персонажи по глубине */
  const ents=[];
  G.foes.forEach(f=>ents.push({y:f.y,d:()=>{ shadow(f.x,f.y,f.h*.2); TINT=f.tint||null; sprite(f.hp>0?pose(f.img,f):f.img,f.x,f.y+(f.hp<=0?f.h*(.4-f.dead):0)-(f.hp>0&&!f.stun?Math.abs(Math.sin(G.t*9+f.t))*f.h*.04:0),f.h,1,f.hp<=0?Math.max(0,f.dead/.4):null,f.flash,false,f.hp<=0?(.4-f.dead)*2.2:(f.stun?0:Math.sin(G.t*9+f.t)*.05));
    TINT=null; if(f.stun>0){ cx.fillStyle='#ffe066'; cx.font='bold 14px sans-serif'; cx.fillText('★',f.x-6,f.y-f.h-4); } }}));
  const b=G.boss; if(b&&!b.gone&&!b.away) ents.push({y:b.y,d:()=>{ shadow(b.x,b.y,b.h*.22);
    if(b.dash&&b.dash.t>0){ cx.strokeStyle='rgba(255,80,60,.7)'; cx.lineWidth=b.h*.18; cx.setLineDash([12,10]); cx.beginPath(); cx.moveTo(b.x,b.y-b.h*.4); cx.lineTo(b.x+Math.cos(b.dash.ang)*W,b.y-b.h*.4+Math.sin(b.dash.ang)*W); cx.stroke(); cx.setLineDash([]); }
    const wob=b.stun>0?Math.sin(G.t*20)*4:0; sprite(pose(b.img,b,1),b.x+wob,b.y-(b.dead?0:Math.abs(Math.sin(G.t*5))*b.h*.025),b.h,1,b.dead?.5:null,b.flash,false,b.dead?0:Math.sin(G.t*5)*.03);
    if(b.stun>0){ cx.fillStyle='#ffe066'; cx.font='bold 18px sans-serif'; cx.fillText('★ ★',b.x-18,b.y-b.h-6); } }});
  const me=G.me; [G.mate,me].filter(Boolean).forEach(h=>ents.push({y:h.y,d:()=>{ shadow(h.x,h.y,h.h*.2); const act=h===me;
    const blink=act&&h.inv>0&&Math.floor(G.t*14)%2===0;
    if(act){ cx.strokeStyle='rgba(240,200,96,.85)'; cx.lineWidth=2.5; cx.beginPath(); cx.ellipse(h.x,h.y,h.h*.3,h.h*.1,0,0,7); cx.stroke(); }
    if(h.burn>0) for(let k=0;k<4;k++){ const ox=(k-1.5)*h.h*.09, fl=h.h*(.28+.08*Math.sin(G.t*14+k*2)); const fy=h.y-h.h*.42; cx.fillStyle=k%2?'#ffb03a':'#ff6a2a'; cx.strokeStyle='#0b0e08'; cx.lineWidth=2; cx.beginPath(); cx.moveTo(h.x+ox-h.h*.03,fy); cx.quadraticCurveTo(h.x+ox-h.h*.04,fy-fl*.6,h.x+ox,fy-fl); cx.quadraticCurveTo(h.x+ox+h.h*.04,fy-fl*.6,h.x+ox+h.h*.03,fy); cx.closePath(); cx.fill(); cx.stroke(); }
    sprite(pose(h.img,h),h.x,h.y-(h.moving?Math.abs(Math.sin(G.t*13))*h.h*.05:0),h.h,1,blink?.35:(act?null:.85),0,false,h.moving?Math.sin(G.t*13)*.07:0);
    if(h.shield>0){ cx.strokeStyle='rgba(160,210,255,.8)'; cx.lineWidth=4; cx.beginPath(); cx.ellipse(h.x,h.y-h.h*.5,h.h*.42,h.h*.58,0,0,7); cx.stroke(); }
    if(h.burn>0){ const bi=img('b2_st-gorit'); const bs=h.h*.55, by=h.y-h.h*1.08-Math.abs(Math.sin(G.t*8))*h.h*.04; if(bi){ cx.save(); cx.globalAlpha=Math.min(1,h.burn*2); cx.drawImage(bi,h.x-bs/2,by-bs,bs,bs); cx.restore(); } }

    if(h.rage>0){ cx.strokeStyle='rgba(255,90,60,.7)'; cx.lineWidth=3; cx.beginPath(); cx.ellipse(h.x,h.y-h.h*.5,h.h*.45,h.h*.6,0,0,7); cx.stroke(); } }}));
  G.obs.forEach(t=>ents.push({y:t.y+t.d/2,d:()=>{ if(t.hide) return; const i=img(t.img); if(!i) return; const w=t.w*1.05, h=w*i.naturalHeight/i.naturalWidth;
    shadow(t.x,t.y+t.d*.35,t.w*.45); if(t.alpha!=null) cx.globalAlpha=t.alpha; cx.drawImage(i,t.x-w/2,t.y+t.d/2-h,w,h); cx.globalAlpha=1;
    if(t.drag){ const x0=t.x-w/2-4, y0=t.y+t.d/2-h-4, ww=w+8, hh=h+8; cx.strokeStyle=t.held?'#7fc4ff':'rgba(60,150,255,.9)'; cx.lineWidth=t.held?3:2; cx.setLineDash(t.held?[]:[6,4]); cx.strokeRect(x0,y0,ww,hh); cx.setLineDash([]);
      cx.fillStyle='#fff'; cx.strokeStyle='#2f8cff'; cx.lineWidth=2; [[x0,y0],[x0+ww,y0],[x0,y0+hh],[x0+ww,y0+hh]].forEach(([qx,qy])=>{ cx.fillRect(qx-4,qy-4,8,8); cx.strokeRect(qx-4,qy-4,8,8); });
      if(t.label){ cx.font='700 11px Arial'; const tw=cx.measureText(t.label).width+10; cx.fillStyle='#2f8cff'; cx.fillRect(x0,y0-17,tw,15); cx.fillStyle='#fff'; cx.fillText(t.label,x0+5,y0-6); } } }}));
  G.picks.forEach(k=>{ ents.push({y:k.y,d:()=>{ if(k.t<2&&Math.floor(G.t*8)%2) return; const r=U()*.022, y=k.y-r*1.4-Math.abs(Math.sin(G.t*4))*r*.6;
    shadow(k.x,k.y,r*.9); cx.save(); cx.translate(k.x,y); cx.fillStyle='#e0443c'; cx.strokeStyle='#0b0e08'; cx.lineWidth=3; cx.beginPath();
    cx.moveTo(0,r*.9); cx.bezierCurveTo(-r*1.6,-r*.2,-r*.7,-r*1.4,0,-r*.5); cx.bezierCurveTo(r*.7,-r*1.4,r*1.6,-r*.2,0,r*.9); cx.closePath(); cx.stroke(); cx.fill();
    cx.fillStyle='rgba(255,255,255,.6)'; cx.beginPath(); cx.arc(-r*.45,-r*.45,r*.2,0,7); cx.fill(); cx.restore(); }}); });
  ents.sort((p,q)=>p.y-q.y).forEach(e=>e.d());
  /* телеграф атаки босса */
  if(b&&b.next&&!b.dead&&!b.away){ const hx=b.x, hy=b.y-b.h-14, k=Math.floor(G.t*12)%2;
    cx.font='900 '+Math.round(U()*.07)+'px Arial Black,Arial'; cx.textAlign='center'; cx.lineWidth=5; cx.strokeStyle='#0b0e08'; cx.strokeText('!',hx,hy); cx.fillStyle=k?'#ff4a3a':'#ffe066'; cx.fillText('!',hx,hy); cx.textAlign='left';
    if(b.next==='aim'||b.next==='burst'){ const a0=aimAt(G,b.x,b.y-b.h*.5); cx.strokeStyle='rgba(255,70,50,.35)'; cx.lineWidth=2; cx.setLineDash([6,8]);
      (b.next==='aim'?[-.22,0,.22]:[0]).forEach(d=>{ cx.beginPath(); cx.moveTo(b.x,b.y-b.h*.5); cx.lineTo(b.x+Math.cos(a0+d)*U(),b.y-b.h*.5+Math.sin(a0+d)*U()); cx.stroke(); }); cx.setLineDash([]); }
    if(b.next==='ring'){ cx.strokeStyle='rgba(255,70,50,'+(.25+.25*k)+')'; cx.lineWidth=3; cx.beginPath(); cx.arc(b.x,b.y-b.h*.5,b.h*.7,0,7); cx.stroke(); } }
  if(b&&b.inv>0&&!b.dead&&!b.away){ cx.strokeStyle='rgba(255,230,120,'+(.4+.3*Math.sin(G.t*20))+')'; cx.lineWidth=4; cx.beginPath(); cx.ellipse(b.x,b.y-b.h*.5,b.h*.4,b.h*.6,0,0,7); cx.stroke(); }
  /* шприцы */
  { const si=img('bs_shpric'); G.darts.forEach(s=>{ cx.save(); cx.translate(s.x,s.y);
    if(s.kind==='let'){ const fs=Math.round(U()*.06); cx.rotate(Math.sin(s.spin)*.5); cx.font='900 '+fs+'px Georgia,serif'; cx.textAlign='center'; cx.textBaseline='middle';
      cx.lineWidth=4; cx.strokeStyle='#0b0e08'; cx.strokeText(s.g,0,0); cx.fillStyle='#f0c860'; cx.fillText(s.g,0,0); cx.restore(); return; }
    if(s.kind==='img'){ const pi=img(s.pimg); if(pi){ const L=U()*.05, hh=L*pi.naturalHeight/pi.naturalWidth; cx.rotate(s.spin+=.25); cx.drawImage(pi,-L/2,-hh/2,L,hh); } cx.restore(); return; }
    if(s.kind==='bul'){ cx.rotate(s.ang); cx.fillStyle='#ffe28a'; cx.strokeStyle='#0b0e08'; cx.lineWidth=2; cx.fillRect(-7,-2.5,14,5); cx.strokeRect(-7,-2.5,14,5); cx.restore(); return; }
    cx.rotate(s.ang);
    if(si){ const L=U()*.075, h=L*si.naturalHeight/si.naturalWidth; cx.rotate(SHPA); cx.drawImage(si,-L/2,-h/2,L,h); }
    else { cx.fillStyle='#e8f4ff'; cx.fillRect(-9,-2.5,15,5); cx.fillStyle='#ff5a4a'; cx.fillRect(-12,-3.5,4,7); }
    cx.restore(); }); }
  G.bullets.forEach(drawBullet);
  G.booms.forEach(o=>{ const s=(o.s||1); cx.globalAlpha=(1-o.t/.6)*(o.dust?.6:1); cx.fillStyle=o.dust?'#d8d0b8':'#ffcf6a'; cx.beginPath(); cx.arc(o.x,o.y,(16+o.t*110)*s,0,7); cx.fill(); cx.globalAlpha=1; });
  G.pops.forEach(p=>{ cx.globalAlpha=Math.min(1,p.life*1.5); cx.font='900 '+Math.round(U()*.028)+'px Arial Black,Arial,sans-serif'; cx.textAlign='center';
    cx.lineWidth=4; cx.strokeStyle='#0b0e08'; cx.strokeText(p.t,p.x,p.y); cx.fillStyle=p.col; cx.fillText(p.t,p.x,p.y); cx.globalAlpha=1; cx.textAlign='left'; });
  if(G.selAll>0){ const f=field(), k=Math.min(1,(1.1-G.selAll)*3); cx.strokeStyle='#2f8cff'; cx.lineWidth=3; cx.strokeRect(f.x+4,f.y+4,(f.w-8)*k,(f.h-8)*k); cx.fillStyle='rgba(47,140,255,.12)'; cx.fillRect(f.x+4,f.y+4,(f.w-8)*k,(f.h-8)*k); }
  if(G.konnica>0){ const f=field(), x=f.x+f.w*(1-G.konnica/1.2); cx.globalAlpha=.85; for(let k=0;k<5;k++){ sprite('a1_mongol',x-k*U()*.09,f.y+f.h*(.25+k*.17),U()*.11,1); } cx.globalAlpha=1; }
  if(G.kupyury>0){ cx.fillStyle='#8fcf6a'; cx.strokeStyle='#0b0e08'; cx.lineWidth=1.5; for(let k=0;k<26;k++){ const x=(k*97+G.t*40)%W, y=((k*61)+G.t*260)%H; cx.save(); cx.translate(x,y); cx.rotate(k+G.t*3); cx.fillRect(-9,-5,18,10); cx.strokeRect(-9,-5,18,10); cx.restore(); } }
  if(G.crit>0){ cx.strokeStyle='rgba(255,60,40,'+(.3+.2*Math.sin(G.t*12))+')'; cx.lineWidth=6; cx.strokeRect(3,3,W-6,H-6); }
  if(G.cfg.onDraw) G.cfg.onDraw(G,cx,{W,H,U:U(),field:field(),img,sprite});
  /* джойстик */
  if(G.stick.on){ cx.strokeStyle='rgba(246,240,220,.35)'; cx.lineWidth=3; cx.beginPath(); cx.arc(G.stick.bx,G.stick.by,46,0,7); cx.stroke();
    cx.fillStyle='rgba(246,240,220,.35)'; cx.beginPath(); cx.arc(G.stick.bx+G.stick.dx*46,G.stick.by+G.stick.dy*46,20,0,7); cx.fill(); }
  /* лазер снайпера */
  if(G.laser){ const L=G.laser; cx.strokeStyle='rgba(255,30,30,'+(L.lock>0?.9:.45)+')'; cx.lineWidth=L.lock>0?3:1.5; cx.beginPath(); cx.moveTo(W*.98,a.y-10); cx.lineTo(L.x,L.y); cx.stroke();
    cx.fillStyle='#ff2020'; cx.beginPath(); cx.arc(L.x,L.y,L.lock>0?9:6,0,7); cx.fill(); if(L.lock>0){ cx.strokeStyle='#ff2020'; cx.lineWidth=2; cx.beginPath(); cx.arc(L.x,L.y,30*L.lock/1.1+10,0,7); cx.stroke(); } }
  /* маятник */
  if(G.pend){ const P=G.pend, an=Math.atan2(P.x-P.ox,P.y-P.oy), pi=img('ui-pendulum');
    cx.lineCap='round'; cx.strokeStyle='#0b0e08'; cx.lineWidth=7; cx.beginPath(); cx.moveTo(P.ox,P.oy); cx.lineTo(P.x,P.y); cx.stroke();
    cx.strokeStyle='#b89a5a'; cx.lineWidth=3.5; cx.beginPath(); cx.moveTo(P.ox,P.oy); cx.lineTo(P.x,P.y); cx.stroke();
    cx.fillStyle='#3a3d42'; cx.strokeStyle='#0b0e08'; cx.lineWidth=3; cx.fillRect(P.ox-22,P.oy-8,44,12); cx.strokeRect(P.ox-22,P.oy-8,44,12);
    cx.fillStyle='#8a8f98'; cx.beginPath(); cx.arc(P.ox,P.oy,6,0,7); cx.fill(); cx.stroke();
    if(pi){ const h=P.r*2.5, w=h*pi.naturalWidth/pi.naturalHeight; cx.save(); cx.translate(P.x,P.y); cx.rotate(-an);
      cx.shadowColor='rgba(0,0,0,.55)'; cx.shadowBlur=10; cx.shadowOffsetY=6; cx.drawImage(pi,-w/2,-h*.36,w,h); cx.restore(); }
    else { cx.fillStyle='#8a8f98'; cx.strokeStyle='#0b0e08'; cx.lineWidth=4; cx.beginPath(); cx.arc(P.x,P.y,P.r,0,7); cx.fill(); cx.stroke(); } }
  cx.restore();
}
function drawBullet(b){
  cx.save(); cx.translate(b.x,b.y);
  if(!b.img){ const hr=Math.max(b.r*1.25,U()*.019); cx.fillStyle='rgba(255,50,30,.22)'; cx.beginPath(); cx.arc(0,0,hr,0,7); cx.fill(); cx.strokeStyle='rgba(255,70,50,.7)'; cx.lineWidth=1.5; cx.stroke(); }
  if(b.img){ const i=img(b.img); if(i){ cx.rotate(b.rot); const h=Math.min(b.r*2.6,U()*.075), w=h*i.naturalWidth/i.naturalHeight; cx.shadowColor='rgba(0,0,0,.6)'; cx.shadowBlur=6; cx.shadowOffsetY=3; cx.drawImage(i,-w/2,-h/2,w,h); cx.restore(); return; } }
  if(b.shape==='disc'){ cx.rotate(b.rot*.3); cx.fillStyle='#3a3d42'; cx.strokeStyle='#0b0e08'; cx.lineWidth=3; cx.beginPath(); cx.arc(0,0,b.r*1.5,0,7); cx.fill(); cx.stroke();
    cx.fillStyle='#8a8f98'; cx.beginPath(); cx.arc(0,0,b.r*.45,0,7); cx.fill(); cx.restore(); return; }
  if(b.shape==='chalk'){ cx.rotate(b.rot); cx.fillStyle='#f4f1e6'; cx.strokeStyle='#0b0e08'; cx.lineWidth=2; cx.fillRect(-b.r*1.3,-b.r*.45,b.r*2.6,b.r*.9); cx.strokeRect(-b.r*1.3,-b.r*.45,b.r*2.6,b.r*.9); cx.restore(); return; }
  if(b.shape==='fish'){ cx.rotate(Math.atan2(b.vy,b.vx)); cx.fillStyle='#9aa77a'; cx.strokeStyle='#0b0e08'; cx.lineWidth=2.5; cx.beginPath(); cx.ellipse(0,0,b.r*2,b.r*.8,0,0,7); cx.fill(); cx.stroke();
    cx.beginPath(); cx.moveTo(-b.r*1.8,0); cx.lineTo(-b.r*2.8,-b.r*.9); cx.lineTo(-b.r*2.8,b.r*.9); cx.closePath(); cx.fill(); cx.stroke(); cx.restore(); return; }
  cx.fillStyle=b.col||'#ffcf6a'; cx.strokeStyle='#0b0e08'; cx.lineWidth=3; cx.beginPath(); cx.arc(0,0,b.r,0,7); cx.fill(); cx.stroke();
  if(b.txt){ cx.fillStyle='#0b0e08'; cx.font='900 '+Math.round(b.r*1.1)+'px Arial'; cx.textAlign='center'; cx.textBaseline='middle'; cx.fillText(b.txt,0,1); }
  cx.restore();
}

/* ── вставка-кадр посреди боя (пауза) ── */
/* перед боем: на фоне арены стоят те, кто говорит — герои слева, враги справа */
const TALK={'Даня':'a3_danya','Паша':'a3_pasha','Андрей':'a3_andrey','Серёга':'a3_seryoga','Миша':'a3_misha','Сеня':'a3_senya','Артём':'a3_artyom',
  'Бабка':'a3_e-kiber-babka','Гигачад':'a3_gigachad','Хасбек':'a3_hasbek','Гена Пукин':'a3_gena','Доктор Стрёмная':'a3_stryomnaya'};
const HEROES={'Даня':1,'Паша':1,'Андрей':1,'Серёга':1,'Миша':1,'Сеня':1,'Артём':1,'Гигачад':1,'Хасбек':1,'Гена Пукин':1,'Доктор Стрёмная':1};
function talkImg(G,n){ if(G.cfg.talk&&G.cfg.talk[n]) return G.cfg.talk[n]; if(TALK[n]) return TALK[n]; const c=G.cfg; if(c.boss&&n===c.bossName&&c.bossImg) return c.bossImg; if(c.boss&&(n===c.bossName||n===(FOES[c.boss]||{}).n)) return A1[c.boss];
  for(const k in FOES) if(FOES[k].n===n&&A1[k]) return A1[k]; return null; }
function cutIn(G,imgK,lines){
  if(/^b2_arena|^a3_arv/.test(imgK)) return talk(G,imgK,lines);
  return new Promise(res=>{ G.pause=1; const c=document.createElement('div'); c.className='acut'; c.style.backgroundImage="url('"+bp(imgK)+"')";
    el().appendChild(c); let i=0;
    const sh=()=>{ const l=lines[i]; c.innerHTML='<i>'+(Array.isArray(l)?'<b>'+l[0]+':</b> '+l[1]:l)+'</i><small>тапни</small>'; };
    c.onpointerdown=e=>{ e.stopPropagation(); i++; if(i>=lines.length){ c.remove(); G.pause=0; G.last=performance.now(); res(); } else sh(); };
    sh(); });
}
function talk(G,arena,lines){
  return new Promise(res=>{ G.pause=1; const c=document.createElement('div'); c.className='atalk';
    const bg=arenaImg(arena); c.innerHTML='<div class="tbg" style="background-image:url(\''+bp(bg)+'\')"></div><div class="tst"><div class="tl"></div><div class="tr"></div></div><div class="tbox"><b></b><p></p></div><small>тапни</small>';
    el().appendChild(c);
    const who={}; lines.forEach(l=>{ if(Array.isArray(l)&&!who[l[0]]){ const k=talkImg(G,l[0]); if(k) who[l[0]]=k; } });
    (G.roster||[]).slice(0,G.mate?2:1).forEach(id=>{ const n=HERO[id].n; if(!who[n]) who[n]=HERO[id].img; });
    const fig={}; Object.keys(who).forEach(n=>{ const side=HEROES[n]?'.tl':'.tr', f=document.createElement('figure'); f.innerHTML='<img src="'+bp(who[n])+'" alt="">';
      c.querySelector(side).appendChild(f); fig[n]=f; });
    const lay=()=>{ const st=c.querySelector('.tst'), W0=st.clientWidth, H0=st.clientHeight, fs=[...c.querySelectorAll('.tst figure')], imgs=fs.map(f=>f.querySelector('img'));
      if(imgs.some(m=>!m.naturalWidth)) return;
      const nl=c.querySelectorAll('.tl figure').length, gap=W0*.03, mid=nl&&fs.length>nl?W0*.06:0;
      let h=H0*.92; const ws=()=>imgs.map(m=>h*m.naturalWidth/m.naturalHeight), tot=()=>ws().reduce((a,b)=>a+b,0)+gap*(fs.length-1)+mid;
      if(tot()>W0*.98){ const fixed=gap*(fs.length-1)+mid, asp=imgs.reduce((s,m)=>s+m.naturalWidth/m.naturalHeight,0); h=(W0*.98-fixed)/asp; }
      const w=ws(); let x=(W0-tot())/2;
      fs.forEach((f,k)=>{ if(k===nl&&k>0) x+=mid; f.style.cssText='position:absolute;bottom:0;margin:0;left:'+x+'px;width:'+w[k]+'px;height:'+h+'px'; x+=w[k]+gap; }); };
    Object.keys(fig).forEach(n=>{ const m=fig[n].querySelector('img'); if(!m.complete) m.addEventListener('load',lay); }); lay(); requestAnimationFrame(lay);
    let i=0;
    const sh=()=>{ const l=lines[i], sp=Array.isArray(l)?l[0]:''; Object.keys(fig).forEach(n=>fig[n].classList.toggle('on',n===sp));
      const box=c.querySelector('.tbox'); box.classList.toggle('nar',!sp); box.classList.toggle('foe',!!sp&&!HEROES[sp]);
      box.querySelector('b').textContent=sp; box.querySelector('p').textContent=sp?l[1]:l; box.classList.remove('pop'); void box.offsetWidth; box.classList.add('pop'); if(sp){ if(!voSay(sp,l[1])) { stopVo(); blip(sp.length*40+180,.04,'square',.015); } } else stopVo(); };
    c.onpointerdown=e=>{ e.stopPropagation(); i++; if(i>=lines.length){ stopVo(); c.classList.add('out'); setTimeout(()=>c.remove(),250); G.pause=0; G.last=performance.now(); res(); } else sh(); };
    sh(); });
}
/* ── закон (Полковник, карта Протокола) ── */
const LAWS=[{k:'stand',n:'СТОЯТЬ, НЕ ДВИГАТЬСЯ'},{k:'move',n:'НЕ СТОЯТЬ НА МЕСТЕ'},{k:'nofire',n:'ШПРИЦЫ ЗАПРЕЩЕНЫ'},{k:'run',n:'БЕГОМ, СУКА'}];
function newLaw(G,dur){ const l=Object.assign({t:dur||5,bad:0},pick(LAWS.filter(x=>!G.law||x.k!==G.law.k))); G.law=l; const e=el().querySelector('.alaw'); e.innerHTML='<small>Закон</small>'+l.n; e.classList.add('on'); sfxStamp(); return l; }

/* ── старт / конец ── */
function start(cfg,cb){
  stop(); show('arc'); const e=el();
  e.innerHTML='<canvas class="acv"></canvas><div class="ahud"><div class="ahp"></div><div class="aboss" style="display:none"><img alt=""><div class="abw"><b></b><s></s><span><em></em><i></i><u style="left:33.3%"></u><u style="left:66.6%"></u></span></div></div></div>'+
    '<div class="aband"><div class="asay"></div><div class="aflash"></div></div><div class="alaw"></div><div class="abtns"></div>';
  if(W<H||innerWidth<innerHeight) e.querySelector('.aband').prepend(e.querySelector('.aboss'));
  cv=e.querySelector('.acv'); cx=cv.getContext('2d'); fit();
  const a=field(), hpMax=Math.round((cfg.hp||6));
  const G=A={cfg,cb,t:0,wave:0,kills:0,hits:0,shake:0,pause:0,over:0,last:performance.now(),losses:cfg._losses||0,
    me:null, mate:null, roster:(cfg.team||['pasha','andrey']).slice(),
    obs:[],picks:[],foes:[],darts:[],bullets:[],marks:[],fires:[],booms:[],pops:[],boss:null,keys:{},stick:{on:false,id:-1,bx:0,by:0,dx:0,dy:0},btns:[]};
  G.cfg=cfg; G.me=heroOf(G,G.roster[0]); G.me.x=a.x+a.w*.35; G.me.y=a.y+a.h*.82; G.me.hp=G.me.max=hpMax;
  if(G.roster.length>1&&!cfg.solo){ G.mate=heroOf(G,G.roster[1]); G.mate.x=a.x+a.w*.55; G.mate.y=a.y+a.h*.86; G.mate.hp=G.mate.max=hpMax; }
  [arenaImg(cfg.arena),'a1_o-font','bs_shpric',cfg.bossImg||A1[cfg.boss],'pr-fishka'].concat(G.roster.map(k=>HERO[k].img)).concat(G.roster.map(k=>HERO[k].img+'-atk')).concat((cfg.adds||[]).map(k=>(cfg.add&&cfg.add[k]&&cfg.add[k].img)||A1[k]||(FOES[k]||{}).img)).forEach(img);
  G.obs=mkObs(G); G.obs.forEach(t=>img(t.img)); mkBtns(G); hud(G);
  /* ввод: тяни палец где угодно — Даня бежит туда */
  /* мультитач: палец для бега можно ставить где угодно (и на нижнюю панель), кнопки ловят свои пальцы сами */
  const root=el(), rel2=ev=>{ const r=cv.getBoundingClientRect(); return [ev.clientX-r.left, ev.clientY-r.top]; };
  root.onpointerdown=ev=>{ if(A!==G||G.pause||G.over) return; if(ev.target.closest('.abtn,.apause,button')) return; const [x,y]=rel2(ev);
    if(G.cfg.layers&&!G.drag){ const o=pickLayer(G,x,y); if(o){ G.drag={o,id:ev.pointerId,dx:o.x-x,dy:o.y-y,lx:x,ly:y,v:0}; o.held=1; try{ root.setPointerCapture(ev.pointerId); }catch(_){} sfxPick(); if(G.cfg.onGrab) G.cfg.onGrab(G,o); return; } }
    G.stick={on:true,id:ev.pointerId,bx:x,by:y,dx:0,dy:0}; try{ root.setPointerCapture(ev.pointerId); }catch(_){} };
  root.onpointermove=ev=>{ const D=G.drag; if(D&&ev.pointerId===D.id){ const [x,y]=rel2(ev), a2=field(); const nx=Math.max(a2.x+D.o.w*.4,Math.min(a2.x+a2.w-D.o.w*.4,x+D.dx)), ny=Math.max(a2.y+20,Math.min(a2.y+a2.h,y+D.dy)); D.v=Math.hypot(nx-D.o.x,ny-D.o.y); D.o.x=nx; D.o.y=ny; if(G.cfg.onDrag) G.cfg.onDrag(G,D.o,D.v); else layerHit(G,D.o,D.v); return; } const s=G.stick; if(!s.on||ev.pointerId!==s.id) return; const [x,y]=rel2(ev), dx=x-s.bx, dy=y-s.by, d=Math.hypot(dx,dy)||1, m=Math.min(1,d/46); s.dx=dx/d*m; s.dy=dy/d*m; };
  root.onpointerup=root.onpointercancel=ev=>{ if(G.drag&&ev.pointerId===G.drag.id){ const o=G.drag.o; o.held=0; G.drag=null; if(G.cfg.onDrop) G.cfg.onDrop(G,o); return; } if(ev.pointerId===G.stick.id) G.stick={on:false,id:-1,bx:0,by:0,dx:0,dy:0}; };
  cv.onpointerdown=cv.onpointermove=cv.onpointerup=cv.onpointercancel=null;
  G.kd=ev=>{ G.keys[ev.code]=ev.type==='keydown'; if(ev.code==='Space') ev.preventDefault(); if(ev.type==='keydown'){ if(ev.code==='KeyK'||ev.code==='Digit1') useUlt(G); if(ev.code==='Tab'||ev.code==='KeyQ'||ev.code==='Digit2'){ ev.preventDefault(); swap(G); } } };
  addEventListener('keydown',G.kd); addEventListener('keyup',G.kd);
  const go=()=>{ G.pause=0; G.last=performance.now(); if(!spawnWave(G)&&cfg.boss) mkBoss(G); };
  if(cfg.intro&&cfg.intro.length&&!cfg._losses){ G.pause=1; cutIn(G,cfg.introImg||cfg.arena,cfg.intro).then(go); } else go();
  if(cfg.onStart) cfg.onStart(G);
  (function loop(n){ if(A!==G) return; const rd=Math.min(.05,(n-G.last)/1000); let dt=rd; G.last=n; if(!G.pause){ if(G.slow>0){ G.slow-=rd; dt*=.3; } if(G.ko>0) G.ko-=rd; } if(!G.pause&&!G.over) step(G,dt); draw(G); requestAnimationFrame(loop); })(performance.now());
}
function end(G,won){
  if(G.over) return; G.over=1; removeEventListener('keydown',G.kd); removeEventListener('keyup',G.kd);
  const e=el(); const o=document.createElement('div'); o.className='aend';
  if(won){ (sfxWin)(); o.innerHTML='<b class="w">'+(G.cfg.winTitle||'Победа')+'</b><button class="nx">Дальше</button>';
    e.appendChild(o); o.querySelector('button').onclick=()=>{ A=null; G.cb&&G.cb({won:true,hp:G.me.hp,kills:G.kills}); }; }
  else if(G.cfg.oneShot){ sfxLose(); o.innerHTML='<b class="l">'+(G.cfg.loseTitle||'Не вышло')+'</b><p>'+(G.cfg.loseLine||'')+'</p><button class="nx">Дальше</button>';
    e.appendChild(o); o.querySelector('button').onclick=()=>{ A=null; G.cb&&G.cb({won:false,hp:0,kills:G.kills}); }; }
  else { sfxLose(); const L=(G.losses||0)+1;
    o.innerHTML='<b class="l">'+pick(['Слились','Отпиздили','Позорище'])+'</b><p>'+(G.cfg.loseLine||'Ещё раз.')+'</p><button class="nx">Ещё раз</button>'+(L>=2?'<button class="nx alt">Полегче</button>':'');
    e.appendChild(o);
    const again=easy=>{ const c=Object.assign({},G.cfg,{_losses:L}); if(easy){ c.hp=(c.hp||6)+3; c.bossHp=(c.bossHp||1)*.75; c.foeHp=(c.foeHp||1)*.7; } start(c,G.cb); };
    o.querySelector('.nx').onclick=()=>again(false); const al=o.querySelector('.alt'); if(al) al.onclick=()=>again(true); }
}
document.addEventListener('visibilitychange',()=>{ if(document.hidden&&A&&!A.over&&!A.pause&&!document.querySelector('.modal.pz')){ const h=document.getElementById('home'); if(h) h.click(); } });
/* ── «Слои»: предметы арены таскаются пальцем, как в Фигме ── */
function pickLayer(G,x,y){ let best=null; G.obs.forEach(o=>{ if(!o.drag) return; const i=img(o.img), w=o.w*1.05, h=i?w*i.naturalHeight/i.naturalWidth:o.w; if(x>o.x-w/2-14&&x<o.x+w/2+14&&y>o.y+o.d/2-h-14&&y<o.y+o.d/2+14) best=o; }); return best; }
function layerHit(G,o,v){ if(v<U()*.02) return; G.foes.forEach(f=>{ if(f.hp>0&&!f.stun&&Math.hypot(f.x-o.x,f.y-o.y)<o.w*.6){ hurtFoe(G,f,3); f.stun=1.2; pop(G,f.x,f.y-f.h,'СЛОЕМ!','#5aa8ff'); } });
  const b=G.boss; if(b&&!b.away&&b.hp>0&&!(b.lhit>G.t-1.5)&&Math.hypot(b.x-o.x,b.y-o.y)<o.w*.7){ b.lhit=G.t; hitBoss(G,G.cfg.layerBoss||.025); b.stun=Math.max(b.stun,.8); } }
function addLayer(G,o){ const a=field(); const t=Object.assign({drag:1,w:U()*(W<H?.13:.12),d:U()*.05,x:a.x+a.w*.5,y:a.y+a.h*.5},o); G.obs.push(t); img(t.img); return t; }
function stop(){ if(A){ removeEventListener('keydown',A.kd); removeEventListener('keyup',A.kd); } A=null; }
return {addMate,addLayer,certUse,heroOf,nextHero,img,bp,end,hurtFoe,spawnWave,mkBoss,phaseBanner,talk,
  gloveBake,swap,useUlt,relabel:G=>btnLabels(G),start,stop,state:()=>A,cutIn,newLaw,say,flash,pop,hurt,heal,hitBoss,mkFoe,boom,shot,aimAt,field,U:()=>U(),hud,stunAll,
  skip(){ const G=A; if(G){ A=null; G.cb&&G.cb({won:true}); } }};
})();

