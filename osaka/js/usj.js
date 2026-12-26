// ---------- 유니버설 공략: 어트랙션 자료, 동선 계산, 화면 ----------
Object.assign(PIC,{
trolley:['#3f7d3a',P('M0 150V96Q50 70 110 84T200 70V150z','#2c5f2b')+N(6).map(i=>P(`M${8+i*36} 60q14-26 30 0q-15-8-30 0z`,['#5aa54a','#74bd57'][i%2])).join('')+L('M-6 112L84 92','#d8a24a',8)+L('M122 104L208 124','#d8a24a',8)+N(5).map(i=>L(`M${8+i*18} ${110-i*4}v26`,'#8a5a34',5)).join('')+N(5).map(i=>L(`M${128+i*17} ${106+i*4}v26`,'#8a5a34',5)).join('')+G(102,72,1,'<g transform="rotate(-10)">'+P('M-34-14H34L26 16H-26z','#a8632c')+R(-36,-20,72,9,'#d98b45',4)+C(-14,18,9,'#33303f')+C(14,18,9,'#33303f')+C(-13,-30,9,'#f5c7a1')+C(13,-30,9,'#f5c7a1')+L('M-18-38l-8-15M18-38l8-15','#f5c7a1',5)+'</g>')+N(4).map(i=>P(`M${84+i*13} 116l4 10 4-10z`,'#ffe27a')).join('')],
egg:['#7fd0f2',P('M0 150V104Q56 66 112 98T200 92V150z','#62b74a')+P('M118 150V72Q144 44 172 74V150z','#4d9c3c')+N(4).map(i=>R(126+(i%2)*20,84+Math.floor(i/2)*24,10,10,'#7ccf5e',3)).join('')+[['#e8412c',46,112],['#ffd43b',84,104],['#2f8fe8',122,120]].map(([c,x,y])=>E(x,y,17,22,'#fff')+C(x-6,y-6,5,c)+C(x+7,y+3,5,c)+C(x-3,y+11,4,c)).join('')+cloud(14,30,.5,'#fff')+cloud(120,22,.4,'#fff')],
hut:['#5a7fb0',C(38,34,15,'#fff0b8')+P('M0 150V118Q90 92 200 116V150z','#3f6a45')+R(112,78,56,48,'#b9a68a',3)+P('M102 82L140 48L178 82z','#6b4a34')+R(132,98,16,28,'#4a3324',2)+C(122,92,5,'#ffd86b')+C(158,92,5,'#ffd86b')+L('M-6 104Q36 62 74 92T126 132','#8fa2b8',7)+N(4).map(i=>L(`M${8+i*28} ${[98,82,88,110][i]}V150`,'#6f8298',3)).join('')+G(52,74,.6,P('M-30 10Q-34-14 0-16Q32-14 30 10z','#c98a4a')+C(-10,-22,9,'#f5c7a1')+C(12,-22,9,'#f5c7a1'))],
splash:['#2f7a6a',P('M0 0H200V70Q150 40 96 54T0 40z','#1f5a4c')+P('M96 22L150 22L190 150H60z','#7fcbe2')+L('M106 30L84 146M140 30L170 146','#c9f0fa',4)+G(122,84,1,'<g transform="rotate(20)">'+P('M-30-8H30L22 14H-24z','#d8a12c')+C(-12,-16,8,'#f5c7a1')+C(8,-16,8,'#f5c7a1')+L('M-16-24l-6-13M12-24l8-12','#f5c7a1',4)+'</g>')+N(9).map(i=>C(58+i*16,132-(i%3)*12,8+(i%2)*4,'#e8fbff')).join('')+P('M8 150Q14 92 46 84L58 96L40 104Q34 124 40 150z','#3f8a5a')+C(44,92,3,'#fff')],
shark:['#2c8fb5',C(158,30,15,'#fff0b8')+P('M0 78Q25 68 50 78T100 78T150 78T200 78V150H0z','#1f6f94')+P('M84 82Q100 34 134 30Q118 56 130 82z','#6d7f8f')+G(48,70,.9,P('M-34 0H34L24 20H-26z','#e8412c')+R(-26,-20,44,8,'#ffd86b',2)+L('M-22-12V0M14-12V0','#fff',3)+C(-12,-5,6,'#f5c7a1')+C(4,-5,6,'#f5c7a1'))+P('M0 104Q25 94 50 104T100 104T150 104T200 104V150H0z','#175b7c')+P('M0 128Q25 118 50 128T100 128T150 128T200 128V150H0z','#114a66')],
lab:['#f4d23c',R(22,26,156,86,'#4a4f63',8)+R(30,34,140,70,'#7fe0f0',4)+N(3).map(i=>C(60+i*40,70,17,['#e8412c','#8a4fd0','#2ea56f'][i])).join('')+N(3).map(i=>C(56+i*40,64,5,'#ffffffaa')).join('')+R(40,118,120,22,'#7a4a1e',6)+N(4).map(i=>C(60+i*27,116,10,'#f5c7a1')).join('')+N(4).map(i=>P(`M${50+i*27} 114a10 10 0 0 1 20 0z`,['#3b2a1e','#8a5a34'][i%2])).join('')],
blast:['#2a2352',N(5).map(i=>L(`M100 74L${100+92*Math.cos(i*1.256-1.57)} ${74+92*Math.sin(i*1.256-1.57)}`,'#4a3f8a',10)).join('')+C(100,66,42,'#ff5a8a')+C(100,66,30,'#fff')+C(100,66,18,'#ff5a8a')+C(100,66,7,'#fff')+P('M34 150L52 112H84L78 128H66L60 150z','#ffd43b')+R(78,108,26,9,'#4fd8c8',4)+L('M106 112L122 90','#7cf0e2',5)+P('M166 150L148 112H120L126 128H136L142 150z','#4fd8c8')],
ncoast:['#1b1650',N(16).map(i=>C(10+(i*53)%190,8+(i*31)%64,1.6,'#fff')).join('')+C(164,30,13,'#ffe9b0')+N(9).map(i=>L(`M${i*25} 150V${[96,70,52,64,96,110,86,64,72][i]}`,'#4a3f9a',3)).join('')+L('M-10 110Q46 14 100 90T210 66','#ff4f9a',9)+L('M-10 110Q46 14 100 90T210 66','#ffd0e4',2)+N(3).map(i=>G(42+i*20,54+i*9,.46,R(-20,-20,40,20,'#4fd8c8',7)+C(0,-28,10,'#f5c7a1')+L('M-6-38l-6-16M6-38l6-16','#f5c7a1',5))).join('')],
bcoast:['#7a2a5a',cloud(18,28,.5,'#ffb8d0')+N(9).map(i=>L(`M${i*25} 150V${[70,60,84,104,96,72,56,66,96][i]}`,'#a85a8a',3)).join('')+L('M-10 66Q46 92 92 108T160 54T210 104','#ffd43b',9)+N(3).map(i=>G(120+i*20,82-i*12,.5,'<g transform="scale(-1 1)">'+R(-20,-20,40,20,'#e8412c',7)+C(0,-28,10,'#f5c7a1')+'</g>')).join('')+L('M96 60H60M72 48L58 60L72 72','#fff',6)],
beer:['#7a4a22',E(100,128,58,10,'#5a3416')+P('M62 50H132L126 126H68z','#f0a93a')+L('M130 66q28-2 24 26t-30 18','#f0a93a',10)+P('M56 54Q56 34 74 38Q84 22 100 34Q118 22 126 38Q144 36 138 54Q132 68 122 58Q110 72 98 60Q84 72 76 60Q62 68 56 54z','#fff6e0')+N(6).map(i=>C(76+(i%3)*20,84+Math.floor(i/3)*20,3,'#ffd98a')).join('')],
diner:['#4fb8c4',P('M36 78Q38 40 100 40T164 78z','#e2a045')+N(8).map(i=>E(58+i*12,54+(i%3)*7,3.4,2.2,'#fff3d8')).join('')+R(32,78,136,11,'#5fae4a',5)+R(36,88,128,16,'#7a3f22',7)+P('M36 88H164L150 98L136 88L120 99L104 88L88 98L70 88L56 98z','#ffcf4a')+R(38,104,124,20,'#d8923a',9)+L('M150 40L170 16','#e8412c',5)],
snack:['#ffd1dc',P('M58 60H142L128 140H72z','#fff')+N(4).map(i=>R(62+i*21,60,11,64,'#2f8fe8')).join('')+N(9).map(i=>C(62+(i%5)*19,54-(i>4?14:0),13,['#fff3c9','#ffe08a'][i%2])).join('')]
});
// 시간대별 평균 대기(9~19시, 분). w: 측정값, e: 평균에서 모양을 추정. f: 작년 1월 2일 실측으로 보정
const cv=(a,b,c,d,e,f,ten)=>[a,ten||(a+b)/2,b,(b+c)/2,c,(c+d)/2,d,(d+e)/2,e,(e+f)/2,f].map(Math.round);
const ZN={nin:['닌텐도 월드','#e8412c'],pot:['해리포터 마을','#6d4bb8'],jur:['쥬라기 파크','#2f8a4a'],ami:['죠스 마을','#1f7fb0'],wat:['워터월드','#8a6a3a'],min:['미니언 파크','#d8a200'],sf:['샌프란시스코','#d8702a'],ny:['뉴욕','#7a7f92'],hol:['할리우드','#d8387a'],won:['원더랜드','#e86aa8']};
const RD={
DK:{n:'동키콩 크레이지 트롤리',j:'ドンキーコングのクレイジー・トロッコ',z:'nin',p:'trolley',h:107,sc:3,du:3,w:cv(188,177,159,175,160,99,209),f:1.2,sr:60,d:'광산 수레를 타고 정글을 달리는 코스터. 끊어진 선로를 뛰어넘는 것처럼 보이는 장면이 하이라이트.',t:['파크에서 줄이 가장 긴 곳. 하루 중 19시대가 가장 짧음','개장 직후에도 사람이 몰려 길다. 못 잡으면 저녁으로 미루기']},
MK:{n:'마리오 카트',j:'マリオカート ～クッパの挑戦状～',z:'nin',p:'kart',h:107,sc:2,du:5,w:cv(100,129,116,112,101,64,134),f:1.35,sr:50,in:1,d:'AR 안경을 쓰고 화면 속 상대에게 등껍질을 던지며 달리는 실내 레이스. 속도는 느리고 게임에 가까움.',t:['핸들 양쪽 버튼으로 던짐. 고개를 돌린 방향이 조준','안경 쓴 채로 고글 착용 가능']},
YO:{n:'요시 어드벤처',j:'ヨッシー・アドベンチャー',z:'nin',p:'egg',h:92,sc:1,du:5,w:[72,82,88,84,80,78,78,78,74,64,50],e:1,f:1.2,sr:0,d:'공룡 등에 앉아 버섯 왕국을 천천히 도는 탈것. 구역 전체가 내려다보여 사진 찍기 좋음.',t:['무섭지 않음, 전망 위주','싱글라이더 없음']},
HP:{n:'해리포터 포비든 저니',j:'ハリー・ポッター・アンド・ザ・フォービドゥン・ジャーニー',z:'pot',p:'wizard',h:122,sc:3,du:5,w:cv(30,50,51,57,58,29),f:1.2,sr:35,in:1,d:'호그와트 성 안에서 빗자루를 타고 나는 영상 라이드. 실제로 몸이 크게 기울고 흔들림.',t:['성 내부를 걷는 줄 자체가 볼거리. 싱글라이더는 이 구간을 일부 건너뜀','멀미가 있으면 식사 전에 타기']},
HIP:{n:'히포그리프',j:'フライト・オブ・ザ・ヒッポグリフ',z:'pot',p:'hut',h:92,sc:2,du:2,w:[42,56,62,65,66,69,72,75,70,62,55],e:1,f:1.2,sr:0,d:'해리포터 마을 언덕을 도는 짧고 가벼운 코스터. 달리는 동안 성이 한눈에 보임.',t:['비가 많이 오면 멈춤','탑승 2분, 대기 40분 이상이면 비추천']},
FD:{n:'플라잉 다이너소어',j:'ザ・フライング・ダイナソー',z:'jur',p:'dino',h:132,sc:5,du:3,w:cv(39,62,61,64,69,44),f:1,sr:40,d:'엎드린 자세로 매달려 나는 코스터. 파크에서 가장 무서운 놀이기구.',t:['아침 9시대가 가장 짧음. 모두 닌텐도로 뛸 때 먼저 타기','폰, 열쇠까지 무료 로커에 넣고 금속 탐지기 통과','키 132cm 이상 198cm 미만. 비바람이 세면 멈춤']},
HD:{n:'할리우드 드림',j:'ハリウッド・ドリーム・ザ・ライド',z:'hol',p:'ncoast',h:132,sc:4,du:3,w:cv(59,66,61,72,83,72),f:.85,sr:30,d:'좌석 스피커로 노래를 골라 들으며 달리는 간판 코스터. 붕 뜨는 구간이 많음.',t:['해 진 뒤에 타면 조명이 켜져 더 예쁨','입구 바로 옆이라 입장하자마자 타기 좋음','금속 탐지기 검사 있음']},
BD:{n:'할리우드 드림 백드롭',j:'ハリウッド・ドリーム・ザ・ライド ～バックドロップ～',z:'hol',p:'bcoast',h:132,sc:5,du:3,w:cv(69,78,75,85,93,77),f:1.05,sr:0,d:'같은 선로를 뒤로 달림. 앞이 안 보여 훨씬 무서움.',t:['싱글라이더 대상 아님. 일반 줄이나 익스프레스만','1월 22일부터 쉬기 때문에 이번에는 탑승 가능']},
JP:{n:'쥬라기 파크 보트',j:'ジュラシック・パーク・ザ・ライド',z:'jur',p:'splash',h:107,sc:3,du:7,w:cv(32,38,37,38,27,13,40),f:1.15,sr:15,wet:1,d:'보트로 공룡 섬을 돌다가 마지막에 급강하하는 탈것.',t:['1월 저녁에 젖으면 매우 추움. 비옷 입고 한낮에 타기','1월 9일부터 쉬기 때문에 이번에는 탑승 가능']},
JW:{n:'죠스',j:'ジョーズ',z:'ami',p:'shark',h:0,sc:2,du:7,w:[28,33,36,37,38,39,40,38,33,27,20],e:1,f:1.2,sr:15,wet:1,d:'배를 타고 마을을 돌다가 상어를 만나는 탈것. ',t:['일본어를 몰라도 상황은 다 이해됨','배 바깥쪽 자리는 물이 튐']},
MIN:{n:'미니언 라이드',j:'ミニオン・ハチャメチャ・ライド',z:'min',p:'lab',h:102,sc:2,du:5,w:cv(41,46,49,56,56,36),f:1.2,sr:35,in:1,d:'커다란 돔 화면 앞에서 차가 덜컹거리는 영상 라이드. ',t:['실내라 비 올 때 좋음']},
CM:{n:'미니언 슈팅 미션',j:'ミニオン・ハチャメチャ・ミッション',z:'min',p:'blast',h:0,sc:1,du:7,w:[18,27,32,34,35,37,39,40,37,30,24],e:1,f:1.2,sr:0,in:1,d:'움직이는 바닥에 서서 화면 속 목표를 맞히는 슈팅 게임. 둘이 점수 겨루기 좋음.',t:['몸으로 타는 게 아니라 멀미 걱정 없음']}
};
const FO=[ // 먹을 곳
{id:'KIN',n:'키노피오 카페',j:'キノピオ・カフェ',a:[34.66788,135.4302],p:'diner',z:'nin',d:'버섯 모양 햄버거가 나오는 닌텐도 구역 식당. 구역 안에서 줄 서고 자리 안내받음'},
{id:'YSI',n:'요시 스낵 아일랜드',j:'ヨッシー・スナック・アイランド',a:[34.66817,135.43044],p:'snack',z:'nin',d:'등껍질 모양 빵 같은 들고 먹는 간식'},
{id:'TBS',n:'스리 브룸스틱스',j:'三本の箒',a:[34.66779,135.43117],p:'kaiseki',z:'pot',d:'해리포터 마을의 영국식 식당. 피시 앤 칩스와 고기 접시'},
{id:'HOG',n:'호그스 헤드 (버터맥주)',j:'ホッグズ・ヘッド・パブ',a:[34.66786,135.43129],p:'beer',z:'pot',d:'버터맥주를 파는 술집. 이름과 달리 알코올 없는 단 음료, 겨울에는 따뜻한 것도 있음'},
{id:'DIS',n:'디스커버리 레스토랑',j:'ディスカバリー・レストラン',a:[34.66509,135.43085],p:'curry',z:'jur',d:'공룡 화석 아래에서 먹는 넓은 식당. 자리 잡기 쉬운 편'},
{id:'HAP',n:'해피니스 카페',j:'Happiness Cafe',a:[34.6641,135.4321],p:'omu',z:'min',d:'미니언 구역 옆의 밝은 식당'},
{id:'MEL',n:'멜즈 드라이브인',j:"Mel's Drive-In",a:[34.66579,135.43343],p:'diner',z:'hol',d:'옛날 미국 자동차가 늘어선 햄버거 가게'},
{id:'LOU',n:'루이스 피자',j:'ルイズ N.Y. ピザパーラー',a:[34.66415,135.43298],p:'bun',z:'ny',d:'조각 피자를 빨리 먹고 나오기 좋음'}
];
const EP={ // 익스프레스 패스(시작 가격은 castel 정리 기준)
no:{n:'없음',s:'',y:0,x:[],o:[],nin:0},
t4:{n:'트롤리 4종',s:'동키콩, 마리오 카트, 해리포터·플라잉 중 1, 죠스·쥬라기 중 1',y:14800,x:['DK','MK'],o:[['HP','FD'],['JW','JP']],nin:1},
r5:{n:'레이스 5종',s:'동키콩, 마리오 카트, 플라잉, 해리포터, 미니언 슈팅',y:16800,x:['DK','MK','FD','HP','CM'],o:[],nin:1},
a5:{n:'어드벤처 5종',s:'마리오 카트, 요시, 할리우드 드림, 플라잉, 미니언 라이드',y:18900,x:['MK','YO','HD','FD','MIN'],o:[],nin:1},
s4:{n:'스릴 4종',s:'백드롭, 할리우드 드림, 플라잉, 추가 1. 닌텐도 입장은 없음',y:9800,x:['BD','HD','FD'],o:[],nin:0}};
const TV={thr:{DK:10,MK:8,HP:8,FD:10,HD:9,BD:7,JP:5,JW:5,MIN:4,CM:3,HIP:3,YO:2},mix:{DK:10,MK:10,HP:9,FD:7,HD:8,JP:6,JW:7,MIN:6,CM:5,YO:4,HIP:4,BD:0},mild:{MK:10,HP:7,YO:8,MIN:8,JW:7,CM:7,HIP:6,JP:5,DK:7,HD:0,FD:0,BD:0}};
const OPEN9=495,CLOSE=1200; // 예상 개장 8:15, 폐장 20:00
const U=()=>{const o={ex:'no',sr:true,ta:'mix',tk:0,sh:1080,off:{},done:{},w:{},live:false,...(S.usj||{})};o.arr=o.gt??720;return o};
const inUsj=()=>nowJ().ymd==='2027-01-02';
const uname=k=>RD[k]?.n||FO.find(f=>f.id===k)?.n||({GATE:'입구',SHOW:'퍼레이드 자리'})[k]||'';
const al=k=>k==='BD'?'HD':k; // 백드롭은 할리우드 드림과 같은 건물
const upos=k=>k==='BD'?[34.66655,135.43395]:k==='SHOW'||k==='GATE'?UG.n[k]:RD[k]?UG.n[k]:FO.find(f=>f.id===k).a;
const uw=(a,b)=>(a=al(a),b=al(b),a===b)?0:(UG.r[a+'-'+b]||UG.r[b+'-'+a]||[250])[0];
// 어느 시각의 일반 줄 예상(분). 앱에서 본 숫자를 넣었으면 45분 동안 그 값을 씀
function uwait(k,t,o){const r=RD[k],p=o?.w?.[k];if(p&&Math.abs(t-p.t)<=45)return p.m;const h=Math.max(0,Math.min(10,(t-570)/60)),i=Math.floor(h),v=(r.w[i]+((r.w[Math.min(10,i+1)]-r.w[i])*(h-i)))*r.f;return Math.max(5,Math.round(v*(t<540?.55+.45*Math.max(0,(t-OPEN9)/45):1)/5)*5)}
const usr=(k,t,o)=>{const r=RD[k];if(!r.sr)return null;const a=r.w.reduce((x,y)=>x+y,0)/11*r.f;return Math.max(5,Math.round(r.sr*Math.min(1.25,Math.max(.4,uwait(k,t,o)/a))/5)*5)};
const EAT=['TBS','MEL','HAP','DIS'];
function solve(o,exs){const val=TV[o.ta],ids=Object.keys(RD).filter(k=>!o.off[k]&&!o.done[k]&&(val[k]||o.on?.[k])),ix=Object.fromEntries(ids.map((k,i)=>[k,1<<i])),L=1<<ids.length,H=L<<1,t0=o.from??Math.max(o.arr,OPEN9)+(o.arr<OPEN9?5:0),nx=EP[o.ex].nin,free=o.from===undefined&&o.arr<=500;
 const tk=o.tk?o.tk*60:nx?720:o.arr<=510?660:o.arr<=540?750:1110; // 정리권 시각을 아직 모를 때의 가정
 let beam=[{t:t0,at:o.at||'GATE',m:(o.lun?L:0)|(o.sh&&o.sh>t0-20?0:H),n:0,s:0,q:0,wk:0,p:null}],best=beam[0];
 const go=(b,k,ex)=>{const d=uw(b.at,k),mv=Math.max(1,Math.round(d/62));return {t:b.t+mv,d,mv}};
 for(let step=0;step<ids.length+2;step++){const out=new Map(),put=(x,b,rec)=>{x.p={b,rec};const key=x.m+'|'+x.at+'|'+x.n,v=out.get(key);if(!v||x.s-x.t*.012>v.s-v.t*.012)out.set(key,x)};
  for(const b of beam){for(const k of ids){if(b.m&ix[k])continue;const g=go(b,k),nin=RD[k].z==='nin';let t=g.t,wait0=0;if(nin&&b.n!==1){if(b.n===2)continue;const fr=free&&t<=OPEN9+25;if(!fr&&t<tk){if(tk-t>25)continue;wait0=tk-t;t=tk}}
    if(t>CLOSE-3)continue;const w=uwait(k,t,o),e=exs.includes(k),z=!e&&o.sr?usr(k,t,o):null,md=e?'ex':z!==null&&w-z>=15?'sr':'std',q=e?15:md==='sr'?z:w,end=t+q+RD[k].du+8;if(end>CLOSE+75)continue;
    put({t:end,at:k,m:b.m|ix[k],n:nin?1:b.n===1?2:b.n,s:b.s+(val[k]||6)-(q+wait0)*.022-g.mv*.03-(RD[k].wet&&(t<630||t>975)?1.2:0),q:b.q+q,wk:b.wk+g.d},b,{k,t0:t,mv:g.mv,d:g.d,from:b.at,q,w,md,end,wait0})}
   if(!(b.m&L)&&b.t>=640&&b.t<=870){const c=(b.n===1?['KIN']:EAT).map(k=>[uw(b.at,k),k]).sort((x,y)=>x[0]-y[0])[0],mv=Math.max(1,Math.round(c[0]/62)),t=b.t+mv;put({...b,t:t+45,at:c[1],m:b.m|L,s:b.s+7-Math.abs(t-725)*.008,wk:b.wk+c[0]},b,{k:c[1],eat:1,t0:t,mv,d:c[0],from:b.at,q:0,end:t+45})}
   if(!(b.m&H)&&b.t>=o.sh-75&&b.t<=o.sh-5){const d=uw(b.at,'SHOW'),mv=Math.max(1,Math.round(d/62));put({...b,t:o.sh+30,at:'SHOW',n:b.n===1?2:b.n,m:b.m|H,s:b.s+7.5-Math.max(0,o.sh-b.t-mv-25)*.03,wk:b.wk+d},b,{k:'SHOW',show:1,t0:b.t+mv,mv,d,from:b.at,q:0,end:o.sh+30})}}
  if(!out.size)break;beam=[...out.values()].sort((a,b)=>(b.s-b.t*.012)-(a.s-a.t*.012)).slice(0,260);for(const x of beam)if(x.s-x.t*.0004>best.s-best.t*.0004)best=x}
 const st=[];for(let x=best;x.p;x=x.p.b)st.unshift(x.p.rec);return {st,q:best.q,wk:best.wk,end:best.t,s:best.s,n:st.filter(r=>RD[r.k]).length,tk}}
