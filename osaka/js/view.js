// ---------- 사진, 상세 화면, 하루 미리보기, 주문 카드 ----------
Object.assign(IC,{prev:'M15 5l-7 7l7 7',sound:'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11',photo:'M4 5h16v14H4zM4 16l4.500-4.500l4 4l3-3L20 17M15 9h.01',zoom:'M10.500 4a6.500 6.500 0 1 0 0 13a6.500 6.500 0 0 0 0-13M15.500 15.500L20 20M10.500 8v5M8 10.500h5',pen:'M4 20l1-4L16.500 4.500l3 3L8 19z',story:'M7 3h10v18H7zM3 6v12M21 6v12',link:'M10 14l10-10M14 4h6v6M18 14v6H4V6h6',swap:'M4 8h14l-3-3M20 16H6l3 3',stamp:'M9 4h6v3q0 2-1 3v3h4v3H6v-3h4v-3q-1-1-1-3zM5 20h14'});
const PHX=typeof PH==='undefined'?{}:PH,PMX=typeof PM==='undefined'?{}:PM;
const phs=ref=>(PMX[ref]||[]).flatMap(k=>(PHX[k]||[]).map(p=>({f:'ph/'+p[0]+'.webp',s:'ph/s/'+p[0]+'.webp',c:p[1],a:p[2],l:p[3],u:p[4]})));
const cov1=ref=>phs(ref)[0];
const pimg=(p,small)=>`<img src="${small?p.s:p.f}" alt="${esc(p.c)}" loading="lazy" decoding="async" draggable="false">`;
// 작은 썸네일: 사진이 있으면 사진, 없으면 그림
const thumb=(ref,art)=>{const p=cov1(ref);return p?pimg(p,1):pic(art)};
const wonK=y=>{const v=y*S.rate/1e6;return (v>=9.95?Math.round(v*10)/10:v.toFixed(1))+'만 원'};
// 소리로 읽기
const canSay='speechSynthesis' in window;
function say(t){if(!canSay)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='ja-JP';u.rate=.88;const v=speechSynthesis.getVoices().find(v=>/^ja/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}
const sayBtn=(t,c='')=>canSay?`<button class="sb ${c}" data-say="${esc(t)}" aria-label="일본어로 듣기">${icon('sound')}</button>`:'';
function big(ja,ko,rd=''){const o=document.createElement('div');o.className='bigt';o.setAttribute('role','dialog');o.innerHTML=`<b lang="ja">${esc(ja)}</b>${rd?`<span>${esc(rd)}</span>`:''}<span class="bk">${esc(ko)}</span><div>${canSay?`<button class="bt" data-say="${esc(ja)}">${icon('sound')}음성 재생</button>`:''}<button class="bt" id="bgx">닫기</button></div>`;document.body.append(o);o.querySelector('#bgx').onclick=()=>o.remove();o.querySelector('#bgx').focus()}

// ---------- 돈: 하루 상한 안에서만 ----------
const capY=()=>Math.floor(S.cap/S.rate*100),mealY=()=>Math.floor(S.capK/S.rate*100);
const SHMIN=4000,SHFIT=()=>[4000,8000,1e6][S.lvl];
let PLN={};
function dayPlan(d){if(PLN[d.id])return PLN[d.id];const on=d.st.filter(x=>!S.off[x.id]),lv={},cut=new Set(),cap=capY();let t=legs(d).reduce((a,l)=>a+(l.gy||0),0);
 on.forEach(x=>{if(Array.isArray(x.y)){let v=S.lv[x.id]??S.lvl;while(x.c==='wagyu'&&v>0&&x.y[v]>mealY()){v--;cut.add(x.id)}lv[x.id]=v;t+=x.y[v]}else if(typeof x.y==='number')t+=x.y});
 const sh=on.find(x=>x.y==='S'),keep=sh?Math.min(SHMIN,S.sp[d.id]??SHMIN):0;
 while(t+keep>cap){const c=on.filter(x=>lv[x.id]>0).map(x=>[x.y[lv[x.id]]-x.y[lv[x.id]-1],x]).filter(q=>q[0]>=0).sort((a,b)=>b[0]-a[0])[0];if(!c)break;t-=c[0];lv[c[1].id]--;cut.add(c[1].id)}
 const rest=Math.max(0,cap-t),mx=Math.floor(rest/100)*100,shop=sh?Math.min(mx,S.sp[d.id]??SHFIT()):0;
 return PLN[d.id]={lv,cut,cap,base:t,rest,mx,shop,sh,sum:t+shop,over:Math.max(0,t-cap)}}
const val=x=>x.y==='S'?(S.off[x.id]?0:dayPlan(x.day).shop):Array.isArray(x.y)?x.y[dayPlan(x.day).lv[x.id]??S.lv[x.id]??S.lvl]:x.y||0;
const LVT=['알뜰','기본','넉넉'];
function capBar(d,o,big1){const p=dayPlan(d),k=Object.keys(o).filter(v=>o[v]),s=p.cap;return `<div class="cb ${p.over?'ov':''}"><div class="ct1"><b>${wonK(p.sum)}</b><span>1인 상한 ${wonK(p.cap)} 중</span><em>${p.over?`${wonK(p.over)} 넘음`:`${wonK(Math.max(0,p.cap-p.sum))} 남음`}</em></div><div class="ct2">${k.map(v=>`<i style="width:${o[v]/s*100}%;background:${CAT[v][1]}" data-tip="${CAT[v][0]} ${yen(o[v])}"></i>`).join('')}</div>${big1?`<div class="le">${k.map(v=>`<span><i style="background:${CAT[v][1]}"></i>${CAT[v][0]} ${yen(o[v])}</span>`).join('')}</div>`:''}</div>`}
const lvHtml=x=>{const p=dayPlan(x.day),cur=p.lv[x.id]??S.lv[x.id]??S.lvl;return `<div class="lvs" role="group" aria-label="가격 단계">${x.y.map((y,i)=>{const big0=x.c==='wagyu'&&y>mealY(),no=big0||!S.off[x.id]&&p.sum-p.shop-x.y[cur]+y>p.cap;return `<button data-lvs="${x.id}:${i}" aria-pressed="${i===cur}" ${no?'disabled':''}><b>${LVT[i]}</b><span>${yen(y)}</span><small>${wonK(y)}</small><em>${big0?'한 끼 상한 초과':no?'하루 상한 초과':(LVN[x.id]||[])[i]||''}</em></button>`}).join('')}</div>`};

// ---------- 사진 넘기기 ----------
const galHtml=(ps,art,id)=>`<div class="gal" data-gal="${id}"><div class="gt">${ps.map((p,i)=>`<figure data-lb="${id}:${i}">${pimg(p)}<figcaption>${esc(p.c)}</figcaption></figure>`).join('')}<figure class="ar">${pic(art)}</figure></div>${ps.length?`<button class="ga l" data-gm="-1" aria-label="이전 사진">${icon('prev')}</button><button class="ga r" data-gm="1" aria-label="다음 사진">${icon('next')}</button><span class="gc">1 / ${ps.length+1}</span><div class="gd">${N(ps.length+1).map(i=>`<i class="${i?'':'on'}"></i>`).join('')}</div>`:''}</div>`;
function galOn(r){const t=r?.querySelector('.gt');if(!t)return;const c=r.querySelector('.gc'),d=[...r.querySelectorAll('.gd i')];t.addEventListener('scroll',()=>{const i=Math.round(t.scrollLeft/t.clientWidth);if(c)c.textContent=`${i+1} / ${d.length}`;d.forEach((e,k)=>e.classList.toggle('on',k===i))},{passive:true})}
// 크게 보기: 넘기기, 두 번 눌러 확대
let LB=null;function lbOpen(ps,i=0){lbClose();const o=document.createElement('div');o.id='lb';o.setAttribute('role','dialog');o.setAttribute('aria-label','사진 크게 보기');document.body.append(o);LB={ps,i,o,z:1,x:0,y:0};const draw=()=>{const p=ps[LB.i];LB.z=1;LB.x=LB.y=0;o.innerHTML=`<div class="li"><img src="${p.f}" alt="${esc(p.c)}" draggable="false"></div><div class="lc"><b>${esc(p.c)}</b><small>사진 ${esc(p.a||'위키미디어 공용')}, ${esc(p.l)} · <a href="${esc(p.u)}" ${EXT}>원본</a></small></div><button class="lx" aria-label="닫기">${icon('close')}</button>${ps.length>1?`<button class="ga l" aria-label="이전">${icon('prev')}</button><button class="ga r" aria-label="다음">${icon('next')}</button><span class="gc">${LB.i+1} / ${ps.length}</span>`:''}`;
  const im=o.querySelector('img'),ap=()=>im.style.transform=`translate(${LB.x}px,${LB.y}px) scale(${LB.z})`;let d=null,mv=0,tp=0;
  o.querySelector('.lx').onclick=lbClose;o.querySelector('.ga.l')?.addEventListener('click',()=>go(-1));o.querySelector('.ga.r')?.addEventListener('click',()=>go(1));
  const box=o.querySelector('.li');box.onpointerdown=e=>{d=[e.clientX-LB.x,e.clientY-LB.y,e.clientX,e.clientY];mv=0;box.setPointerCapture(e.pointerId)};
  box.onpointermove=e=>{if(!d)return;mv=Math.max(mv,Math.hypot(e.clientX-d[2],e.clientY-d[3]));if(LB.z>1){LB.x=e.clientX-d[0];LB.y=e.clientY-d[1];ap()}else{im.style.transform=`translateX(${e.clientX-d[2]}px)`}};
  box.onpointerup=e=>{if(!d)return;const dx=e.clientX-d[2],dy=e.clientY-d[3];d=null;if(LB.z===1){if(Math.abs(dx)>60&&ps.length>1)return go(dx<0?1:-1);if(dy>120&&Math.abs(dx)<60)return lbClose();ap()}if(mv<8){const n=Date.now();if(n-tp<320||e.pointerType==='mouse'){LB.z=LB.z>1?1:2.3;const r=box.getBoundingClientRect();LB.x=LB.z>1?(r.width/2-(e.clientX-r.left))*1.3:0;LB.y=LB.z>1?(r.height/2-(e.clientY-r.top))*1.3:0;im.style.transition='transform .25s';ap();setTimeout(()=>im.style.transition='',260);tp=0}else tp=n}}};
 const go=k=>{LB.i=(LB.i+k+ps.length)%ps.length;draw()};LB.go=go;draw();o.querySelector('.lx').focus()}
function lbClose(){LB?.o.remove();LB=null}

// ---------- 장소 상세 화면 ----------
let VW=null;const vw=()=>$('#vw');
const TABS=x=>[['info','소개'],INFO[x.id]?.h&&['how','이용 방법'],ORD[x.id]?['ord','주문하기']:['ord','일본어'],['won','비용'],['near','근처'],['memo','기록']].filter(Boolean);
const sayKey=x=>x.rs&&['eat','wagyu'].includes(x.c)?'rs':['eat','wagyu','sweet'].includes(x.c)?'eat':x.c==='shop'?'shop':x.c==='stay'?'stay':x.c==='go'?'go':'see';
function viewOpen(id,tab='info'){const x=stopOf(id);if(!x)return;const f0=!VW;VW={id,tab,q:VW?.id===id?VW.q:{}};$('#sheet').hidden=true;const o=vw(),ps=phs(id);o.hidden=false;document.body.classList.add('vwon');
 o.innerHTML=`<div class="vb" data-vx></div><div class="vc ${f0?'in1':''}" role="dialog" aria-modal="true" aria-label="${esc(x.n)}"><button class="vx" data-vx aria-label="닫기">${icon('close')}</button>${galHtml(ps,x.p,id)}<div class="vr"><div class="vh"><div class="tg"><span class="tm">${hm(eff(x))}</span><span class="k" style="background:${CAT[x.c][1]}">${CAT[x.c][0]}</span><span class="k l">${x.day.dt} ${x.day.w}</span>${x.rs?'<span class="k l">예약</span>':''}</div><h2>${x.n}</h2><p class="jn"><span lang="ja">${x.j}</span>${sayBtn(x.j)}</p></div><div class="vt sx" role="tablist">${TABS(x).map(([k,t])=>`<button role="tab" data-vt="${k}" aria-selected="${k===tab}">${t}</button>`).join('')}</div><div class="vp" id="vp"></div><div class="vf"><button class="bt" data-vn="-1" aria-label="이전 장소">${icon('prev')}</button><button class="bt" data-vm>${icon('map')}지도</button><button class="bt p ${S.done[id]?'on':''}" data-vd>${icon(S.done[id]?'check':'stamp')}${S.done[id]?'다녀옴':'스탬프'}</button><button class="bt" data-vn="1" aria-label="다음 장소">${icon('next')}</button></div></div></div>`;
 galOn(o.querySelector('.gal'));vpane();o.querySelector('.vt [aria-selected=true]')?.scrollIntoView({inline:'center',block:'nearest'});if(f0)o.querySelector('.vx').focus({preventScroll:true})}
function viewClose(){if(!VW)return;VW=null;const o=vw();o.hidden=true;o.innerHTML='';document.body.classList.remove('vwon')}
function vpane(){const x=stopOf(VW.id),f=INFO[x.id]||{},p=$('#vp'),k=VW.tab;$$('#vw [data-vt]').forEach(b=>b.setAttribute('aria-selected',b.dataset.vt===k));p.className='vp t-'+k;
 if(k==='info'){const w=wxOf(x.day),h=(w?.h||[]).map(q=>q.map((v,i)=>i===3?v:+v)).sort((a,b)=>Math.abs(a[0]-eff(x)/60)-Math.abs(b[0]-eff(x)/60))[0],v=val(x);
  p.innerHTML=`${f.w?`<p class="vw1">${f.w}</p>`:''}<div class="vq"><div>${icon('clock')}<b>${dur(x)}분</b><span>머무는 시간</span></div><div>${icon('yen')}<b>${v?yen(v):x.c==='stay'||x.c==='go'?'예약됨':park(x)?'포함':'무료'}</b><span>${v?wonK(v):'1인'}</span></div><div>${h?wic(h[3]):icon('sun')}<b>${h?Math.round(h[1])+'°':'예보 전'}</b><span>그 시각 날씨</span></div><div>${icon('warn')}<b>${x.by||hm(eff(x)+dur(x))}</b><span>${x.by?'마지막 입장':'나올 시각'}</span></div></div>
  ${f.x?`<p class="wr">${icon('warn')}<span>${f.x}</span></p>`:''}${park(x)?`<a class="ub" href="#usj" data-vx>${thumb('d6-4','ncoast')}<span><b>유니버설 공략</b><small>탑승 순서, 싱글라이더</small></span>${icon('next')}</a>`:''}
  <ul class="bl2">${x.b.map(t=>`<li>${t}</li>`).join('')}${x.alt?`<li>자리가 없으면 ${x.alt}</li>`:''}</ul>
  ${MIS[x.id]?`<h3 class="uh">체크</h3><div class="ms">${MIS[x.id].map((t,i)=>`<button data-ms="${x.id}:${i}" aria-pressed="${!!S.ms[x.id+':'+i]}"><i>${icon('check')}</i>${t}</button>`).join('')}</div>`:''}
  <details class="wb1"><summary>${icon('link')}예약, 공식 사이트</summary><div>${linksOf(x).map(([t,u])=>`<a class="bt s" href="${u}" ${EXT}>${t}</a>`).join('')}<a class="bt s" href="${gmap(x.c==='stay'?x.j:x.j+' '+cityOf(x.a))}" ${EXT}>구글맵</a><a class="bt s" href="${ytb(f.q||x.n)}" ${EXT}>영상 찾기</a></div></details>`}
 else if(k==='how'){const dn=f.h.filter((_,i)=>S.ms[x.id+':h'+i]).length;p.innerHTML=`<div class="hp"><i style="width:${dn/f.h.length*100}%"></i></div><p class="mut" style="font-size:14px">완료한 단계 체크</p><ol class="hw">${f.h.map((t,i)=>`<li><button data-hw="${i}" aria-pressed="${!!S.ms[x.id+':h'+i]}"><b>${i+1}</b><span>${t}</span></button></li>`).join('')}</ol>${f.x?`<p class="wr">${icon('warn')}<span>${f.x}</span></p>`:''}`}
 else if(k==='ord'){const O=ORD[x.id],q=VW.q,sel=O?O.map((o,i)=>[o,q[i]||0]).filter(o=>o[1]):[],s=SAY[sayKey(x)];
  p.innerHTML=`${O?`<p class="mut" style="font-size:14px">메뉴를 담으면 일본어 주문 문장 생성</p><div class="om">${O.map((o,i)=>`<div class="${q[i]?'on':''}"><span><b>${o[0]}</b><small lang="ja">${o[1]}</small>${o[2]?`<em>${o[2]}</em>`:''}</span><span class="qt">${q[i]?`<button data-oq="${i}:-1" aria-label="${o[0]} 빼기">${icon('minus')}</button><b>${q[i]}</b>`:''}<button data-oq="${i}:1" aria-label="${o[0]} 담기">${icon('plus')}</button></span></div>`).join('')}</div>${sel.length?`<button class="ob" data-ob>${icon('fork')}<span><b>주문 화면 보기</b><small lang="ja">${ordJa(sel)}</small></span></button>`:''}`:''}<h3 class="uh">회화</h3><div class="sy">${s.map((j,i)=>`<div><button data-sy="${i}"><b>${j[0]}</b><small>${j[2]}</small></button>${sayBtn(j[1])}</div>`).join('')}</div>`}
 else if(k==='won'){const d=x.day,pl=dayPlan(d);p.innerHTML=`${Array.isArray(x.y)?`<h3 class="uh" style="margin-top:0">예상 비용</h3>${lvHtml(x)}`:x.y==='S'?`<h3 class="uh" style="margin-top:0">쇼핑 예산 <output id="spo">${yen(pl.shop)}, ${wonK(pl.shop)}</output></h3><input type="range" class="rg" data-sp1="${d.id}" min="0" max="${pl.mx}" step="100" value="${pl.shop}" ${pl.mx?'':'disabled'} aria-label="쇼핑 예산"><p class="mut" style="font-size:14px">상한 ${wonK(pl.cap)}에서 이날 밥, 입장료, 교통비를 뺀 최대치가 ${wonK(pl.mx)}</p>`:`<p class="bigy"><b>${val(x)?yen(val(x)):'0엔'}</b><span>${val(x)?wonK(val(x)):x.c==='stay'||x.c==='go'?'이미 예약함':'무료'}</span></p>`}
  ${val(x)||S.off[x.id]?`<button class="rp" data-vo aria-pressed="${!S.off[x.id]}" style="margin-top:12px">${icon('yen')}<span><b>${S.off[x.id]?'예산 제외됨':'예산 포함됨'}</b>끄면 예산에서 제외</span><i class="sw"></i></button>`:''}
  <h3 class="uh">${d.dt} 하루 합계</h3>${capBar(d,cost(d),1)}${pl.cut.size?`<p class="src">상한에 맞춰 조정: ${[...pl.cut].map(i=>stopOf(i).n).join(', ')}</p>`:''}`}
 else if(k==='near'){const l=NEAR.map((q,i)=>[hav(x.a,[q[6],q[7]]),i,q]).filter(q=>q[0]>12&&q[0]<1500&&q[2][0].slice(0,3)!==x.n.slice(0,3)).sort((a,b)=>a[0]-b[0]).slice(0,10);p.innerHTML=l.length?`<div class="ng">${l.map(([m,i,q])=>`<button data-sp="${i}"><span class="im">${thumb('n:'+q[0],nearPic(q))}</span><b>${q[0]}</b><small><i style="background:${KIND[q[2]][1]}"></i>${KIND[q[2]][0]}, 도보 ${walkMin(m)}분</small></button>`).join('')}</div>`:'<p class="mut">근처 추천 없음</p>'}
 else{const r=+S.rt[x.id]||0;p.innerHTML=`<h3 class="uh" style="margin-top:0">별점</h3><div class="rs">${N(5).map(i=>`<button data-rt="${i+1}" aria-label="별 ${i+1}개" class="${i<r?'on':''}">${icon('star')}</button>`).join('')}</div><h3 class="uh">메모</h3><textarea class="fi" id="vmm" maxlength="400" placeholder="메모 입력">${esc(S.memo[x.id]||'')}</textarea><h3 class="uh">실제 지출</h3><form class="pf" id="vpf"><input class="fi" type="number" inputmode="numeric" min="1" id="vpy" placeholder="2명 합계(엔)" aria-label="금액"><button class="bt p">기록</button></form><ul class="ex">${Object.entries(S.pay).filter(([,v])=>v&&+v.y>0&&v.s===x.id).map(([,v])=>`<li><span>${new Date(+v.t).toLocaleDateString('ko-KR',{month:'numeric',day:'numeric'})}</span><span></span><b>${yen(v.y)}</b></li>`).join('')}</ul>`;
  let t;$('#vmm').oninput=e=>{clearTimeout(t);const id=x.id,v=e.target.value;t=setTimeout(()=>put({memo:{[id]:v}}),600)};$('#vpf').onsubmit=e=>{e.preventDefault();const y=Math.round(+$('#vpy').value);if(!(y>0))return;put({pay:{['x'+Date.now().toString(36)]:{d:x.day.id,c:x.c,n:x.n,y,w:PW,t:Date.now(),s:x.id}}});vpane();back();toast('기록함')}}}
const ordJa=sel=>'すみません、'+sel.map(([o,n])=>o[1]+(/^(ミディアムレア|これ)$/.test(o[1])?'':(['','一','二','三','四','五','六','七','八','九'][n]||n)+'つ')).join('、')+'お願いします。';
// 뒤에 깔린 화면도 같이 새로 그림
function back(){const y=pn.scrollTop,w=scrollY;if(VIEW==='day')dayView(cur);else if(VIEW==='budget')up();else if(VIEW==='tool')toolSoft();else if(VIEW==='check')checkView();else if(VIEW==='food')foodView();pn.scrollTop=y;scrollTo(0,w)}

// ---------- 스탬프 ----------
function stampFx(x){if(calmly)return;const o=document.createElement('div');o.id='sfx';o.innerHTML=`<div>${stampSvg(x,1)}</div>`;document.body.append(o);setTimeout(()=>o.remove(),1500)}
const stampSvg=(x,on)=>{const c=on?CAT[x.c][1]:'#9a97a8',a='st'+x.id;return `<svg viewBox="0 0 120 120" class="sv ${on?'on':''}" aria-hidden="true"><defs><clipPath id="${a}"><circle cx="60" cy="60" r="38"/></clipPath><path id="p${a}" d="M60 60m-45.500 0a45.500 45.500 0 1 1 91 0a45.500 45.500 0 1 1-91 0"/></defs><circle cx="60" cy="60" r="56" fill="none" stroke="${c}" stroke-width="3" ${on?'':'stroke-dasharray="5 6"'}/>${on?`<circle cx="60" cy="60" r="40" fill="none" stroke="${c}" stroke-width="2"/><g clip-path="url(#${a})">${pic(x.p).replace('<svg','<svg x="10" y="22" width="100" height="76"')}</g><text fill="${c}" font-size="11" font-weight="800"><textPath href="#p${a}" startOffset="6%">${esc(x.n.slice(0,13))}</textPath></text><text fill="${c}" font-size="10.5" font-weight="700"><textPath href="#p${a}" startOffset="62%">${x.day.dt} ${{교토:'KYOTO',나라:'NARA',오사카:'OSAKA'}[cityOf(x.a)]}</textPath></text>`:`<text x="60" y="68" text-anchor="middle" fill="${c}" font-size="25" font-weight="800">${x.i}</text>`}</svg>`};

// ---------- 하루 미리보기 ----------
let SY=null;function storyOpen(did,at=0){const d=DAYS.find(v=>v.id===did),L=[{k:'cover'},...d.st.map(x=>({k:'st',x})),{k:'end'}],o=document.createElement('div');storyClose();o.id='sy';o.setAttribute('role','dialog');o.setAttribute('aria-label','하루 미리보기');document.body.append(o);SY={d,L,i:at,o,t:0,raf:0,hold:false,last:0};
 const v=wxOf(d);o.innerHTML=`<div class="yb"></div><div class="yf"><div class="yp">${L.map(()=>'<i><u></u></i>').join('')}</div><div class="yh"><b>${d.dt} ${d.w} ${d.city}</b><button data-yp aria-label="멈춤">${icon('pause')}</button><button data-yx aria-label="닫기">${icon('close')}</button></div><div class="ys"></div><button class="yl" aria-label="이전"></button><button class="yn" aria-label="다음"></button></div>`;
 const f=o.querySelector('.yf'),draw=()=>{const s=L[SY.i],h=o.querySelector('.ys');SY.t=0;let im='',tx='';
  if(s.k==='cover'){im=`<div class="yi sc1">${SCENE[d.id](true)}</div>`;tx=`<em>${DAYS.indexOf(d)+1}일차</em><h2>${d.ti}</h2><p>${d.su}</p>${v?`<p class="yw">${wic(v.ic)}${esc(v.tx)}, ${num(v.hi)}° / ${num(v.lo)}°</p>`:''}`}
  else if(s.k==='st'){const x=s.x,p=phs(x.id),q=p[(x.i+1)%Math.max(1,p.length)]||p[0],f1=INFO[x.id]||{};im=p.length?`<div class="yi"><img src="${p[0].f}" alt="${esc(p[0].c)}"></div>`:`<div class="yi pi">${pic(x.p)}</div>`;tx=`<em>${hm(eff(x))}<span style="background:${CAT[x.c][1]}">${CAT[x.c][0]}</span></em><h2>${x.n}</h2><p>${(f1.w||x.b[0]).split('. ').slice(0,2).join('. ')}</p><button class="bt" data-yo="${x.id}">자세히 보기</button>`}
  else{const c=cost(d),pl=dayPlan(d),w=legs(d).reduce((a,l)=>a+(WALK[l.key]||[]).reduce((b,q)=>b+q[0],0),0);im=`<div class="yi sc1">${SCENE[d.id](true)}</div>`;tx=`<em>오늘 요약</em><h2>${d.st.length}곳, 걷기 ${fmtM(w)}</h2><p>1인 ${wonK(pl.sum)}, 상한 ${wonK(pl.cap)}</p>${TIPS[d.id].slice(0,2).map(t=>`<p class="yw">${icon(t[0])}${t[1]}</p>`).join('')}${DAYS[DAYS.indexOf(d)+1]?`<button class="bt" data-yd="${DAYS[DAYS.indexOf(d)+1].id}">다음 날</button>`:''}`}
  h.innerHTML=im+`<div class="yt">${tx}</div>`;const bg=h.querySelector('.yi img');o.querySelector('.yb').style.backgroundImage=bg?`url("${bg.getAttribute('src')}")`:'';o.querySelectorAll('.yp u').forEach((u,k)=>u.style.width=k<SY.i?'100%':'0');const nx=L[SY.i+1];if(nx?.x){const p=phs(nx.x.id)[0];if(p)new Image().src=p.f}},
 go=k=>{const n=SY.i+k;if(n<0){SY.t=0;return}if(n>=L.length)return storyClose();SY.i=n;draw()};SY.go=go;
 const tick=n=>{if(!SY)return;SY.raf=requestAnimationFrame(tick);const dt=Math.min(80,n-(SY.last||n));SY.last=n;if(SY.hold||SY.stop||calmly||document.hidden)return;SY.t+=dt;const u=o.querySelectorAll('.yp u')[SY.i];if(u)u.style.width=Math.min(100,SY.t/55)+'%';if(SY.t>=5500)go(1)};
 let dn=0,px=0;const bd=(b,k)=>{b.onpointerdown=e=>{SY.hold=true;dn=Date.now();px=e.clientX};b.onpointerup=e=>{if(!SY)return;SY.hold=false;const dx=e.clientX-px;if(Math.abs(dx)>50)go(dx<0?1:-1);else if(Date.now()-dn<350)go(k)};b.onpointercancel=()=>{if(SY)SY.hold=false};b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go(k)}}};bd(o.querySelector('.yl'),-1);bd(o.querySelector('.yn'),1);
 draw();SY.raf=requestAnimationFrame(tick);o.querySelector('[data-yx]').focus({preventScroll:true})}
