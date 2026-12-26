// ---------- 준비: 예약, 영업일, 짐, 회화, 메모 (한 번에 하나만 표시) ----------
Object.assign(IC,{tel:'M6 3h4l2 5l-2.500 2a12 12 0 0 0 4.500 4.500l2-2.500l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z',bag:'M5 8h14v12H5zM9 8V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3M9 12v4M15 12v4',swap2:'M4 9h15l-4-4M20 15H5l4 4',note:'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5',back:'M20 12H6M11 6l-6 6l6 6'});
const kr=t=>'+81-'+t.replace(/^0/,'');
// [키, 이름, 날짜, 시각, 메모, 전화번호 또는 '', 웹 주소 이름]
const BK=[
['vjw','Visit Japan Web','12.28','입국','입국·세관 QR 등록',''],
['tsu','통천각, 타워 슬라이더','12.28','18:20','시간 지정 예매',''],
['har','하리주 스키야키','12.29','17:45','연말 영업일 확인',''],
['cru','톤보리 리버크루즈','12.29','20:00','온라인 예약',''],
['siz','시즈카 솥밥 (나라)','12.30','12:20','12.30 영업 확인','0742-27-8030'],
['yak','야키니쿠 젠 텐노지점','12.30','17:40','연말 영업일 확인','06-7850-2090'],
['taz','료칸 다즈루','12.31','2박','식사 포함 여부 확인. 석식 포함이면 간코 예약 불필요','075-341-3376'],
['gan','간코 니조엔 가이세키','12.31','18:00','12.31 영업, 마지막 주문 시각 확인','075-223-3456'],
['kim','교코마치 기모노','1.1','09:30','헤어 세트 포함',''],
['din','오리베 저녁 (기온)','1.1','18:30','1.1 영업 확인','050-5456-1342'],
['usj','USJ 1일권','1.2','12:00','10,900엔',''],
['app','USJ 앱','1.2','입장 전','입장권 QR 등록. 닌텐도 월드 정리권은 앱에서만 발급',''],
['bag','우메다홀릭 짐 보관','1.2','11:10','체크인 전 보관 가능 여부',''],
['ish','와규 철판 HOMURA','1.3','13:00','연초 영업일, 휴일 가격 확인','06-6485-8999']
];
// 날짜별 영업: o 영업, s 단축, x 휴무, q 확인 필요
const HRS=[
['통천각 전망대','ooossooo',{3:'19:00까지',4:'10:00–20:00'},'21:45까지','d1-3'],
['쿠시카츠 다루마','oooooooo',{},'','d1-5'],
['톤보리 리버크루즈','oooooooo',{},'11:00–21:00','d2-8'],
['하리주 스키야키','oooqqqqq',{},'','d2-7'],
['백화점 (다이마루, 한큐)','ooosxxoo',{},'','d7-3'],
['도다이지 대불전','oooooooo',{},'8:00–17:00','d3-11'],
['야사카 신사','ooosoooo',{3:'23:00–0:00 입장 통제'},'24시간','d5-6'],
['루쿠아 오사카','ooosxooo',{},'','d6-9'],
['유니버설 스튜디오','ooossooo',{5:'9:00–20:00',6:'9:00–20:00',7:'9:00–20:00'},'','d6-2'],
['텐노지 동물원','xxxxooox',{},'9:30–17:00','d7-1']
];
let RT='bk',HD0=null,JC='all',caseN=-1;
const LTT={o:'영업',s:'단축',x:'휴무',q:'확인 필요'};
const seg2=(a,l,v)=>`<div class="tb2 sx" role="tablist">${l.map(([k,i,t,n])=>`<button role="tab" data-${a}="${k}" aria-selected="${v===k}">${icon(i)}${t}${n?`<u>${n}</u>`:''}</button>`).join('')}</div>`;
function checkView(){const left=BK.filter(b=>!S.todo[b[0]]).length,pl=packs(),pn2=pl.filter(p=>!p.d).length;
 pn.innerHTML=`<div class="pg nar">${head('d5','준비','')}${seg2("ry",[['bk','check','예약',left],['hr','clock','영업일'],['pk','bag','짐',pn2],['jp','chat','회화'],['mm','note','메모']],RT)}<div id="rp0" class="box"></div></div>`;readyPane()}