function plan2(o){const e=EP[o.ex];let l=[e.x];e.o.forEach(g=>l=l.flatMap(a=>g.map(k=>[...a,k])));return l.map(x=>solve(o,x)).sort((a,b)=>b.s-a.s)[0]}
let UP2=null;
function replan(){const o=U(),n=nowJ();if(o.live&&inUsj()){o.from=Math.max(OPEN9,n.m);const last=Object.entries(o.done).filter(([,v])=>v).sort((a,b)=>b[1]-a[1])[0];if(last)o.at=last[0];o.lun=n.m>870}UP2=plan2(o);UP2.o=o;UP2.alt=o.sr?plan2({...o,sr:false}):null;return UP2}
// 지도에 넘길 모양: 번호 붙은 지점과 실제 보행로
const dec=s=>{const o=[];let i=0,y=0,x=0;const rd=()=>{let r=0,b,h=0;do{b=s.charCodeAt(i++)-63;r|=(b&31)<<h;h+=5}while(b>=32);return r&1?~(r>>1):r>>1};while(i<s.length){y+=rd();x+=rd();o.push([x/1e5,y/1e5])}return o};
const upath=(a,b)=>{a=al(a);b=al(b);if(a===b)return [[upos(a)[1],upos(a)[0]],[upos(b)[1]+1e-5,upos(b)[0]]];const f=UG.r[a+'-'+b],r=UG.r[b+'-'+a];return f?dec(f[1]):r?dec(r[1]).reverse():[[upos(a)[1],upos(a)[0]],[upos(b)[1],upos(b)[0]]]};
function uday(){const p=UP2||replan(),st=p.st.map((r,i)=>{const R0=RD[r.k];return {i:i+1,id:'usj-'+(i+1),k:r.k,n:r.show?'퍼레이드·나이트쇼':uname(r.k),j:R0?.j||'',a:upos(r.k),p:r.show?'parade':R0?.p||FO.find(f=>f.id===r.k).p,c:r.eat?'eat':r.show?'see':'play',col:R0?ZN[R0.z][1]:'',t:hm(r.t0),em:r.eat?'점심 45분':r.show?hm(p.o.sh)+' 시작 가정':(r.md==='sr'?'싱글 ':r.md==='ex'?'익스프레스 ':'')+r.q+'분 대기',rec:r}});
 return {id:'usj',dt:'유니버설',st,s:[],c:['#0f3fb0','#ffd43b'],segs:p.st.map((r,i)=>({key:'usj-'+i,l:{g:'walk',gm:r.mv,gy:0},parts:[{t:'walk',p:upath(r.from,r.k)}],to:st[i],d:[r.d]}))}}

