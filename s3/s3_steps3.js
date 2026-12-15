/* ══════════ СЕРИЯ 3: шаги акта 3 «Башня ВВ», щелчок, дача, титры, статистика ══════════ */
(function(){
const s3=()=>S3();
const NM=T3.NM, VS=T3.VESCH;
const TINT={glitch:'hue-rotate(160deg) saturate(1.6) contrast(1.2)',gold:'sepia(.8) saturate(2.2) brightness(1.05)',cosmos:'hue-rotate(250deg) saturate(1.8) brightness(1.1)',acid:'hue-rotate(70deg) saturate(2)'};
const foe=(img,o)=>Object.assign({img,hp:3,spd:.09},o||{});
const babka=o=>foe('a3_e-kiber-babka',o);
const field=()=>ARC3.field();
const A3S=()=>{ const s=s3(); s.a3=s.a3||{fr:{},res:{},lost:0}; return s.a3; };
const alive=k=>!s3().dead[k];
const inTeam=k=>s3().team.includes(k)&&alive(k);
const FRIENDS=['danya','seryoga','misha','senya','artyom'];
const FIGHTERS=['seryoga','misha','senya','artyom'];
const ALLYF=['mehanik','milf','pol','lm','abend'];
const kill=(k,why)=>{ const s=s3(); s.dead[k]=why||1; s.team=s.team.filter(x=>x!==k); saveST(); };
/* подстановки в реплики */
function sub(lines,m){ const r=v=>String(v).replace(/@(\w+)/g,(a,k)=>m[k]!=null?m[k]:a); return lines.map(l=>typeof l==='string'?r(l):Array.isArray(l)?[r(l[0]),r(l[1])]:l); }
const cap=t=>t.charAt(0).toUpperCase()+t.slice(1);
/* портреты для расстановки и титров */
const PIC={seryoga:'a3_seryoga',misha:'a3_misha',senya:'a3_senya',artyom:'a3_artyom',danya:'a3_danya',andrey:'a3_andrey',pasha:'a3_pasha',
  mehanik:'s3-mehanik-mclaren',milf:'s3-milf-gauptvahta',pol:'s3-pol-stena',lm:'s3-lm-pyaterka',abend:'sk-abendshtern',nastya:'s3-nastya-kafe',zhenya:'s3-zhenya-stranica',hasbek:'sk-hasbek',gena:'sk-gena'};
function pool(){ const s=s3(); return FIGHTERS.filter(inTeam).concat(ALLYF.filter(k=>s.allies[k]&&alive(k))); }
function arrivals(){ const s=s3(); return ['danya'].concat(FIGHTERS).filter(inTeam).concat(['nastya','zhenya','mehanik','milf','pol','lm','abend'].filter(k=>s.allies[k]&&alive(k))); }
const RIGHT={vhod:['mehanik','milf'],dveri:['senya','lm'],babki:['misha','abend'],snayper:['seryoga'],fasad:['pol','artyom']};
const FRK=['vhod','dveri','babki','snayper','fasad'];
const MGT={vhod:['vhod','Держать вход'],dveri:['kod','Взломать двери'],babki:['tolpa','Увести бабок'],snayper:['snayper','Прикрыть от снайпера'],fasad:['fasad','Лезть по фасаду']};

/* ══ 3.1 Возвращение ══ */
L('s3-akt3');
S2(()=>{ pills3(true); const s=s3(); const L2=T3.v_vhod.slice(); arrivals().forEach(k=>{ if(!T3.v_prishel[k]) return; if(k==='misha') L2.push({img:'s3-misha-lifchik'},T3.v_prishel[k],{img:'s3-stiralki'}); else L2.push(T3.v_prishel[k]); });
  sc3('s3-stiralki',L2,{trans:'Акт 3. Башня ВВ'}); });
S2(()=>{ const s=s3(), k=s.doorFriend;
  if(!k){ sc3('s3-stiralki',T3.v_nekto); return; }
  const fr={seryoga:'s3-stiralka-seryoga',misha:'s3-stiralka-misha',senya:'s3-stiralka-senya'}[k]||'s3-stiralki';
  sc3(fr,sub(T3.v_pusto,{vesch:VS[k]||'его вещь'})); });
S2(()=>{ const s=s3(); const L2=T3.v_gena.flatMap(l=>l==='@hasbek'?(s.allies.hasbek?[T3.v_gena_hasbek]:[]):[l]);
  sc3('s3-ibanat',L2,{choices:[
    {t:'Надеть',go:()=>{ s.ibanat=1; saveST(); memo('Гена Пукин это запомнит.'); sc3('s3-ibanat',T3.v_nadel,{go:next}); }},
    {t:'Не надевать',alt:1,go:()=>{ s.ibanat=0; saveST(); memo('Гена Пукин это запомнит.'); sc3('s3-ibanat',T3.v_ne_nadel,{go:next}); }}]}); });

/* ══ 3.2 Диагнозы (кнопка «Ну и похуй» — без диагнозов) ══ */
S2(()=>{ const L2=T3.dz_vhod.slice(); sc3('s3-diagnozy',L2,{btn:'Пусть смотрит',go:()=>{
    const D=[]; pool().concat(['danya','andrey']).forEach(k=>{ if(T3.dz[k]&&(k==='andrey'||inTeam(k)||s3().allies[k])) D.push(...T3.dz[k]); }); D.push(...T3.dz_pasha);
    sc3('s3-diagnozy',D,{go:next}); },
  np:()=>sc3('s3-diagnozy',T3.dz_np,{go:next})}); });

/* ══ 3.2.1 Ночь перед штурмом ══ */
S2(()=>{ const s=s3(); const L2=T3.n_vhod.slice(); ['seryoga','misha','senya','artyom','danya'].filter(inTeam).concat(['nastya','zhenya','mehanik','milf','pol','lm','abend'].filter(k=>s.allies[k]&&alive(k))).forEach(k=>{ if(T3.n_posle[k]) L2.push(T3.n_posle[k]); });
  L2.push(T3.n_posle.andrey); L2.push(...T3.n_pasha_q);
  sc3('s3-noch-pered-shturmom',L2,{trans:'Ночь перед штурмом',btn:'Промолчать',go:()=>sc3('s3-noch-pered-shturmom',T3.n_pasha.concat(T3.n_konec),{go:next}),
    np:()=>{ s.warm0=1; saveST(); sc3('s3-noch-pered-shturmom',T3.n_pasha_np.concat(T3.n_konec),{go:next}); }}); });

/* ══ 3.3 Расстановка ══ */
L('s3-rasst');
S2(()=>sc3('s3-t-vv-bashnya',T3.ras_vhod,{btn:'Расставить',go:next}));
S2(()=>rasst(next));
function rasst(go){
  const a=A3S(); a.fr=a.fr||{}; const P=pool(); let sel='vhod', say='';
  show('s3map'); const el=$('#s3map'); document.body.classList.add('s3'); pills3(true);
  const holder=f=>a.fr[f]&&P.includes(a.fr[f])?a.fr[f]:null;
  const draw=()=>{
    el.innerHTML='<div class="m3bg" style="background-image:url(\''+A3('s3-t-vv-bashnya')+'\')"></div><div class="rs"><h2 style="text-align:center;color:#fff6d8;font:900 22px/1.1 var(--disp,system-ui);margin:0 0 4px">Расстановка</h2>'+
      '<p class="m3s" style="text-align:center">Тапни задачу, потом героя. Паша и Андрей идут через центр.</p><div class="rsfs"></div><div class="rsl">'+(say||'&nbsp;')+'</div><div class="rsp"></div><button class="nx rsgo" style="width:100%">В бой</button></div>';
    const fs=el.querySelector('.rsfs'), pp=el.querySelector('.rsp');
    FRK.forEach(f=>{ const h=holder(f); const d=document.createElement('div'); d.className='rsf'+(f===sel?' sel':'');
      d.innerHTML='<i style="background-image:url(\''+A3('mg-front-'+f)+'\')"></i><div><b>'+T3.FR[f]+'</b><span>'+T3.FRs[f]+'</span></div><em>'+(h?NM[h]:'Гена с тележкой')+'</em>';
      d.onclick=()=>{ sel=f; draw(); }; fs.appendChild(d); });
    P.forEach(k=>{ const b=document.createElement('button'); const on=Object.values(a.fr).includes(k); b.className=on?'on':'';
      b.innerHTML='<i style="background-image:url(\''+A3(PIC[k])+'\')"></i>'+NM[k]; b.onclick=()=>pickH(k); pp.appendChild(b); });
    if(!P.length) pp.innerHTML='<p class="m3s">Никого нет. Все фронты держит Гена.</p>';
    el.querySelector('.rsgo').onclick=()=>{ FRK.forEach(f=>{ if(!holder(f)) a.fr[f]=null; }); saveST(); go(); };
  };
  const pickH=k=>{ for(const f in a.fr) if(a.fr[f]===k) a.fr[f]=null; a.fr[sel]=k; saveST(); sfxPick();
    const ok=RIGHT[sel].includes(k); say='<b>'+NM[k]+':</b> '+(ok?T3.r_ok[k]:T3.r_bad[sel]);
    const i=FRK.indexOf(sel); const nx=FRK.slice(i+1).concat(FRK.slice(0,i)).find(f=>!holder(f)); if(nx) sel=nx; draw(); };
  draw();
}

/* ══ 3.4 Битва у подножия ══ */
L('s3-front');
S2(()=>sc3('s3-bitva-u-bashni',T3.bit_vhod,{trans:'Битва у подножия',btn:'В бой'}));
FRK.forEach(f=>S2(()=>front(f)));
function front(f){
  const s=s3(), a=A3S(), k=a.fr[f]; const img='mg-front-'+f;
  const done=(win)=>{ a.res[f]=win?'win':'lose'; saveST();
    if(win){ sc3(img,[NM[k]+' '+T3.f_win[f]],{go:next}); return; }
    kill(k,'front'); s.stat.lostFront=(s.stat.lostFront||0)+1; saveST();
    sc3(img,sub(T3.f_lose,{kto:NM[k],vesch:VS[k]||'его вещь'}),{go:next}); };
  if(!k){ a.res[f]='gena'; saveST(); sc3(img,[T3.f_intro[f]].concat(T3.f_gena),{go:next}); return; }
  let hard=RIGHT[f].includes(k)?1:1.5;
  const L2=[T3.f_intro[f]]; const run=()=>sc3(img,L2,{btn:'Держать',go:()=>{ const [type,title]=MGT[f];
    mg3({type,title,hard,who:NM[k],noGrade:1,cash:150},r=>done(!!r.win)); }});
  if(f==='babki'){ if(s.ibanat){ L2.push(...T3.f_babki_ibanat); hard*=.75; } if(k==='abend'){ L2.push(...T3.f_babki_abend); hard*=.8; } run(); return; }
  if(f==='snayper'){ L2.push(...T3.f_dro);
    if(s.allies.hasbek&&alive('hasbek')){ sc3('s3-hasbek-na-kryshe',T3.h_vzglyad,{btn:'По щекам',go:()=>mg3({type:'poshch',title:'Пощёчины',noGrade:1,cash:250},r=>{
        if(r.win){ a.dro='musorka'; saveST(); sc3('s3-hasbek-vzglyad',T3.h_win,{go:()=>{ a.res[f]='win'; saveST(); sc3(img,[NM[k]+' '+T3.f_win[f]],{go:next}); }}); }
        else { s.hasbekRevansh=1; saveST(); sc3('s3-hasbek-vzglyad',T3.h_lose,{go:run}); } })}); return; }
    hard*=1.2; }
  run();
}

/* ══ 3.5 Этажи-уроки ══ */
L('s3-etazhi');
S2(()=>sc3('s3-lift-stas',T3.lift,{trans:'Центр. Лифт',btn:'Ехать',go:()=>mg3({type:'lift',title:'Лифт',floor:37,noGrade:1,cash:100},()=>next())}));
S2(()=>sc3('s3-okno-v-dubai',T3.him_vhod,{trans:'Этаж 37. Химия',btn:'Держаться',go:()=>{ s3().heart=1; saveST(); next(); },np:next}));
S2(()=>{ const team=['pasha','andrey'].concat(inTeam('danya')?['danya']:[]);
  fight3({title:'Химия',arena:'a3_arv-himiya',team,hp:7,survive:40,survMax:8,survRate:1.5,noObs:1,cash:300,
    adds:['bab','prob'],add:{bab:babka({tint:TINT.acid,n:'Бабка-лаборантка',spd:.1}),prob:foe('a1_himiya',{tint:TINT.acid,n:'«Я не на химии»',hp:4,shoot:2.4})},addBul:{col:'#9fe060'},
    survLabel:k=>'До выхода: '+Math.ceil(40-k*40)+' с',winFlash:'ПРОШЛИ',
    onTick(G,dt){ G.pt=(G.pt==null?3:G.pt)-dt; if(G.pt<=0){ G.pt=2.2; const a=field(); for(let i=0;i<3;i++) G.marks.push({x:a.x+a.w*(.1+Math.random()*.8),y:a.y+a.h*(.25+Math.random()*.7),t:1.2,r:ARC3.U()*.06,o:{col:'#9fe060'}});
        if(Math.random()<.3) ARC3.say(G,pick3(['Даня','Андрей']),pick3(['Пробирка! Ложись!','Не в зелёное!','Тут даже воздух токсичный, блять.'])); } },
    intro:[['Даня','Пробирки рвутся по кругу. Зелёные круги — бегом оттуда.']],
    ouch:['КИСЛОТА!','ПШШШ!','ХИМИЯ!'],loseLine:'Растворился. Даже кроксы.'},next); });
S2(()=>{ const s=s3();
  if(!inTeam('danya')){ next(); return; }
  sc3('s3-okno-v-dubai',T3.him_okno,{go:()=>{
    if(s.danya==='ugovor'){ sc3('s3-okno-v-dubai',T3.him_ugovor,{go:next}); return; }
    sc3('s3-okno-v-dubai',T3.him_sila,{btn:'Закрыть окно',go:()=>mg3({type:'okno',title:'Окно в Дубай',noGrade:1,noCash:1,cash:0},r=>{ s.danyaMolchit=1; saveST();
      sc3('s3-okno-v-dubai',r.win?T3.him_sila_win:T3.him_sila_lose,{go:next}); })}); }}); });
S2(()=>{ const s=s3(); if(!inTeam('danya')){ next(); return; } s.danyaDown=1; saveST(); sc3('s3-shahta-danya',s.danyaMolchit?T3.him_shahta.slice(0,2).concat(T3.him_shahta_tiho):T3.him_shahta); });
L('s3-obzh');
S2(()=>mg3({type:'lift',title:'Лифт',floor:88,hard:1.2,noGrade:1,cash:100},()=>next()));
S2(()=>sc3('sk-zavuch',T3.obzh_vhod,{trans:'Этаж 88. ОБЖ',btn:'Пересдать'}));
S2(()=>fight3({title:'ОБЖ',arena:'a3_arv-obzh',boss:'voenruk',bossName:'Бабка-военрук',bossImg:'a3_boss-voenruk',bossHpU:95,hp:7,team:['pasha','andrey'],cash:400,
  adds:['bab','bab2'],add:{bab:babka({tint:'hue-rotate(60deg) saturate(.8)',n:'Бабка в противогазе',spd:.1}),bab2:babka({hp:4,shoot:2.4,tint:'hue-rotate(60deg)',n:'Бабка-санинструктор'})},addBul:{col:'#9cc06a'},
  waves:[{n:5,t:'ВЗВОД БАБОК',say:['Бабка-военрук','Взвод! Противогазы надеть! Внуков — в окоп!']}],bossAdds:2,
  bul:{col:'#9cc06a',r:9},rainBul:{img:'a1_o-banki',r:16},
  pats:[['aim','ring'],['rain','aim','summon'],['dash','dash','burst','rain']],
  onTick(G,dt){ const b=G.boss; if(!b||b.hp<=0) return; G.gt=(G.gt==null?6:G.gt)-dt;
    if(b.ph===1&&G.gt<=0){ G.gt=9; gas(G); }
    if(b.ph===2&&G.gt<=0){ G.gt=7; gas(G); } },
  onDraw(G,cx){ const a=field(), me=G.me; if(!me) return; const r=ARC3.U()*.42; cx.save(); const g=cx.createRadialGradient(me.x,me.y-me.h*.4,r*.35,me.x,me.y-me.h*.4,r);
    g.addColorStop(0,'rgba(60,64,52,0)'); g.addColorStop(1,'rgba(60,64,52,'+(G.gas>0?.9:.68)+')'); cx.fillStyle=g; cx.fillRect(a.x,a.y,a.w,a.h); cx.restore(); },
  onPhase(G,b,ph){ if(ph===2){ ARC3.flash(G,'УЧЕБНАЯ ГРАНАТА','#9cc06a'); ARC3.say(G,'Бабка-военрук','Граната учебная! Почему взрывается? По уставу!'); }
    else { ARC3.flash(G,'ИТОГОВАЯ','#e0644c'); ARC3.say(G,'Бабка-военрук','Разгильдяй, встать! Клюка заряжена!'); } },
  intro:[['Бабка-военрук','Газы! Противогаз за норматив, внучок. Не успел — двойка и кашель.'],['Андрей','Видно на шаг. Держись ближе, бей что видишь.']],
  taunts:['Разгильдяй, встать!','То была четвертная. А это итоговая.','Норматив — семь секунд. Ты не уложился.','Медаль за ГТО у меня. У тебя — кроксы.'],
  ouch:['ГАЗЫ!','НОРМАТИВ!','ДВА!'],loseLine:'Не сдал ОБЖ. Ни в этой жизни, ни в следующей.'},next));
function gas(G){ const host=document.getElementById('arc'); ARC3.flash(G,'ГАЗЫ!','#9cc06a'); ARC3.say(G,'Бабка-военрук','Газы! Норматив пошёл!'); G.gas=2.2;
  const b=document.createElement('button'); b.className='agas'; b.innerHTML='<img alt="" src="'+A3('ic-protivogaz')+'"><span>ПРОТИВОГАЗ</span>';
  b.style.cssText='position:absolute;z-index:9;left:'+(18+Math.random()*50)+'%;top:'+(28+Math.random()*30)+'%;background:#2b2a24;border:3px solid #9cc06a;border-radius:14px;padding:6px 10px;color:#fff6d8;font:900 12px system-ui;display:flex;flex-direction:column;align-items:center;box-shadow:0 0 18px #9cc06a';
  b.querySelector('img').style.cssText='width:56px;height:56px;object-fit:contain';
  let ok=false; b.onpointerdown=e=>{ e.preventDefault(); e.stopPropagation(); ok=true; b.remove(); ARC3.pop(G,G.me.x,G.me.y-G.me.h,'НАДЕЛ','#9fe060'); };
  host.appendChild(b); const st=ARC3.state();
  setTimeout(()=>{ b.remove(); G.gas=0; if(!ok&&ARC3.state()===st&&!G.over){ ARC3.hurt(G,1,true); ARC3.pop(G,G.me.x,G.me.y-G.me.h,'НАДЫШАЛСЯ','#e0644c'); } },2200); }
S2(()=>sc3('sk-zavuch',T3.obzh_win,{btn:'Наверх',go:()=>{ s3().heart=1; saveST(); next(); },np:next}));

/* ══ 3.6 Бухгалтерия: Н.О. ══ */
L('s3-no');
S2(()=>sc3('s3-t-no-pensii',T3.no_vhod,{trans:'Этаж 99. Бухгалтерия',btn:'Драться'}));
S2(()=>fight3({title:'Бухгалтерия',arena:'a3_arv-buhgalteriya',boss:'no',bossName:'Н.О.',bossImg:'a3_boss-no',bossHpU:105,hp:7,team:['pasha','andrey'],cash:600,
  adds:['buh','ohr'],add:{buh:babka({tint:TINT.gold,n:'Бабка-бухгалтер',spd:.1}),ohr:babka({hp:5,shoot:2.2,tint:TINT.gold,n:'Бабка-кассир'})},addBul:{img:'otz-lifchik',r:12},
  waves:[{n:5,t:'БУХГАЛТЕРИЯ',say:['Н.О.','Девочки, у мальчиков долг. Взыщите.']}],bossAdds:2,
  bul:{img:'pr-dvoyka',r:15},rainBul:{col:'#f0c860',r:9},
  pats:[['aim','rain'],['aim','ring','summon'],['rain','rain','burst','dash']],
  onTick(G,dt){ const b=G.boss; if(!b||b.hp<=0) return;
    if(b.ph===1){ G.rt=(G.rt==null?4:G.rt)-dt; if(G.rt<=0){ G.rt=4.5; const a=field(); const x=a.x+a.w*(.15+Math.random()*.7), y=a.y+a.h*(.45+Math.random()*.5); G.marks.push({x,y,t:1.4,r:ARC3.U()*.07,o:{col:'#9fc2d8'}}); ARC3.pop(G,x,y,pick3(['ЖИ-ШИ','ЧА-ЩА','НЕ С ГЛАГОЛАМИ']),'#9fc2d8'); } }
    G.cfg.dmgKid=b.ph===2?{pasha:.55}:{}; },
  onPhase(G,b,ph){ if(ph===2){ ARC3.flash(G,'ОШИБКА','#e0644c'); ARC3.say(G,'Н.О.','Фигма, у тебя в каждой букве ошибка. Пиши «похуй» через «ю».'); ARC3.say(G,'Андрей','Паша мажет! Переключай на меня!'); }
    else { ARC3.flash(G,'ВЕРТОЛЁТ','#9fc2d8'); ARC3.say(G,'Н.О.','Вертолёт! Пенсии — в воздух! Мне — в Дубай!'); } },
  intro:[['Н.О.','Учебник русского, четыреста страниц. По голове — как кирпич.'],['Андрей','Красные круги — правила. Не наступай на правила. Впервые в жизни.']],
  taunts:['Жи-ши пиши с «и», внучок.','Пенсия — это не деньги. Это настроение.','Я ничего не брала. Я распределяла.','Вы мне должны. Все. С процентами.'],
  ouch:['УЧЕБНИКОМ!','ОШИБКА!','ДВА!'],loseLine:'Тебя списали. Как пенсию.'},next));
S2(()=>{ const s=s3(), a=A3S(); sc3('s3-t-no-pensii',T3.no_win.concat(T3.no_vybor),{choices:[
  {t:'Сдать в эфир',go:()=>{ a.no='efir'; saveST(); memo('Н.О. это запомнит.'); sc3('sk-stryomnaya',T3.no_efir,{go:next}); }},
  {t:'Отпустить',alt:1,go:()=>{ a.no='otpusk'; saveST(); memo('Н.О. это запомнит.'); sc3('s3-t-no-pensii',T3.no_otpusk,{go:next}); }},
  {t:'Раздать пенсии',go:()=>{ a.no='pensii'; saveST(); memo('Бабки это запомнят.'); sc3('s3-t-no-pensii',T3.no_pensii,{go:next}); }}]}); });

/* ══ 3.7 Крыша. Кабинет директора ══ */
L('s3-vv');
S2(()=>sc3('s3-vv-za-partoy',T3.vv_vhod.concat(T3.vv_stavka),{trans:'Крыша. Кабинет директора',choices:[
  {t:'Дать',go:()=>{ A3S().stavka=1; saveST(); memo('Андрей это запомнит.'); sc3('s3-vv-za-partoy',T3.vv_dal,{go:next}); }},
  {t:'Не давать',alt:1,go:()=>{ A3S().stavka=0; saveST(); memo('Андрей это запомнит.'); sc3('s3-vv-za-partoy',T3.vv_nedal,{go:next}); }}]}));
/* бой 1: директор с перчаткой */
const CARDS=[['ВАТНЫЕ НОГИ','ic-st-vatnye-nogi'],['ГРАВИТАЦИЯ','ic-st-gravitaciya'],['ЗАМЕДЛЕНИЕ','ic-st-zamedlenie'],['СНАЙПЕР','ic-st-oglushen']];
S2(()=>{ const s=s3();
  fight3({title:'ВВ',arena:'a3_arv-klass-vv',boss:'vv',bossName:'ВВ',bossImg:'a3_boss-vv',bossHpU:72,hp:8,team:['pasha','andrey'],layers:1,noObs:1,cash:700,
    adds:['otl'],add:{otl:foe('a1_himiya',{tint:TINT.glitch,n:'Отличник-голограмма',hp:4,shoot:2.4})},addBul:{col:'#ff5a4a'},
    waves:[],bossAdds:1,
    bul:{col:'#ff5a4a',r:9},rainBul:{img:'a1_o-font',r:13},
    pats:[['aim','ring','rain'],['aim','rain','dash','summon'],['burst','rain','ring','dash']],
    onStart:G=>{ const a=field(); [.25,.75,.5].forEach((x,i)=>ARC3.addLayer(G,{img:'a1_o-parta',x:a.x+a.w*x,y:a.y+a.h*(.62+.12*(i%2))})); },
    onBoss(G,b){ G.ct=3; G.ci=-1; G.zt=12; },
    onTick(G,dt){ const b=G.boss, me=G.me; if(!b||b.hp<=0) return;
      G.cfg.bossSpeed=b.hp>b.max*.67?0:1;
      G.ct-=dt; if(G.ct<=0){ G.ct=16; G.ci=(G.ci+1)%CARDS.length; G.cfg.fireK=1; ARC3.flash(G,'КАРТА: '+CARDS[G.ci][0],'#ff5a4a'); ARC3.say(G,'ВВ',pick3(['*стук указкой по парте*','Новая тема урока.','Записываем.'])); }
      const c=G.ci; if(c===0) me.slow=Math.max(me.slow||0,.2);
      if(c===1){ me.x+=(b.x-me.x)*dt*.28; me.y+=(b.y-me.y)*dt*.18; }
      if(c===2) G.cfg.fireK=1.9;
      if(c===3){ G.st=(G.st||0)-dt; if(G.st<=0){ G.st=1.3; G.marks.push({x:me.x,y:me.y-me.h*.2,t:1.05,r:ARC3.U()*.055,o:{col:'#ff2a2a'}}); } }
      if(s.ibanat){ G.zt-=dt; if(G.zt<=0){ G.zt=13; ARC3.flash(G,'ЗАМЕЧАНИЕ В ДНЕВНИК','#ff5a4a'); ARC3.say(G,'ВВ','Это что за надпись? Двойка за внешний вид!'); ARC3.hurt(G,1); } } },
    onAttack(G,b,p){ if(Math.random()<.25) ARC3.say(G,'ВВ',G.me.id==='andrey'?'Ставки в школе запрещены.':pick3(['Фигма, к доске.','Дневник на стол.','Сядь ровно.'])); },
    onPhase(G,b,ph){ if(ph===2){ ARC3.flash(G,'ВВ ВСТАЛ ИЗ-ЗА ПАРТЫ','#ff5a4a'); ARC3.say(G,'ВВ','Ну всё. Урок окончен. Начинается перемена.'); }
      else { ARC3.flash(G,'ВИНТОВКА','#ff2a2a'); ARC3.say(G,'Андрей','Он с той самой винтовкой! За парты!'); } },
    intro:[['ВВ','Фигма, к доске.'],['Андрей','Парты — слои. Двигай их, прячься, кидай в него.']],
    taunts:['Фигма, к доске.','Дневник на стол.','Встать, когда директор говорит.','Двадцать лет. Двадцать.'],
    ouch:['ДВА!','К ДОСКЕ!','ЗАМЕЧАНИЕ!'],loseLine:'Оставлен на второй год. Навсегда.'},next); });
S2(()=>sc3('s3-vv-za-partoy',T3.vv1_win.concat(T3.vv_nepomnyu)));
S2(()=>{ const a=A3S(); const L2=T3.vv_karty.slice(); if(a.no==='otpusk') L2.push(...T3.vv_karty_heli); if(a.no==='pensii') L2.push(...T3.vv_karty_babki);
  sc3('s3-vv-srastaetsya',L2.concat(T3.vv_razryv).concat(T3.vv_kosmos),{btn:'Драться'}); });
/* бой 2: Космический ВВ, до трети */
const vv2base=(o)=>Object.assign({title:'Космический ВВ',arena:'a3_arv-razlom',boss:'vv2',bossName:'ВВ',bossImg:'a3_boss-vv2',bossHpU:140,layers:1,noObs:1,
  adds:['zv'],add:{zv:foe('a1_golub',{tint:TINT.cosmos,n:'Формула',spd:.13,kind:'zig',h:.08})},addBul:{col:'#c08aff'},waves:[],bossAdds:1,
  bul:{col:'#c08aff',r:10},rainBul:{img:'a1_o-parta',r:22},
  pats:[['rain','aim'],['ring','aim','rain'],['burst','rain','ring','dash']],
  onStart:G=>{ const a=field(); [.2,.8].forEach((x,i)=>ARC3.addLayer(G,{img:'a1_o-stol',x:a.x+a.w*x,y:a.y+a.h*.7,mirror:1})); },
  onBoss(G,b){ G.pt=4; G.ft=6; },
  onTick(G,dt){ const b=G.boss, me=G.me; if(!b||b.hp<=0) return; const a=field();
    /* колебания: маятник проносится по арене */
    G.pt-=dt; if(G.pt<=0&&!G.pend){ G.pend={t:0,d:Math.max(1.1,2.4-(G.pn||0)*.15),dir:Math.random()<.5?1:-1,warn:1}; G.pn=(G.pn||0)+1; ARC3.flash(G,'T = 2π√(l/g)','#c08aff'); }
    if(G.pend){ const p=G.pend; if(p.warn>0){ p.warn-=dt; } else { p.t+=dt; const k=p.t/p.d, x=p.dir>0?a.x+a.w*k:a.x+a.w*(1-k); p.x=x;
        if(Math.abs(me.x-x)<ARC3.U()*.05&&!(me.inv>0)){ ARC3.hurt(G,1); ARC3.pop(G,me.x,me.y-me.h,'МАЯТНИК','#c08aff'); }
        if(k>=1){ G.pend=null; G.pt=Math.max(3.5,6.5-G.pn*.3); } } }
    /* оптика: столы-зеркала отражают лучи — урон по ВВ, когда стоишь за зеркалом */
    G.ot=(G.ot||0)-dt; if(G.ot<=0){ G.ot=1; G.obs.forEach(t=>{ if(t.mirror&&Math.hypot(me.x-t.x,(me.y-t.y)*1.3)<t.w*.9){ ARC3.hitBoss(G,.012); ARC3.pop(G,t.x,t.y-t.w*.5,'ОТРАЖЕНИЕ','#c08aff'); } }); }
    /* слабое место: формула в воздухе — перетащи слагаемое */
    G.ft-=dt; if(G.ft<=0&&!G.form){ G.ft=11; G.form=ARC3.addLayer(G,{img:'a1_o-font',x:b.x+(Math.random()-.5)*a.w*.3,y:Math.min(a.y+a.h*.8,b.y+a.h*.18),formula:1}); G.form.ox=G.form.x; G.form.oy=G.form.y; ARC3.say(G,'Андрей','Формула! Тащи слагаемое, Паша!'); } },
  onDrag(G,o,v){ if(!o.formula) return; },
  onDrop(G,o){ if(!o.formula) return; if(Math.hypot(o.x-o.ox,o.y-o.oy)>ARC3.U()*.18){ G.obs=G.obs.filter(t=>t!==o); G.form=null; const b=G.boss; if(b){ b.stun=3; ARC3.hitBoss(G,.04); } ARC3.flash(G,'ФОРМУЛА СЛОМАНА','#9fe060'); ARC3.say(G,'ВВ','Это не так решается!'); } },
  onDraw(G,cx){ const a=field(); if(G.pend){ const p=G.pend; const x=p.x!=null?p.x:(p.dir>0?a.x:a.x+a.w); cx.save(); cx.strokeStyle=p.warn>0?'rgba(192,138,255,.4)':'rgba(192,138,255,.95)'; cx.lineWidth=p.warn>0?3:ARC3.U()*.05; cx.setLineDash(p.warn>0?[10,8]:[]);
      cx.beginPath(); cx.moveTo(x,a.y); cx.lineTo(x,a.y+a.h); cx.stroke(); cx.restore(); }
    G.obs.forEach(t=>{ if(t.formula){ cx.save(); cx.font='900 '+Math.round(ARC3.U()*.035)+'px system-ui'; cx.fillStyle='#fff6d8'; cx.textAlign='center'; cx.shadowColor='#c08aff'; cx.shadowBlur=10; cx.fillText('F = m·a + обида',t.x,t.y-t.w*.7); cx.restore(); }
      if(t.mirror){ cx.save(); cx.strokeStyle='rgba(192,138,255,.7)'; cx.lineWidth=2; cx.setLineDash([5,5]); cx.beginPath(); cx.ellipse(t.x,t.y,t.w*.9,t.w*.9/1.3,0,0,7); cx.stroke(); cx.restore(); } }); },
  onPhase(G,b,ph){ if(ph===2){ ARC3.flash(G,'МЕХАНИКА','#c08aff'); ARC3.say(G,'ВВ','Парты падают по параболе. Это физика, Фигма.'); } else { ARC3.flash(G,'ВСЯ ФИЗИКА СРАЗУ','#ff5a4a'); ARC3.say(G,'ВВ','Механика, колебания, оптика. Итоговая контрольная.'); } },
  taunts:['Сила обиды равна массе парты на ускорение.','Фигма равно нулю.','Ты спал. Я — нет.','Период — два пи. У тебя — ноль.'],
  ouch:['ПАРТОЙ!','МАЯТНИК!','ЛУЧ!'],loseLine:'Тебя вычли. Из уравнения.'},o);
L('s3-vv2');
const lostHp=(c,r)=>{ const a=A3S(); const n=Math.max(0,(c.hp||8)-(r&&r.hp!=null?r.hp:c.hp)); a.lost=(a.lost||0)+n; saveST(); if(n) toast2('−'+n+' «Похуй»','каждое сердце в бою с ВВ',1800); };
S2(()=>{ const c=vv2base({hp:8,team:['pasha','andrey'],endAt:.34,winFlash:'ДНО',cash:0,noCash:1,
  intro:[['ВВ','Урок физики. Последний.'],['Андрей','Маятник — уходи с линии. За столами — отражения. Формулы — тащи.']]}); fight3(c,r=>{ lostHp(c,r); next(); }); });
/* «Дно» */
S2(()=>{ const a=A3S(); const L2=T3.dno.slice(); if(a.no==='efir') L2.push(...T3.dno_efir);
  sc3('s3-dno',L2,{choices:[{t:'Встать',cls:'np',go:()=>{ pohuyUp(1); sc3('s3-dno',T3.dno_vstal,{go:next}); }}]}); });
/* Общий сбор 2.0 */
S2(()=>{ const s=s3(), a=A3S(); const L2=T3.sbor_vhod.slice();
  const add=(k,key)=>{ if(alive(k)) L2.push(T3.sbor[key||k]); else if(VS[k]) L2.push(sub([T3.sbor_dead],{vesch:VS[k]})[0]); };
  ['danya','seryoga','misha','senya'].forEach(k=>{ if(s.team.includes(k)||s.dead[k]) add(k); });
  /* остальные выходят молча: момент держат четверо */
  const tiho=[]; if(inTeam('artyom')) tiho.push(T3.NM.artyom);
  ALLYF.forEach(k=>{ if(s.allies[k]&&alive(k)) tiho.push(T3.NM[k]); else if(s.dead[k]&&VS[k]) L2.push(sub([T3.sbor_dead],{vesch:VS[k]})[0]); });
  if(s.allies.hasbek) tiho.push(T3.NM.hasbek); tiho.push(T3.NM.stryomnaya, T3.NM.gena);
  L2.push(T3.sbor_tiho.replace('@list',tiho.join(', ')));
  if(s.allies.nastya&&alive('nastya')) L2.push(T3.sbor_rift[0]); if(s.allies.zhenya&&alive('zhenya')) L2.push(T3.sbor_rift[1]);
  L2.push(...(s.fishka==='andrey'?T3.sbor_andrey.fishka:T3.sbor_andrey.pusto));
  sc3('s3-obshchiy-sbor-2',L2,{trans:'Общий сбор 2.0',btn:'Добить'}); });
S2(()=>{ const s=s3(); const team=['pasha','andrey'].concat(['danya','seryoga','misha','senya','artyom'].filter(inTeam));
  const c=vv2base({hp:9,team,bossStart:.34,cash:900,winFlash:'ПЕРЧАТКА МИГАЕТ',
    intro:[['Андрей','Все здесь. Все на него. Ставлю всё!']]}); fight3(c,r=>{ lostHp(c,r); next(); }); });

/* ══ 3.9 Перчатка и бросок ══ */
L('s3-qte');
S2(()=>sc3('s3-vv-kosmos',T3.qte_vhod,{btn:'Сорвать',go:()=>{ const s=s3(); const chain=1+arrivals().length+(s.allies.hasbek?1:0)+2;
  mg3({type:'perchatka',title:'Сорвать перчатку',chain,noGrade:1,cash:0,noCash:1},r=>{ const a=A3S(); a.qte=r.win?0:Math.max(1,r.score||1); saveST(); next(); }); }}));
S2(()=>{ const s=s3(), a=A3S();
  const thenBrosok=()=>sc3('s3-brosok',T3.qte_brosok,{go:next});
  if(!a.qte){ thenBrosok(); return; }
  if(a.qte===1&&s.fishka==='andrey'){ sc3('s3-andrey-fishka',T3.qte_fishka,{go:thenBrosok}); return; }
  kill('andrey','qte'); sc3('s3-andrey-pod-udar',T3.qte_smert,{go:thenBrosok}); });

/* ══ 3.10 Щелчок ══ */
L('s3-snap');
S2(()=>{ const s=s3(), a=A3S();
  const opts=[]; if(alive('andrey')) opts.push('andrey'); if(alive('danya')&&s.team.includes('danya')) opts.push('danya');
  if(!opts.length){ FIGHTERS.filter(inTeam).concat(ALLYF.filter(k=>s.allies[k]&&alive(k))).slice(0,3).forEach(k=>opts.push(k)); }
  const ch=opts.map((k,i)=>({t:NM[k],alt:i%2,go:()=>snap(k)})); if(!ch.length) ch.push({t:'Щёлкнуть одному',go:()=>snap(null)});
  sc3('s3-vv-umiraet',T3.sh_vv.concat([T3.sh_q]),{choices:ch}); });
function snap(k){ const s=s3(), a=A3S(); a.holder=k||'alone'; saveST();
  const self=Math.max(0,s.pohuy-(a.lost||0)); const betOk=a.stavka&&alive('andrey'); const tot=self+(betOk?3:0);
  const pashaLives=tot>=PMAX3; const both=self>=PMAX3&&betOk; a.self=self; a.tot=tot; saveST();
  const L2=[]; const hold=k==='andrey'?T3.sh_hold.andrey:k==='danya'?T3.sh_hold.danya:k?sub(T3.sh_hold.other,{kto:NM[k]}):T3.sh_hold.alone; L2.push(...hold);
  if(a.stavka) L2.push(...(betOk?T3.sh_stavka:T3.sh_sgorela));
  L2.push(...T3.sh_flip); L2.push(...T3.sh_snap);
  const fr=k==='andrey'?'s3-shchelchok-andrey':k==='danya'?'s3-shchelchok-danya':'s3-shchelchok-pasha';
  sc3(fr,L2,{onLine:(i)=>{ if(i===hold.length) pills3(true); },go:()=>{
    const out=[];
    if(k&&!both){ kill(k,'snap'); out.push(...sub(T3.sh_hold_dies,{kto:NM[k],vesch:VS[k]||'его вещь'})); }
    else if(k&&both) out.push(...T3.sh_both);
    if(!pashaLives){ kill('pasha','snap'); out.push(...T3.sh_pasha_dies); }
    if(!out.length){ next(); return; } sc3(pashaLives?fr:'s3-shchelchok-pasha',out,{go:next}); }}); }

/* ══ 3.11 После щелчка ══ */
S2(()=>{ const s=s3(); const L2=T3.posle.filter((l,i)=>!(i>=2&&i<=4)||inTeam('misha'));
  const both=alive('pasha')&&alive('andrey'), gr=both?'s3-galstuk-rassvet':'s3-galstuk-pusto';
  const PV=T3.posle_vv.map(l=>l&&l.img==='s3-galstuk-rassvet'?{img:gr}:l).filter(l=>alive('pasha')||!(l&&l.img==='s3-vv-umiraet'));
  sc3(gr,L2.concat(PV).concat(T3.posle_stiralki),{trans:'Рассвет'}); });
S2(()=>{ const s=s3(), k=s.doorFriend; if(!k||!alive('pasha')){ next(); return; }
  const fr={seryoga:'s3-razlom-seryoga',misha:'s3-razlom-misha',senya:'s3-razlom-senya'}[k]||'s3-razlom-drug';
  sc3(fr,sub(T3.posle_dver,{kto:NM[k]})); });

/* ══ Эпилог: дача ══ */
L('s3-dacha');
function ending(){ const s=s3(); const core=['pasha','andrey','danya','seryoga','misha','senya'];
  const liv=core.filter(k=>!s.dead[k]); const deadF=['andrey','danya','seryoga','misha','senya','artyom'].filter(k=>s.dead[k]); const deadA=ALLYF.filter(k=>s.dead[k]);
  if(!liv.length) return {k:'nikto',liv,deadF,deadA};
  if(liv.length===1) return {k:'odin',liv,deadF,deadA};
  if(s.dead.pasha) return {k:'posl',liv,deadF,deadA};
  if(deadF.length) return {k:'cena',liv,deadF,deadA};
  if(deadA.length) return {k:'pochti',liv,deadF,deadA};
  return {k:'vse',liv,deadF,deadA}; }
const vlist=ks=>{ const v=ks.map(k=>VS[k]).filter(Boolean); return v.length>1?v.slice(0,-1).join(', ')+' и '+v[v.length-1]:(v[0]||''); };
const tostK=()=>['danya','seryoga','misha','senya','andrey','artyom','pasha'].find(k=>alive(k)&&(k==='andrey'||k==='pasha'||s3().team.includes(k)))||'pasha';
/* призраки силы: погибшие стоят вдалеке и смотрят на стол */
// кадр дачи: в нём не должно сидеть мёртвых — берём кадр, где за столом только живые
function dachaImg(){ const a=alive;
  if(a('pasha')){ if(['danya','seryoga','misha','senya','andrey'].every(a)) return 's3-dacha-pochti-vse'; return a('andrey')?'s3-dacha-cena-pobedy':'s3-dacha-vsyo-naprasno'; }
  return ['danya','seryoga','misha','senya'].every(a)?'s3-dacha-posledniy-shchelchok':'s3-t-dacha'; }
const GHOSTS=['pasha','andrey','danya','seryoga','misha','senya','artyom','mehanik','milf','pol','lm','abend'];
const ghostKeys=()=>GHOSTS.filter(k=>s3().dead[k]);
// отдельная сцена: призраки крупно у края сада, проявляются по одному
function ovGhosts(ks,Lt){ Lt=Lt||[14,52,30,38]; const n=ks.length, nf=n>6?Math.ceil(n/2):n;
  const img=(k,x,b,h,d)=>'<img class="gh" src="art3/boy/gh_'+k+'.webp" alt="" style="left:'+x.toFixed(1)+'%;bottom:'+b+'%;height:'+h+'%;animation-delay:'+d.toFixed(2)+'s,'+(d*1.3).toFixed(1)+'s">';
  if(n<=6){ const sp=Math.min(76,14*n); return {cls:'ghosts',html:ks.map((k,i)=>img(k,n<2?50:50-sp/2+sp*i/(n-1),Lt[0],Lt[1],.6+i*.45)).join('')}; }
  // много погибших: два ряда вперемешку, задний ряд в промежутках
  const X=i=>10+80*i/(n-1); let h='';
  ks.slice(nf).forEach((k,i)=>{ h+=img(k,X(2*i+1),Lt[2],Lt[3],.6+i*.45); });
  ks.slice(0,nf).forEach((k,i)=>{ h+=img(k,X(Math.min(2*i,n-1)),Lt[0],Lt[1],.6+(n-nf+i)*.45); });
  return {cls:'ghosts',html:h}; }
const glist=ks=>{ const v=ks.map(k=>NM[k]); return v.length>1?v.slice(0,-1).join(', ')+' и '+v[v.length-1]:(v[0]||''); };
function ghostLines(ks){ const P=alive('pasha');
  const L=(P?sub(T3.g_vhod,{kto:'Паша'}):T3.g_vhod_nikto).concat(sub(T3.g_stoyat,{ghosts:glist(ks),stoyat:ks.length>1?'стоят':'стоит'})).concat(P?T3.g_pasha_vidit:T3.g_nikto);
  if(ks.includes('andrey')&&P) L.push(T3.g_andrey); L.push(T3.g_uhod); return L; }
S2(()=>{ const s=s3(), E=ending(); s.ending=E.k; saveST();
  const dead=E.deadF.concat(E.deadA); const m={veschi:vlist(dead),tost:NM[tostK()],kto:NM[E.liv[0]]};
  let img='s3-dacha', L2;
  if(E.k==='vse'){ L2=T3.d_vse; }
  else if(E.k==='pochti'){ img=dachaImg(); L2=sub(T3.d_pochti,m); }
  else if(E.k==='cena'){ img=dachaImg(); L2=sub(T3.d_cena,m); if(s.dead.danya) L2=L2.concat(sub(T3.d_cena_danya,m)); }
  else if(E.k==='nikto'){ img='s3-t-dacha'; L2=sub(T3.d_nikto,m); }
  else if(E.k==='posl'){ img=dachaImg(); L2=sub(T3.d_posl,m).map(l=>l&&l.img?{img}:l); }
  else { img=E.liv[0]==='pasha'?'s3-dacha-vsyo-naprasno':'s3-t-dacha'; L2=sub(T3.d_odin,m).map(l=>l&&l.img?{img}:l); }
  sc3(img,L2,{trans:T3.d_title}); });
const ghostFade=L2=>i=>{ const ov=document.querySelector('.s3ov.ghosts'); if(ov) ov.classList.toggle('uhod',i===L2.length-1); };
const ghostScene=()=>ghostKeys().length&&s3().ending!=='nikto';
/* выжил только Паша: пародия на «Возвращение джедая» — мангал, праздник, призраки в темноте сада (Arseniy) */
const jedi=()=>s3().ending==='odin'&&alive('pasha');
S2(()=>{ if(!ghostScene()||!jedi()){ next(); return; } sc3('s3-dacha-mangal',T3.jd_mangal); });
S2(()=>{ if(!ghostScene()||!jedi()){ next(); return; } sc3('s3-dacha-prazdnik',T3.jd_prazdnik); });
S2(()=>{ if(!ghostScene()){ next(); return; } const GK=ghostKeys();
  if(!jedi()){ const P=alive('pasha'), L2=ghostLines(GK); sc3(P?'s3-dacha-prizraki':'s3-dacha-prizraki-vecher',L2,{overlay:ovGhosts(GK,P?[12,54,29,38]:[33,44,43,31]),onLine:ghostFade(L2)}); return; }
  const G=glist(GK); let L2=T3.jd_vhod.concat(sub(T3.jd_stoyat,{Ghosts:G.charAt(0).toUpperCase()+G.slice(1)}));
  if(GK.includes('seryoga')) L2.push(T3.jd_seryoga); if(GK.includes('misha')) L2.push(T3.jd_misha); if(GK.includes('andrey')) L2.push(T3.g_andrey);
  L2=L2.concat(T3.jd_tost,[T3.jd_uhod]);
  const ov=ovGhosts(GK,[14,50,30,36]); ov.cls='ghosts jedi';
  sc3('s3-dacha-prizraki-noch',L2,{overlay:ov,onLine:ghostFade(L2)}); });
S2(()=>{ const s=s3(); if(!alive('pasha')||s.ending==='odin'){ next(); return; } sc3('s3-gena-klyuchi',T3.d_klyuchi); });
S2(()=>{ const s=s3(); const m={dan:NM[inTeam('danya')?'danya':tostK()]};
  const L2=s.ending==='nikto'?T3.d_2240_nikto:s.ending==='odin'?T3.d_2240_odin:s.ending==='posl'?sub(T3.d_2240_bez_pashi,m):sub(T3.d_2240,m);
  const f2240=s.ending==='nikto'?'s3-t-dacha':s.ending==='odin'?(alive('pasha')?'s3-dacha-vsyo-naprasno':'s3-t-dacha'):!alive('pasha')?dachaImg():(alive('danya')&&alive('seryoga')?'s3-dacha-2240':'s3-dacha-2240-pasha');
  sc3(f2240,L2.map(l=>l&&l.img?{img:f2240}:l),{go:next}); });

/* ══ Титры ══ */
S2(()=>titryFin3(next));
function titryFin3(go){
  const s=s3(), a=A3S(); show('cred2'); let el=document.getElementById('cred2'); if(!el){ el=document.createElement('div'); el.id='cred2'; el.className='scr'; document.body.appendChild(el); show('cred2'); }
  const role=(k,r)=>{ const d=s.dead[k]; return d?(k===s.doorFriend?r+' · держал разлом. Не догнал':r+(['lm','nastya','zhenya'].includes(k)?' · погибла в бою за Беляево':' · погиб в бою за Беляево')):r; };
  const C=[['a3_pasha','Паша Фигма',role('pasha','Похуистмен. Которому оказалось не похуй')],['a3_andrey','Андрей',role('andrey','Ставил на всё. Один раз — на друга')],
    ['a3_danya','Даня Кукоцкий',role('danya','Капитан Заебался')]];
  [['seryoga','Серёга Штык-Ножов','Прапор Хуяпор'],['misha','Миша Овердрафтов','Хан Залупей'],['senya','Сеня Дериватов','Ёбакс'],['artyom','Артём','Брат. Это не ирония']].forEach(([k,n,r])=>{ if(s.team.includes(k)||s.dead[k]) C.push(['a3_'+k,n,role(k,r)]); });
  C.push(['sk-stryomnaya','Доктор Стрёмная','Ведущая «Жить херово». Это норма'],['sk-gena','Гена Пукин','Сосед. Обувь, апгрейды, футболки']);
  if(s.allies.hasbek) C.push(['sk-hasbek','Хасбек','Разобьёт. Всех. Потом']);
  [['mehanik','s3-mehanik-mclaren','Механик-Базуки','Починил всё, кроме ВВ'],['milf','s3-milf-gauptvahta','Милф Хантер','Широкая спина'],['pol','s3-pol-stena','Пол МС','HR Газпрома'],
   ['lm','s3-lm-pyaterka','ЛМ','Учительница. Пять авансом'],['abend','sk-abendshtern','Абендштерн','Был утренней звездой. Стал вечерней'],['nastya','s3-nastya-kafe','Настя','Держала проход'],['zhenya','s3-zhenya-stranica','Женя','Держала проход']]
    .forEach(([k,im,n,r])=>{ if(s.allies[k]||s.dead[k]) C.push([im,n,role(k,r)]); });
  C.push(['sk-gigachad','Гигачад','Игрок 2. Соединение потеряно'],['sk-vv','ВВ','Директор школы. Урок окончен'],['a3_boss-no','Н.О.','Главная бабка']);
  const F=T3.fates; const fate=[F.no[a.no||'otpusk'],F.stas,F.dro[a.dro==='musorka'?'musorka':'sidit'],F.bobr,F.gena];
  const FI=['a3_boss-no','sk-stas2','sk-drobigan','sk-bobr','sk-gena'];
  fate.forEach((f,i)=>C.push([FI[i],f[0],f[1],1]));
  el.innerHTML='<div class="c2card"><div class="c2pic"></div><i class="c2line"></i><b class="c2name"></b><span class="c2role"></span></div>';
  C.forEach(([k])=>{ const im=new Image(); im.src=A3(k); });
  const card=el.querySelector('.c2card'), pic=el.querySelector('.c2pic'), nm=el.querySelector('.c2name'), rl=el.querySelector('.c2role');
  let i=0, done=false, T=null;
  const fin=()=>{ if(done) return; done=true; clearTimeout(T); el.onclick=null; go(); };
  const last=()=>{ card.classList.remove('on'); setTimeout(()=>{ if(done) return; card.className='c2card c2end';
      card.innerHTML='<b class="c2title">МЕСИТЕЛИ: <em>ФИНАЛ</em></b><i class="c2line"></i><span class="c2sub">Серия третья. Заключительная</span><span class="c2studio">4 Gada Studios</span>';
      void card.offsetWidth; card.classList.add('on'); T=setTimeout(fin,6000); },700); };
  const st=()=>{ if(done) return; if(i>=C.length){ last(); return; } card.classList.remove('on');
    setTimeout(()=>{ if(done) return; const [k,n,r,isF]=C[i++]; pic.style.backgroundImage="url('"+A3(k)+"')"; pic.style.backgroundSize=/^a3_/.test(k)?'contain':''; pic.style.backgroundRepeat='no-repeat'; pic.style.backgroundPosition=/^a3_/.test(k)?'center bottom':''; pic.style.filter=/погиб|догоняет/.test(r)?'grayscale(1)':''; nm.textContent=n; rl.textContent=(isF?'Что стало: ':'')+r;
      void card.offsetWidth; card.classList.add('on'); T=setTimeout(st,3300); }, i===0?80:600); };
  el.onclick=()=>{ if(i>=C.length) return; clearTimeout(T); st(); };
  st();
}
S2(()=>sc3('s3-postkredity-gosha',T3.posle_titry,{btn:'Итоги'}));

/* ══ Статистика ══ */
S2(()=>stat3());
function stat3(){
  const s=s3(), a=A3S(); show('stat2'); const el=$('#stat2'); s.finished=1; saveST();
  const dead=['andrey','danya','seryoga','misha','senya','artyom'].concat(ALLYF).filter(k=>s.dead[k]&&k!=='pasha');
  const rows=[
    ['Допрос Андрея',(s.stat.lies?'Напиздел '+s.stat.lies+' раз':'Честно'),s.stat.lies?73:27,'73% игроков соврали Андрею в первые пять минут. Он записал каждого.'],
    ['Багажник',s.allies.hasbek?'Открыл':'Свалил',s.allies.hasbek?68:32,'68% открыли багажник. 32% решили, что там шаурма.'],
    ['Фишка',s.fishka==='andrey'?'Отдал Андрею':'Оставил себе',s.fishka==='andrey'?57:43,'57% отдали фишку. Андрей её чуть не поставил через минуту.'],
    ['Даня',s.danya==='ugovor'?'Уговорил':'Вытащил силой',s.danya==='ugovor'?61:39,'39% вытащили Даню силой. Он до сих пор молчит.'],
    ['Ibanat',s.ibanat?'Надел':'Не надел',s.ibanat?84:16,'84% надели. Гена продал ещё сорок тысяч штук.'],
    ['Н.О.',{efir:'Сдал в эфир',otpusk:'Отпустил',pensii:'Раздал пенсии'}[a.no]||'—',{efir:41,otpusk:12,pensii:47}[a.no]||0,'47% раздали пенсии. Бабки до сих пор считают.'],
    ['Ставка Андрея',a.stavka?'Дал поставить':'Не дал',a.stavka?66:34,'66% дали Андрею поставить на Пашу. Впервые в истории он выиграл.'],
    ['Щелчок','Перчатку держал: '+(a.holder==='alone'?'никто':NM[a.holder]||'—'),a.holder==='andrey'?52:a.holder==='danya'?44:4,'52% доверили перчатку Андрею. Логично: ему не впервой всё проебать.']];
  const endN={vse:'Все живы',pochti:'Почти все',cena:'Цена победы',posl:'Последний щелчок',odin:'Всё напрасно',nikto:'Никого'}[s.ending]||'—';
  const endP={vse:9,pochti:17,cena:46,posl:23,odin:5,nikto:2}[s.ending]||0;
  el.innerHTML='<div class="stw"><h2>Как играли другие</h2>'+rows.map(r=>'<div class="str"><div class="sth"><b>'+r[0]+'</b><span>ты: '+r[1]+'</span></div>'+
    '<div class="stb"><i style="width:0" data-w="'+r[2]+'"></i><em>'+r[2]+'%</em></div><p>'+r[3]+'</p></div>').join('')+
    '<div class="str"><div class="sth"><b>Шкала «Похуй»</b><span>'+(a.tot||0)+' из '+PMAX3+'</span></div><p>'+((a.tot||0)>=PMAX3?'Тебе было похуй ровно настолько, чтобы в конце стало не похуй.':'Похуя не хватило. Оказалось, это важно.')+'</p></div>'+
    '<div class="str"><div class="sth"><b>Сколько друзей ты проебал</b><span>'+dead.length+'</span></div><p>'+(dead.length?'Вещи на стульях: '+vlist(dead)+'.':'Ни одного. Ты в 9% игроков. Остальные 91% плачут на даче.')+'</p></div>'+
    '<div class="str"><div class="sth"><b>Концовка</b><span>'+endN+'</span></div><div class="stb"><i style="width:0" data-w="'+endP+'"></i><em>'+endP+'%</em></div></div>'+
    '<div class="stf">Это была последняя серия. Спасибо, что было не похуй.</div><button class="nx" id="st3-menu">В меню</button></div>';
  setTimeout(()=>el.querySelectorAll('.stb i').forEach(i=>i.style.width=i.dataset.w+'%'),80);
  $('#st3-menu').onclick=()=>{ stopMus(); pills3(false); show('menu'); };
}

s3Ready();
})();