function readyPane(){const p=$('#rp0');if(!p)return;p.className='box pn-'+RT;({bk:bkPane,hr:hrPane,pk:pkPane,jp:jpPane,mm:mmPane})[RT](p)}
const readyTab=()=>{const y=scrollY,z=pn.scrollTop;checkView();scrollTo(0,y);pn.scrollTop=z};

// 예약
const bkRow=b=>{const [k,n,d,t,m,tel]=b,on=!!S.todo[k],l=TL[k];return `<li class="${on?'fin':''}" id="bk-${k}"><time><b>${d}</b>${t}</time><div><b>${n}</b><small>${m}</small></div>${tel?`<a class="tl1" href="tel:${kr(tel).replace(/-/g,'')}" aria-label="${n} 전화 ${tel}" data-tip="${tel}">${icon('tel')}</a>`:l?`<a class="tl1" href="${l[1]}" ${EXT} aria-label="${n} 사이트" data-tip="${l[0]}">${icon('link')}</a>`:'<span></span>'}<button class="ok1" data-bk="${k}" aria-pressed="${on}" aria-label="${n} 완료">${icon('check')}</button></li>`};
function bkPane(p){const a=BK.filter(b=>!S.todo[b[0]]),d=BK.filter(b=>S.todo[b[0]]),r=d.length/BK.length;
 p.innerHTML=`<div class="rg0"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27"/><circle cx="32" cy="32" r="27" style="stroke-dashoffset:${170*(1-r)}"/></svg><div><b>${a.length?`${a.length}건 남음`:'예약 완료'}</b><span>전체 ${BK.length}건</span></div></div><ul class="bk">${a.map(bkRow).join('')}</ul>${d.length?`<details class="dn1" ${bkPane.o?'open':''}><summary>완료 ${d.length}</summary><ul class="bk">${d.map(bkRow).join('')}</ul></details>`:''}`;
 $('.dn1',p)?.addEventListener('toggle',e=>{bkPane.o=e.target.open})}

// 영업일
function hrPane(p){const n=nowJ(),k=HD0??Math.max(0,DAYS.findIndex(d=>d.ymd===n.ymd)),d=DAYS[k],ord={x:0,s:1,q:2,o:3},rows=HRS.map(h=>({h,s:h[1][k],me:stopOf(h[4])?.day===d})).sort((a,b)=>b.me-a.me||ord[a.s]-ord[b.s]),cn=c=>HRS.filter(h=>h[1][k]===c).length;
 p.innerHTML=`<div class="dc" role="group" aria-label="날짜">${DAYS.map((v,i)=>{const x=HRS.filter(h=>h[1][i]==='x').length;return `<button data-hd="${i}" aria-pressed="${i===k}"><small>${v.w}</small><b>${v.dt}</b><i class="${x>1?'x':x||HRS.some(h=>h[1][i]==='s')?'s':'o'}"></i></button>`}).join('')}</div>
 <p class="hs">${[['x','휴무'],['s','단축'],['q','확인 필요']].map(([c,t])=>cn(c)?`<span class="${c}">${t} ${cn(c)}</span>`:'').join('')||'<span class="o">모두 영업</span>'}</p>
 <ul class="hl">${rows.map(({h,s,me})=>`<li><button data-v="${h[4]}"><span class="im">${thumb(h[4],stopOf(h[4])?.p||'gift')}</span><span><b>${h[0]}${me?'<em>방문일</em>':''}</b><small>${s==='x'?'':h[2][k]||(s==='o'?h[3]:s==='q'?'전화 확인':'시간 확인')}</small></span><i class="${s}">${LTT[s]}</i></button></li>`).join('')}</ul>`}