// 화면
const seg=(k,l,v)=>`<div class="sg" role="group">${l.map(([x,t,s])=>`<button data-us="${k}:${x}" aria-pressed="${String(v)===String(x)}">${t}${s?`<small>${s}</small>`:''}</button>`).join('')}</div>`;
const hrs=n=>n>=60?`${Math.floor(n/60)}시간${n%60?' '+n%60+'분':''}`:n+'분';
const bars=(k,o,big)=>{const r=RD[k],v=N(11).map(i=>uwait(k,570+i*60,{})),mx=Math.max(...v),mn=Math.min(...v);return `<span class="wb ${big?'big':''}">${v.map((x,i)=>`<i class="${x===mn?'b':''}" style="height:${Math.max(8,x/mx*100)}%" data-tip="${9+i}시대 약 ${x}분">${big?`<u>${x}</u>`:''}</i>`).join('')}</span>`};
const skull=n=>`<span class="sk5" aria-label="무서움 ${n}/5">${N(5).map(i=>`<i class="${i<n?'on':''}"></i>`).join('')}</span>`;
const MD={std:['같이 타기','#1f6fb8'],sr:['싱글라이더, 따로','#0f7a55'],ex:['익스프레스','#a8324a']};
function uResult(){const p=UP2,o=p.o,a=p.alt,rows=p.st.map((r,i)=>{const R0=RD[r.k],[m,c]=MD[r.md]||[];return `<li class="${o.done[r.k]?'dn':''}"><button class="us" data-ug="${i+1}"><span class="un" style="--z:${R0?ZN[R0.z][1]:r.show?'#5b6b8c':'#e8662c'}">${i+1}</span><span class="up">${thumb(r.k,r.show?'parade':R0?.p||FO.find(f=>f.id===r.k).p)}</span><span class="ut"><em>${hm(r.t0)}</em><b>${r.show?'퍼레이드·나이트쇼 자리 잡기':uname(r.k)}</b><small>${r.eat?'점심 45분':r.show?`${hm(o.sh)} 시작으로 가정, 시각은 앱에서 확인`:`<span class="md" style="--m:${c}">${m}</span> 약 ${r.q}분 대기${r.md==='sr'?`, 일반 줄은 ${r.w}분`:''}`}</small></span></button>${R0&&o.live?`<button class="bt s" data-ud="${r.k}">탔음</button>`:''}<p class="uk">${r.d>25?`걷기 ${r.mv}분 (${fmtM(r.d)})`:''}${r.wait0?`${r.d>25?', ':''}입장 시각까지 ${r.wait0}분 대기`:''}</p></li>`}).join('');
 const miss=Object.keys(RD).filter(k=>!o.off[k]&&!o.done[k]&&TV[o.ta][k]&&!p.st.some(r=>r.k===k));
 $('#ur').innerHTML=`<div class="uz"><div><b>${p.n}개</b><span>탈 것</span></div><div><b>${hrs(p.q)}</b><span>줄 서는 시간</span></div><div><b>${(p.wk/1000).toFixed(1)}km</b><span>걷기</span></div><div><b>${hm(Math.min(p.end,1275))}</b><span>끝</span></div></div>
 ${a?`<p class="uv">${icon('star')}<span>${p.n>a.n?`싱글라이더 사용 시 <b>${p.n-a.n}개 추가</b>${a.q-p.q>10?`, 대기 ${hrs(a.q-p.q)} 감소`:''}`:a.q-p.q>10?`싱글라이더 사용 시 대기 <b>${hrs(a.q-p.q)}</b> 감소`:'이 조건에서는 싱글라이더 차이가 크지 않음'}</span></p>`:''}
 <ol class="ul">${rows||'<li class="mut">남은 시간에 탈 수 있는 것 없음</li>'}</ol>
 ${miss.length?`<p class="src">제외된 탈 것: ${miss.map(uname).join(', ')}. 탈 것을 줄이면 추가 가능.</p>`:''}
 <p class="src">대기는 올해 8–12월 시간대별 평균을 작년 1월 2일 기록으로 보정한 예상. 닌텐도 입장은 ${o.arr<=500&&!o.live&&p.st[0]&&RD[p.st[0].k]?.z==='nin'?'개장 직후 자유 입장':hm(p.tk)+(+o.tk?' 정리권으':' 저녁 입장으')}로 계산. 당일에는 앱 숫자가 우선.</p>`}