function storyClose(){if(!SY)return;cancelAnimationFrame(SY.raf);SY.o.remove();SY=null}

// ---------- 누름 처리 ----------
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
 if(b=q('[data-say]')){say(b.dataset.say);e.stopPropagation();return}
 if(b=q('[data-gm]')){const t=b.parentElement.querySelector('.gt');t.scrollBy({left:+b.dataset.gm*t.clientWidth,behavior:calmly?'auto':'smooth'});return}
 if(b=q('[data-lb]')){const [id,i]=b.dataset.lb.split(/:(?=\d+$)/);lbOpen(phs(id),+i);return}
 if(b=q('[data-v]')){const [id,t]=b.dataset.v.split(':');viewOpen(id,t);return}
 if(b=q('[data-story]')){const [d,i]=b.dataset.story.split(':');storyOpen(d,+i||0);return}
 if(q('[data-yx]'))return storyClose();
 if(b=q('[data-yp]')){SY.stop=!SY.stop;b.innerHTML=icon(SY.stop?'play':'pause');b.setAttribute('aria-label',SY.stop?'재생':'멈춤');return}
 if(b=q('[data-yo]')){const id=b.dataset.yo;storyClose();viewOpen(id);return}
 if(b=q('[data-yd]')){storyOpen(b.dataset.yd);return}
 if(b=q('[data-lvs]')){const [id,i]=b.dataset.lvs.split(':');put({lv:{[id]:+i}});if(VW)vpane();back();return}
 if(!VW)return;const x=stopOf(VW.id);
 if(q('[data-vx]'))viewClose();
 else if(b=q('[data-vt]')){VW.tab=b.dataset.vt;vpane();b.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})}
 else if(b=q('[data-vn]')){const l=x.day.st,n=l[l.indexOf(x)+ +b.dataset.vn]||DAYS[DAYS.indexOf(x.day)+ +b.dataset.vn]?.st.at(+b.dataset.vn>0?0:-1);if(n)viewOpen(n.id,TABS(n).some(t=>t[0]===VW.tab)?VW.tab:'info')}
 else if(q('[data-vm]')){const id=VW.id;viewClose();if(innerWidth<1024&&['day','food'].includes(VIEW))openMap();goStop(id)}
 else if(q('[data-vd]')){const on=!S.done[x.id];put({done:{[x.id]:on}});if(on)stampFx(x);const t=VW.tab;viewOpen(x.id,t);back()}
 else if(b=q('[data-ms]')){const k=b.dataset.ms,on=!S.ms[k];put({ms:{[k]:on}});b.setAttribute('aria-pressed',on)}
 else if(b=q('[data-hw]')){const k=x.id+':h'+b.dataset.hw;put({ms:{[k]:!S.ms[k]}});vpane()}
 else if(b=q('[data-oq]')){const [i,n]=b.dataset.oq.split(':').map(Number);VW.q[i]=Math.max(0,Math.min(9,(VW.q[i]||0)+n));const s=$('#vp').scrollTop;vpane();$('#vp').scrollTop=s}
 else if(q('[data-ob]')){const sel=ORD[x.id].map((o,i)=>[o,VW.q[i]||0]).filter(o=>o[1]);big(ordJa(sel),sel.map(([o,n])=>o[0]+' '+n).join(', '))}
 else if(b=q('[data-sy]')){const j=SAY[sayKey(x)][b.dataset.sy];big(j[1],j[0],j[2])}
 else if(q('[data-vo]')){put({off:{[x.id]:!S.off[x.id]}});vpane();back()}
 else if(b=q('[data-rt]')){const n=+b.dataset.rt;put({rt:{[x.id]:S.rt[x.id]===n?0:n}});vpane()}},true);
document.addEventListener('input',e=>{const d=e.target.dataset?.sp1;if(d){put({sp:{[d]:+e.target.value}});const p=dayPlan(DAYS.find(v=>v.id===d));const o=$('#spo');if(o)o.textContent=yen(p.shop)+', '+wonK(p.shop)}});
document.addEventListener('change',e=>{if(e.target.dataset?.sp1){if(VW)vpane();back()}});
document.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const L=e.key==='ArrowLeft',R1=e.key==='ArrowRight',X=e.key==='Escape';if(!L&&!R1&&!X)return;if(!$('#sheet').hidden&&!$('.bigt')&&!$('#lb')){if(X){e.preventDefault();e.stopImmediatePropagation();$('#sheet').hidden=true;return}}const h=()=>{e.preventDefault();e.stopImmediatePropagation()};if($('.bigt')){if(X){$('.bigt').remove();h()}return}if(LB){h();X?lbClose():LB.go(L?-1:1)}else if(SY){h();X?storyClose():SY.go(L?-1:1)}else if(VW){h();if(X)viewClose();else{const t=$('#vw .gt');t?.scrollBy({left:(L?-1:1)*t.clientWidth,behavior:'smooth'})}}},true);