// 짐 싸기
const PIC2={
p1:'<rect x="11" y="6" width="26" height="36" rx="4" fill="#2f4f9e"/><circle cx="24" cy="21" r="7" fill="none" stroke="#ffd25c" stroke-width="2.4"/><path d="M17 21h14M24 14v14M16 34h16" stroke="#ffd25c" stroke-width="2"/>',
p11:'<path d="M12 6h17l8 8v28H12z" fill="#e9edf6" stroke="#9fb0d0" stroke-width="2"/><rect x="18" y="20" width="13" height="14" rx="2" fill="#ffc53d"/><path d="M18 27h13M24.500 20v14" stroke="#b98500" stroke-width="1.600"/>',
p6:'<rect x="5" y="13" width="38" height="22" rx="3" fill="#8fc7a2"/><circle cx="24" cy="24" r="7" fill="#e9f6ec"/><path d="M20.500 19.500L24 24l3.500-4.500M24 24v6M20.800 25.500h6.400M20.800 28h6.400" stroke="#2c7a4d" stroke-width="1.700" fill="none"/>',
p7:'<rect x="6" y="11" width="36" height="25" rx="4" fill="#2f8fe8"/><rect x="6" y="17" width="36" height="6" fill="#1b5fa8"/><rect x="11" y="28" width="11" height="4" rx="2" fill="#fff"/>',
p5:'<rect x="13" y="6" width="22" height="36" rx="5" fill="#34323f"/><rect x="17" y="11" width="14" height="6" rx="2" fill="#6fe0ae"/><path d="M26 20l-6 9h4l-2 8l7-10h-4z" fill="#ffcf4a"/>',
p8:'<rect x="12" y="15" width="24" height="21" rx="6" fill="#f2f0ea" stroke="#c9c3b4" stroke-width="2"/><path d="M19 15V7M29 15V7" stroke="#8a8577" stroke-width="3.400" stroke-linecap="round"/><path d="M24 36v7" stroke="#c9c3b4" stroke-width="4"/>',
p2:'<path d="M5 25a19 19 0 0 1 38 0q-5-4-9.500 0q-4.500-4-9.500 0q-5-4-9.500 0q-4.500-4-9.500 0z" fill="#e8412c"/><path d="M24 6v-2M24 24v14a4 4 0 0 0 8 0" stroke="#5a3a2a" stroke-width="2.800" fill="none" stroke-linecap="round"/>',
p3:'<path d="M6 34V18l9-2q3 7 12 9q12 2 14 6v6H6z" fill="#8a5a34"/><rect x="5" y="35" width="37" height="5" rx="2" fill="#3a2a20"/><path d="M17 20l4-2M20 24l4-2" stroke="#fff" stroke-width="2"/>',
p4:'<path d="M14 42V24l-6-7q-1-4 3-4l7 6V9a3 3 0 0 1 6 0v8V7a3 3 0 0 1 6 0v10V9a3 3 0 0 1 6 0v17q0 8-4 16z" fill="#d8387a"/><rect x="13" y="36" width="20" height="6" rx="2" fill="#fff" opacity=".7"/>',
p12:'<path d="M10 12q14-8 28 0q2 8-6 10l4 20H25l-2-19Q8 22 10 12z" fill="#2f8a5a"/><path d="M12 15q12-5 24 0M27 30h8M28 36h8" stroke="#ffcf4a" stroke-width="2.600" fill="none"/>',
p9:'<rect x="7" y="16" width="34" height="22" rx="5" fill="#fff" stroke="#d3cfdd" stroke-width="2"/><path d="M18 16v-4h12v4" stroke="#8c8a99" stroke-width="3" fill="none"/><path d="M24 21v12M18 27h12" stroke="#e0312b" stroke-width="4"/>',
p10:'<path d="M10 16h28l-3 26H13z" fill="#ffb84a"/><path d="M17 20v-6a7 7 0 0 1 14 0v6" stroke="#8a5200" stroke-width="2.600" fill="none"/>',
z:'<rect x="9" y="12" width="30" height="26" rx="4" fill="#b9a4e8"/><path d="M9 20h30M24 12v26" stroke="#7a5fc0" stroke-width="2.400"/>'};
const PKL=[['p1','여권'],['p11','유심·이심'],['p6','엔화 현금'],['p7','교통카드'],['p5','보조배터리'],['p8','110V 어댑터'],['p2','접이우산 2개'],['p3','방수 신발'],['p4','장갑·핫팩'],['p12','목도리'],['p9','상비약'],['p10','접이식 가방']];
const pico=k=>`<svg viewBox="0 0 48 48" aria-hidden="true">${PIC2[k]||PIC2.z}</svg>`;
const packs=()=>[...PKL.map(([k,t])=>({k,t,d:!!S.todo[k]})),...Object.entries(S.pk).filter(([,v])=>v&&v.t).map(([k,v])=>({k,t:v.t,d:!!v.d,c:1}))];
function pkPane(p){const l=packs(),d=l.filter(x=>x.d),full=d.length===l.length,cl=full&&caseN!==l.length;caseN=full?l.length:-1;
 p.innerHTML=`<div class="cs ${full?'full':''} ${cl&&!calmly?'cl':''}"><div class="ci">${l.map((x,i)=>d[i]?`<button data-pk="${d[i].k}" aria-label="${esc(d[i].t)} 빼기" data-tip="${esc(d[i].t)}">${pico(d[i].k)}</button>`:'<i></i>').join('')}</div><div class="cl0"><svg viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true"><rect width="400" height="200" rx="22" fill="var(--d)"/><path d="M40 0v200M360 0v200" stroke="#ffffff33" stroke-width="10"/></svg><span><b>OSAKA · KYOTO</b>12.28 – 1.4</span></div></div>
 <div class="ch1"><b>${full?'짐 완료':`${d.length} / ${l.length}`}</b>${full?`<button class="bt s" id="pkr">비우기</button>`:''}</div>
 <div class="pt">${l.filter(x=>!x.d).map(x=>`<span><button data-pk="${x.k}">${pico(x.k)}<b>${esc(x.t)}</b></button>${x.c?`<button class="pd" data-pd="${x.k}" aria-label="${esc(x.t)} 삭제">${icon('close')}</button>`:''}</span>`).join('')}</div>
 <form class="pa"><input class="fi" id="pai" maxlength="14" placeholder="직접 추가" aria-label="짐 이름"><button class="bt">추가</button></form>`;
 $('.pa',p).onsubmit=e=>{e.preventDefault();const v=$('#pai').value.trim();if(!v)return;put({pk:{['c'+Date.now().toString(36)]:{t:v,d:0}}});readyTab();$('#pai').focus({preventScroll:true})};
 const r=$('#pkr');if(r)r.onclick=()=>{const t={},k={};l.forEach(x=>x.c?k[x.k]={d:0}:t[x.k]=false);put({todo:t,pk:k});readyTab()}}