function uctl(){const o=U();$('#uc').innerHTML=`<div class="uf"><h3>게이트 도착</h3>${seg('gt',[[600,'10:00','료칸 08:00 출발'],[660,'11:00','료칸 09:00 출발'],[720,'12:00','지금 일정'],[780,'13:00','료칸 11:00 출발']],o.arr)}</div>
 <div class="uf"><h3>싱글라이더</h3>${seg('sr',[[true,'쓰기','탈 때만 따로'],[false,'안 쓰기','항상 옆자리']],o.sr)}</div>
 <div class="uf"><h3>취향</h3>${seg('ta',[['thr','스릴','코스터 위주'],['mix','골고루','대표작 위주'],['mild','순한 맛','코스터 빼기']],o.ta)}</div>
 <div class="uf"><h3>익스프레스 패스</h3>${seg('ex',Object.entries(EP).map(([k,e])=>[k,e.n,e.y?yen(e.y)+'부터':'0엔']),o.ex)}${o.ex!=='no'?`<p class="src" style="margin-top:6px">${EP[o.ex].s}. 1일권과 합치면 1인 ${wonK(10900+EP[o.ex].y)}부터, 하루 상한 초과</p>`:''}</div>
 <div class="uf two"><label><span>닌텐도 정리권 시각</span><select class="fi" data-usel="tk"><option value="0">아직 모름</option>${N(11).map(i=>`<option value="${9+i}" ${+o.tk===9+i?'selected':''}>${9+i}:00</option>`).join('')}</select></label><label><span>퍼레이드 시각</span><select class="fi" data-usel="sh"><option value="0" ${!+o.sh?'selected':''}>안 봄</option>${[1020,1050,1080,1110,1140].map(t=>`<option value="${t}" ${+o.sh===t?'selected':''}>${hm(t)}</option>`).join('')}</select></label></div>
 <div class="uf"><h3>탈 것 고르기 <small>누르면 빼거나 넣음</small></h3><div class="uo">${Object.keys(RD).map(k=>{const on=!o.off[k]&&TV[o.ta][k];return `<button data-uo="${k}" aria-pressed="${!!on}" ${TV[o.ta][k]?'':'disabled title="이 취향에서는 뺌"'} style="--z:${ZN[RD[k].z][1]}"><i></i>${RD[k].n}</button>`}).join('')}</div></div>
 ${inUsj()?`<button class="rp" data-us="live:${!o.live}" aria-pressed="${!!o.live}">${icon('clock')}<span><b>지금부터 다시 짜기 ${o.live?'켜짐':''}</b>현재 시각과 탄 것을 반영</span><i class="sw"></i></button>`:''}`}
let uf='all';
function ucards(){const o=U(),t=inUsj()?nowJ().m:0,l=Object.keys(RD).filter(k=>uf==='all'||(uf==='sr'&&RD[k].sr)||(uf==='thr'&&RD[k].sc>=4)||(uf==='mild'&&RD[k].sc<=2)||(uf==='in'&&RD[k].in));
 $('#ua').innerHTML=l.map(k=>{const r=RD[k],v=N(11).map(i=>uwait(k,570+i*60,{})),mn=Math.min(...v),bi=v.indexOf(mn);return `<button class="ua" data-ur="${k}"><span class="uai">${thumb(k,r.p)}<em style="background:${ZN[r.z][1]}">${ZN[r.z][0]}</em></span><span class="uab"><b>${r.n}</b>${skull(r.sc)}<small>${r.d.split('. ')[0]}</small>${bars(k,o)}<span class="uax"><i>9시</i><i>14시</i><i>19시</i></span><span class="uam">${t?`지금 약 ${uwait(k,t,o)}분`:`${9+bi}시대 ${mn}분이 최단`}${r.sr?`<u>싱글 약 ${r.sr}분</u>`:''}</span></span></button>`}).join('')}
function rideOpen(k){const r=RD[k];if(!r){const f=FO.find(v=>v.id===k);return f&&foodOpen(f)}const o=U(),nw=inUsj()?nowJ().m:null,v=N(11).map(i=>uwait(k,570+i*60,{})),mn=Math.min(...v),posted=o.w[k];
 sheet(`<div class="sc">${phs(k).length?galHtml(phs(k),r.p,k):pic(r.p)}<div class="tb"><div class="tg"><span class="k" style="background:${ZN[r.z][1]}">${ZN[r.z][0]}</span>${r.sr?'<span class="k" style="background:#0f7a55">싱글라이더 가능</span>':'<span class="k l">싱글라이더 없음</span>'}${r.in?'<span class="k l">실내</span>':''}${r.wet?'<span class="k l">물 튐</span>':''}</div><h2 style="margin-top:7px">${r.n}</h2><small class="mut" lang="ja">${r.j}</small><p style="margin-top:9px">${r.d}</p>
 <dl class="ud"><div><dt>무서움</dt><dd>${skull(r.sc)}</dd></div><div><dt>키</dt><dd>${r.h?r.h+'cm 이상':'제한 없음'}</dd></div><div><dt>타는 시간</dt><dd>${r.du}분</dd></div><div><dt>싱글 대기</dt><dd>${r.sr?'약 '+r.sr+'분':'없음'}</dd></div></dl>
 <h3 class="uh">1월 2일 예상 대기 <small>분${r.e?', 모양은 추정':''}</small></h3>${bars(k,o,1)}<span class="uax">${N(11).map(i=>`<i>${9+i}</i>`).join('')}</span><p class="src">초록이 가장 짧은 시간대</p>
 <div class="uq"><label for="uq"><b>앱에 뜬 대기시간</b> <output id="uqo"></output></label><input type="range" id="uq" min="5" max="240" step="5" value="${posted?.m||uwait(k,nw||780,{})}"><p id="uqv"></p></div>
 <ul class="bl2">${r.t.map(x=>`<li>${x}</li>`).join('')}</ul>
 <details class="wb1"><summary>${icon('link')}영상은 웹에서</summary><div><a class="bt s" href="${ytb('유니버설 스튜디오 재팬 '+r.n)}" ${EXT}>탑승 영상 찾기</a></div></details></div></div>`);galOn($('#sheet .gal'));
 const q=$('#uq'),say=()=>{const m=+q.value,t=nw||780,a=uwait(k,t,{}),b=Math.min(...v),h=v.indexOf(b)+9;$('#uqo').textContent=m+'분';$('#uqv').innerHTML=m<=a*.75?`<b class="g">타기 좋음.</b> 이 시간 평소보다 짧음 (예상 ${a}분)`:m<=a*1.15?`<b>평소 수준.</b> ${r.sr?`싱글라이더로 약 ${Math.min(m,Math.round(r.sr*m/a/5)*5)}분이면 탐`:`${h}시대에는 ${b}분까지 줄어듦`}`:`<b class="r">나중에.</b> 평소보다 김. ${h}시대에 다시 보기 (예상 ${b}분)`};q.oninput=say;q.onchange=()=>{if(nw){put({usj:{w:{[k]:{m:+q.value,t:nw}}}});replan();uResult();MAP.show({t:'usj',d:uday()});toast('동선에 반영함')}};say()}