function pkTog(k,from){const x=packs().find(v=>v.k===k);if(!x)return;const a=from.querySelector('svg')?.getBoundingClientRect();put(x.c?{pk:{[k]:{d:x.d?0:1}}}:{todo:{[k]:!x.d}});readyTab();
 const to=$(`#rp0 [data-pk="${k}"] svg`);if(!to||!a||calmly)return;const b=to.getBoundingClientRect(),dx=a.left-b.left,dy=a.top-b.top;to.animate([{transform:`translate(${dx}px,${dy}px) scale(${a.width/b.width})`},{transform:`translate(${dx*.45}px,${dy*.45-70}px) scale(1.25) rotate(${x.d?-14:14}deg)`,offset:.55},{transform:'none'}],{duration:460,easing:'cubic-bezier(.3,.7,.3,1)'})}

// 회화
const JG=[['all','전체'],['eat','식당'],['shop','쇼핑'],['go','이동·숙소'],['sos','긴급']],jgOf=c=>({식당:'eat',계산:'shop',쇼핑:'shop',호텔:'go',택시:'go',거리:'go',긴급:'sos'})[c]||'eat';
const SOS=[['110','경찰','110'],['119','구급·화재','119'],['050-3816-2787','여행자 핫라인 (한국어, 24시간)','+815038162787'],['+82-2-3210-0404','영사콜센터','+82232100404']];
function jpPane(p){const l=JPN.map((j,i)=>[j,i]).filter(([j])=>JC==='all'||jgOf(j[3])===JC);
 p.innerHTML=`<div class="cq2">${JG.map(([k,t])=>`<button class="bt s" data-jc="${k}" aria-pressed="${JC===k}">${t}</button>`).join('')}</div><ul class="jl">${l.map(([j,i])=>`<li><button data-jp="${i}"><b>${j[0]}</b><span lang="ja">${j[1]}</span><small>${j[2]}</small></button>${sayBtn(j[1])}</li>`).join('')}</ul>${JC==='all'||JC==='sos'?`<h3 class="uh">긴급 연락처</h3><div class="so">${SOS.map(([n,t,l])=>`<a href="tel:${l}"><b>${n}</b><span>${t}</span></a>`).join('')}</div>`:''}`}