function foodOpen(f){sheet(`<div class="sc">${phs(f.id).length?galHtml(phs(f.id),f.p,f.id):pic(f.p)}<div class="tb"><div class="tg"><span class="k" style="background:${ZN[f.z][1]}">${ZN[f.z][0]}</span><span class="k" style="background:#e8662c">먹을 곳</span></div><h2 style="margin-top:7px">${f.n}</h2><p class="jn"><span lang="ja">${f.j}</span>${sayBtn(f.j)}</p><p style="margin-top:7px">${f.d}</p><p class="mut" style="font-size:14.5px;margin-top:6px">메뉴와 가격은 시즌마다 바뀌어 공식 앱에서 확인</p></div></div>`);galOn($('#sheet .gal'))}
const uOpen=k=>{if(RD[k])return rideOpen(k);const f=FO.find(v=>v.id===k);if(f)foodOpen(f)};
function usjView(){replan();const d=DAYS[5];pn.innerHTML=`<header class="hero sm2" data-sc="d6"><div class="art"></div><canvas></canvas><div class="tx"><p>6일차, 1.2 (토)</p><h1>유니버설 공략</h1><p>탑승 순서, 대기 시간, 이동 경로</p><a class="cd" href="#d6" style="text-decoration:none">${icon('list')}<span>1.2 전체 일정</span></a></div></header>
 <div class="in"><div class="box wx uu"><div><b>9:00–20:00</b><span>공식 운영</span></div><div><b>12:00</b><span>우리 입장</span></div><div><b>평균 71분</b><span>예상 대기</span></div><div><b>10,900엔</b><span>1일권</span></div></div>
 <div class="box" style="margin-top:12px"><h2>동선 설정</h2><div id="uc"></div></div>
 <h2 class="hd">탑승 순서 <button class="bt s p" id="pl">${icon('play')}동선 재생</button></h2><div class="box" id="ur"></div>
 <div class="box srb"><h2>싱글라이더</h2><p>일행과 떨어져 앉는 대신 짧은 줄로 타는 무료 제도. 각자 탑승 후 출구에서 합류.</p><ol class="stp"><li><b>입구에서 'Single Rider' 표지 찾기</b>안 보이면 직원에게 <span lang="ja">シングルライダー、お願いします</span> (싱구루 라이다, 오네가이시마스)</li><li><b>둘이 같은 줄에 서기</b>타는 차례와 자리만 갈라짐</li><li><b>출구에서 만나기</b>만날 곳을 타기 전에 정하기</li></ol>
 <div class="srt">${Object.keys(RD).filter(k=>RD[k].sr).sort((a,b)=>uwait(b,840,{})-uwait(a,840,{})).map(k=>{const w=uwait(k,840,{});return `<button data-ur="${k}"><b>${RD[k].n}</b><span class="t"><i style="width:${w/2.05}%"></i><i class="s" style="width:${RD[k].sr/2.05}%"></i></span><em>${w}분 → ${RD[k].sr}분</em></button>`}).join('')}</div><p class="src">14시 기준 예상. 자리가 다 차거나 붐비면 줄을 잠시 닫기도 함. 요시, 히포그리프, 백드롭, 미니언 슈팅은 대상 아님. 스페이스 판타지는 1.24까지 휴지. <a href="https://www.usj.co.jp/web/ja/jp/attractions/how-to-fun/single-rider" ${EXT}>공식 안내</a></p></div>
 <div class="box srb"><h2>닌텐도 월드 입장</h2><p>입장 제한 구역. 낮 입장 시 아래 순서로 시도.</p><ol class="stp"><li><b>앱에서 정리권 발급</b>공식 앱에서 무료로 발급, 18시대를 고르면 위 동선과 맞음</li><li><b>정리권 마감 시 추첨권</b>정리권이 떨어지면 앱에서 추첨으로 바뀜</li><li><b>저녁 자유 입장</b>저녁에는 정리권 없이 입장 가능한 날이 많음</li></ol><p class="src">퇴장 후 재입장 불가. 작년 1월 2일은 19:40까지 정리권이 나왔고, 재작년 1월 4일 토요일은 10:50에 끝남. 확실한 방법은 8시 이전 도착 또는 입장 포함 익스프레스 패스.</p></div>
 <h2 class="hd">어트랙션 12개</h2><div class="sx" style="display:flex;gap:6px" id="uff">${[['all','전체'],['sr','싱글라이더 가능'],['thr','무서운 것'],['mild','안 무서운 것'],['in','실내']].map(([k,t])=>`<button class="bt s" style="flex:none" data-uf="${k}">${t}</button>`).join('')}</div><div class="uag" id="ua"></div>
 <h2 class="hd">먹을 곳</h2><div class="ks sx">${FO.map(f=>`<button data-ur="${f.id}">${thumb(f.id,f.p)}<span><small>${ZN[f.z][0]}</small>${f.n}</span></button>`).join('')}</div>
 <div class="box wn" style="margin-top:20px"><h2>준비</h2><ul>${[['phone','공식 앱 설치하고 입장권 QR 등록','정리권과 실시간 대기시간이 모두 앱에 있음. 보조배터리 챙기기'],['camera','코스터 앞 무료 로커','플라잉 다이너소어, 할리우드 드림은 폰도 넣고 금속 탐지기 통과'],['temp','바깥에서 기다리는 줄이 많음','최고 8도, 바람. 장갑과 핫팩'],['close','밖에 나가면 재입장 불가','점심과 간식은 파크 안에서'],['star','시즌 행사','세일러문 4-D(12.2 시작), 프리렌(1.11까지), NO LIMIT! 퍼레이드. 공연 시각은 앱에서']].map(([i,t,s])=>`<li><span>${icon(i)}</span><div><b>${t}</b><p>${s}</p></div></li>`).join('')}</ul></div>
 <div class="gb2"><a class="bt p" href="https://store.usj.co.jp/" ${EXT}>입장권 사기</a><a class="bt" href="https://www.usj.co.jp/web/ko/kr" ${EXT}>공식 한국어 사이트</a><a class="bt" href="https://osaka-info.jp/ko/spot/universal-studios-japan/" ${EXT}>한국어 관광 안내</a><a class="bt" href="${ytb('유니버설 스튜디오 재팬 공략')}" ${EXT}>영상으로 보기</a></div>
 <p class="src">대기시간 <a href="https://expo2025.fun/blog/usj-model-course/" ${EXT}>expo2025.fun 실측 평균</a>, <a href="https://usjreal.asumirai.info/today/usj-2026-1-2.html" ${EXT}>작년 1월 2일 기록</a>, 혼잡·개장 예상 <a href="https://usjreal.asumirai.info/monthly/usj-forecast-2027-1.html" ${EXT}>USJ 리얼</a>, 패스 구성 <a href="https://castel.jp/p/2400" ${EXT}>castel</a>, 정리권 <a href="https://happyell.co.jp/supernintendoworld-seiriken" ${EXT}>happyell</a>. 공식 앱 우선.</p></div>`;
 uctl();uResult();uff();hero();fx($('.hero canvas'),wxOf(d))}