// 메모
function mmPane(p){p.innerHTML=`<div class="m2"><div><textarea class="fi" id="memo" placeholder="예약 번호, 좌석, 살 것" aria-label="메모">${esc(S.memo.all||'')}</textarea><p class="src" id="syn">${syncText()}</p>${mvHtml()}</div><div>
 ${FACTS.filter(f=>f[0]!=='급할 때').map(([a,b])=>`<details class="fq"><summary>${a}</summary><p>${b}</p></details>`).join('')}
 <details class="fq"><summary>출처</summary><p>${SRC.map(([t,u])=>`<a href="${u}" ${EXT}>${t}</a>`).join(', ')}</p><p class="src">지도 © OpenStreetMap 기여자, OpenMapTiles, OpenFreeMap. 철도 Seo-4d696b75/station_database(CC BY 4.0). 도보 경로 OSRM. 예보 일본 기상청, MET Norway(CC BY 4.0)${INC?'':', 자동 갱신 <a href="https://open-meteo.com/" '+EXT+'>Open-Meteo</a>(<a href="https://creativecommons.org/licenses/by/4.0/" '+EXT+'>CC BY 4.0</a>)'}. 사진 위키미디어 공용. '예시' 표시는 해당 가게가 아닌 같은 음식의 사진.</p></details></div></div>`;
 let t;$('#memo').oninput=e=>{clearTimeout(t);t=setTimeout(()=>put({memo:{all:e.target.value}}),700)}}

document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
 if(b=q('[data-ry]')){if(VIEW!=='check'||!b.getAttribute('role'))return;RT=b.dataset.ry;readyTab();$(`[data-ry="${RT}"]`)?.scrollIntoView({inline:'center',block:'nearest'})}
 else if(b=q('[data-bk]')){const k=b.dataset.bk,on=!S.todo[k];put({todo:{[k]:on}});b.setAttribute('aria-pressed',on);b.closest('li').classList.toggle('fin',on);setTimeout(()=>{if(VIEW==='check'&&RT==='bk')readyTab()},calmly?0:420)}
 else if(b=q('[data-hd]')){HD0=+b.dataset.hd;readyPane()}
 else if(b=q('[data-pd]')){put({pk:{[b.dataset.pd]:{t:'',d:0}}});readyTab()}
 else if(b=q('[data-pk]'))pkTog(b.dataset.pk,b);
 else if(b=q('[data-jc]')){JC=b.dataset.jc;readyPane()}
 else if(b=q('[data-jp]')){const j=JPN[b.dataset.jp];big(j[1],j[0],j[2])}});