const uff=()=>{$$('[data-uf]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.uf===uf));ucards()};
function ureset(){replan();uctl();uResult();ucards();MAP.show({t:'usj',d:uday()})}
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
 if(b=q('[data-us]')){let [k,v]=b.dataset.us.split(':');v=v==='true'?true:v==='false'?false:k==='gt'?+v:v;put({usj:{[k]:v}});ureset()}
 else if(b=q('[data-uo]')){const k=b.dataset.uo;put({usj:{off:{[k]:!U().off[k]}}});ureset()}
 else if(b=q('[data-ud]')){put({usj:{done:{[b.dataset.ud]:nowJ().m}}});ureset()}
 else if(b=q('[data-uf]')){uf=b.dataset.uf;uff()}
 else if(b=q('[data-ur]')){const k=b.dataset.ur;if(innerWidth>=1024)MAP.focusAt(upos(k),17);uOpen(k)}
 else if(b=q('[data-ug]')){const i=+b.dataset.ug,r=UP2.st[i-1];if(innerWidth>=1024){MAP.mark('usj-'+i);MAP.focusAt(upos(r.k),17)}uOpen(r.k)}});
document.addEventListener('change',e=>{const k=e.target.dataset?.usel;if(k){put({usj:{[k]:+e.target.value}});ureset()}});
