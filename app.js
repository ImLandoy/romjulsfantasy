const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s).replace(/ø/gi,'o').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
/* visningsnavn | navn på Chess-Results | land | hurtig | lyn */
const RAW=`Magnus Carlsen|Carlsen, Magnus|NOR|2792|2867
Arjun Erigaisi|Erigaisi, Arjun|IND|2741|2788
Ian Nepomniachtchi|Nepomniachtchi, Ian|FIDE|2731|2734
R Praggnanandhaa|Praggnanandhaa, R|IND|2728|2692
Levon Aronian|Aronian, Levon|USA|2727|2752
Nihal Sarin|Nihal, Sarin|IND|2712|2721
Vladislav Artemiev|Artemiev, Vladislav|FIDE|2707|2693
Nodirbek Abdusattorov|Abdusattorov, Nodirbek|UZB|2701|2787
Fabiano Caruana|Caruana, Fabiano|USA|2701|2711
Maxime Vachier-Lagrave|Vachier-Lagrave, Maxime|FRA|2695|2739
Hans Niemann|Niemann, Hans Moke|USA|2694|2712
Jeffery Xiong|Xiong, Jeffery|USA|2694|2703
Parham Maghsoodloo|Maghsoodloo, Parham|IRI|2689|2638
Alexey Sarana|Sarana, Alexey|SRB|2681|2669
Yu Yangyi|Yu, Yangyi|CHN|2679|2722
Jan-Krzysztof Duda|Duda, Jan-Krzysztof|POL|2678|2718
Daniil Dubov|Dubov, Daniil|FIDE|2677|2779
Dmitry Andreikin|Andreikin, Dmitry|FIDE|2676|2686
Alexander Grischuk|Grischuk, Alexander|FIDE|2671|2697
Ruslan Ponomariov|Ponomariov, Ruslan|UKR|2666|2625
Anish Giri|Giri, Anish|NED|2664|2693
Andrey Esipenko|Esipenko, Andrey|FIDE|2658|2645
Haik Martirosyan|Martirosyan, Haik M.|ARM|2640|2652
Daniel Dardha|Dardha, Daniel|BEL|2631|2581
Baadur Jobava|Jobava, Baadur|GEO|2631|2610
Vincent Keymer|Keymer, Vincent|GER|2631|2660
Volodar Murzin|Murzin, Volodar|FIDE|2631|2670
Rauf Mamedov|Mamedov, Rauf|AZE|2630|2648
Denis Lazavik|Lazavik, Denis|BLR|2626|2644
Gabriel Sargissian|Sargissian, Gabriel|ARM|2622|2574
Shant Sargsyan|Sargsyan, Shant|ARM|2622|2578
David Antón|Anton Guijarro, David|ESP|2620|2560
Vasyl Ivantsjuk|Ivanchuk, Vasyl|UKR|2619|2621
Nodirbek Yakubboev|Yakubboev, Nodirbek|UZB|2615|2585
Aravindh Chithambaram|Aravindh, Chithambaram Vr.|IND|2612|2562
Nils Grandelius|Grandelius, Nils|SWE|2611|2592
José Martínez|Martinez Alcantara, Jose Eduardo|MEX|2611|2580
Bogdan-Daniel Deac|Deac, Bogdan-Daniel|ROU|2609|2650
Maxim Matlakov|Matlakov, Maxim|FIDE|2604|2614
Jorden van Foreest|Van Foreest, Jorden|NED|2603|2620
Alexandr Predke|Predke, Alexandr|SRB|2600|2587
Ma Qun|Ma, Qun|CHN|2597|2582
Raunak Sadhwani|Sadhwani, Raunak|IND|2597|2678
Kirill Alekseenko|Alekseenko, Kirill|AUT|2595|2620
Pranav V|Pranav, V|IND|2594|2586
Marc'Andria Maurizzi|Maurizzi, Marcandria|FRA|2591|2590
Aleksandr Shimanov|Shimanov, Aleksandr|FIDE|2589|2558
Arseniy Nesterov|Nesterov, Arseniy|FIDE|2588|2546
Salem Saleh|Salem, A.R. Saleh|UAE|2585|2608
Matthias Blübaum|Bluebaum, Matthias|GER|2583|2608
Lu Shanglei|Lu, Shanglei|CHN|2583|2693
Bu Xiangzhi|Bu, Xiangzhi|CHN|2581|2714
Aydin Suleymanli|Suleymanli, Aydin|AZE|2581|2566
Benjamin Bok|Bok, Benjamin|NED|2580|2612
Eduardo Iturrizaga|Iturrizaga Bonelli, Eduardo|ESP|2577|2620
Amin Tabatabaei|Tabatabaei, M. Amin|IRI|2575|2611
Maxime Lagarde|Lagarde, Maxime|FRA|2572|2605
Rasmus Svane|Svane, Rasmus|GER|2565|2620
Giga Quparadze|Quparadze, Giga|GEO|2561|2575
Aram Hakobyan|Hakobyan, Aram|ARM|2558|2595
David Paravyan|Paravyan, David|FIDE|2553|2614
Pranesh M|Pranesh, M|IND|2552|2589
Dmitrij Kollars|Kollars, Dmitrij|GER|2546|2584
Ediz Gürel|Gurel, Ediz|TUR|2539|2599
Yağız Kaan Erdoğmuş|Erdogmus, Yagiz Kaan|TUR|2536|2579
Elham Amar|Amar, Elham|NOR|2521|2584
Johan-Sebastian Christiansen|Christiansen, Johan-Sebastian|NOR|2492|2546
Kristian Stuvik Holm|Holm, Kristian Stuvik|NOR|2440|2552
Semen Mitusov|Mitusov, Semen|NOR|2430|2403
Håvard Haug|Haug, Havard|NOR|2423|2590
Aksel Bu Kvaløy|Kvaloy, Aksel Bu|NOR|2346|2434`;
const P=RAW.split('\n').map(l=>{const [n,k,f,r,b]=l.split('|'),a=(+r + +b)/2;return{id:norm(k).replace(/ /g,'-'),n,k:norm(k),f,r:+r,b:+b,pr:Math.round((4+14.5*Math.pow(Math.max(0,(a-2480)/350),1.6))*2)/2}});
/* kode: navn som vises | andre søkeord */
const LAND={NOR:'Noreg|Norge Norway norsk',IND:'India|indisk',FIDE:'FIDE-flagg|Russland Russia russisk',USA:'USA|Amerika America United States amerikansk',UZB:'Usbekistan|Uzbekistan',FRA:'Frankrike|France fransk',IRI:'Iran|iransk',SRB:'Serbia|serbisk',CHN:'Kina|China kinesisk',POL:'Polen|Poland polsk',UKR:'Ukraina|Ukraine ukrainsk',NED:'Nederland|Netherlands Holland nederlandsk',ARM:'Armenia|armensk',BEL:'Belgia|Belgium belgisk',GEO:'Georgia|georgisk',GER:'Tyskland|Germany tysk',AZE:'Aserbajdsjan|Azerbaijan',BLR:'Belarus|Hviterussland Kviterussland',ESP:'Spania|Spain spansk',SWE:'Sverige|Sweden svensk',MEX:'Mexico|meksikansk',ROU:'Romania|rumensk',AUT:'Austerrike|Østerrike Austria',UAE:'Emirata|Emiratene Dei sameinte De forente arabiske emirater United Arab Emirates',TUR:'Tyrkia|Turkey Turkiye tyrkisk'};
const land=f=>(LAND[f]||f).split('|')[0],SOK=new Map(P.map(p=>[p.id,' '+norm([p.k,p.n,p.f,LAND[p.f]||''].join(' '))+' '])),treff=(p,q)=>q.split(' ').every(w=>SOK.get(p.id).includes(' '+w));
const M=new Map(P.map(p=>[p.id,p])),BUD=70,N=7,MAXF=3,FREE=2,COST=8;
const DAYS=[null,
{d:'26. des.',t:'2026-12-26T12:00:00+01:00',k:'r',l:'Hurtig, runde 1–5',s:'Rundar kl. 12.00, 13.20, 14.40, 16.00 og 17.20.',lo:1,mx:5},
{d:'27. des.',t:'2026-12-27T12:00:00+01:00',k:'r',l:'Hurtig, runde 6–9',s:'Rundar kl. 12.00, 13.20, 14.40 og 16.00.',lo:6,mx:9},
{d:'28. des.',t:'2026-12-28T12:00:00+01:00',k:'r',l:'Hurtig, runde 10–13',s:'Rundar kl. 12.00, 13.20, 14.40 og 16.00. Eventuelt omspel kl. 17.30.',lo:10,mx:13},
{d:'29. des.',t:'2026-12-29T12:00:00+01:00',k:'b',l:'Lyn, runde 1–13',s:'Ny runde kvar halvtime frå kl. 12.00 til 18.00.',lo:1,mx:13},
{d:'30. des.',t:'2026-12-30T12:00:00+01:00',k:'b',l:'Lyn, runde 14–19 og sluttspel',s:'Rundar frå kl. 12.00 til 14.30. Semifinalar kl. 15.30, finale kl. 17.15.',lo:14,mx:19}];
const D5=[1,2,3,4,5],dl=k=>Date.parse(DAYS[k].t),started=k=>Date.now()>=dl(k),openDay=()=>D5.find(k=>!started(k))||0;
const f1=x=>x.toFixed(1).replace('.',','),pn=x=>String(Math.round(x*10)/10).replace('.',',');

/* Strikkede brikker */
const G={
p:['...........','...........','....###....','...#####...','...#####...','....###....','...#####...','....###....','....###....','...#####...','..#######..','..#######..'],
n:['...........','....#.#....','...#####...','..##.####..','.########..','.###.#####.','.....#####.','....#####..','...#####...','...######..','..########.','..########.'],
b:['.....#.....','....###....','...##.##...','...#.###...','...#####...','....###....','...#####...','....###....','....###....','...#####...','..#######..','.#########.'],
r:['...........','.##.###.##.','.##.###.##.','.#########.','..#######..','...#####...','...#####...','...#####...','...#####...','..#######..','.#########.','.#########.'],
q:['.....#.....','.#..###..#.','.#.#.#.#.#.','.#########.','.#########.','..#######..','...#####...','....###....','....###....','...#####...','..#######..','.#########.'],
k:['.....#.....','....###....','.....#.....','.###.#.###.','###########','###.###.###','.#########.','..#######..','...#####...','...#####...','..#######..','.#########.']};
const st=(x,y)=>`M${x} ${y}l5 4v6l-5-4zM${x+10} ${y}l-5 4v6l5-4z`;
const stitch=(g,ox=0,oy=0)=>g.map((r,y)=>[...r].map((c,x)=>c==='#'?st((x+ox)*10,(y+oy)*10):'').join('')).join('');
const SV={};for(const k in G)SV[k]=`<svg viewBox="0 0 110 126" aria-hidden="true"><path fill="currentColor" d="${stitch(G[k])}"/></svg>`;
{const hat=[['r',5,-2],['r',6,-2],['r',4,-1],['r',5,-1],['r',6,-1],...[4,5,6,7].map(x=>['r',x,0]),...[3,4,5,6,7].map(x=>['r',x,1]),['w',7,-3],['w',8,-3],['w',7,-2],...[2,3,4,5,6,7,8].map(x=>['w',x,2])],pp=c=>hat.filter(a=>a[0]===c).map(a=>st(a[1]*10,a[2]*10)).join('');
SV.c=`<svg viewBox="0 -32 110 158" aria-hidden="true"><path fill="currentColor" d="${stitch(['','','',...G.k.slice(3)])}"/><path fill="#6b0616" d="${pp('r')}"/><path fill="#fff" d="${pp('w')}"/></svg>`;
document.querySelector('.garl').style.backgroundImage=`url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 30"><path d="M0 3Q30 17 60 3T120 3" fill="none"/><path d="M0 3Q30 16 60 3Q90 16 120 3" fill="none" stroke="#1f5a44" stroke-width="2.5"/>'+[[15,9,'#ffd23f'],[45,9,'#fff'],[75,9,'#58b07a'],[105,9,'#ff8a7a']].map(([x,y,c])=>`<path d="M${x-2.5} ${y-1}h5v4h-5z" fill="#1f5a44"/><path d="M${x} ${y+3}c6 3 5 10 0 14c-5-4-6-11 0-14z" fill="${c}" stroke="#7f0a1c" stroke-opacity=".35"/>`).join('')+'</svg>')}")`;}
const kind=p=>p.pr>=12?'q':p.pr>=9.5?'r':p.pr>=7.5?'b':p.pr>=5.5?'n':'p';

/* Tilstand */
const C=window.RF||{},sug=['carlsen-magnus','dubov-daniil','giri-anish','murzin-volodar','lu-shanglei','haug-havard','amar-elham'];
const LS={get(k,d){try{return JSON.parse(localStorage.getItem('rf-'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('rf-'+k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem('rf-'+k)}catch(e){}}};
let teams={},results={},cfg={out:[],src:''},F=null,user=null,uid=null,isAdm=false,ready=false,own=null,loadErr='';
let draft={p:sug.slice(),c:sug[1],x:false},dirty=false,isSug=true,hist=[],adm={day:0,cum:{},rank:{},fin:false,dirty:false};
const NOC='carlsen-magnus',defC=p=>p.filter(i=>i!==NOC).sort((a,b)=>M.get(b).pr-M.get(a).pr)[0]||null;
const clean=l=>{if(!l||!Array.isArray(l.p))return null;const p=[...new Set(l.p)].filter(i=>M.has(i)).slice(0,N);return{p,c:l.c!==NOC&&p.includes(l.c)?l.c:defC(p),x:!!l.x}};
const lay=l=>{if(l.p.length===N&&l.p[3]===l.c)return{...l,s:l.p.slice()};const o=l.p.filter(i=>i!==l.c).sort((a,b)=>M.get(b).pr-M.get(a).pr);return{...l,s:[o[0],o[1],o[2],l.c,o[3],o[4],o[5]].map(i=>i||null)}};
const dcl=l=>{const d=clean(l);if(!d)return null;if(!Array.isArray(l.s)||l.s.length!==N)return lay(d);const u=new Set(),s=l.s.map((i,n)=>M.has(i)&&!u.has(i)&&!(n===3&&i===NOC)?(u.add(i),i):null);return{p:s.filter(Boolean),c:s[3],x:d.x,s}};
const cost=p=>p.reduce((s,i)=>s+M.get(i).pr,0);
const problems=l=>{const o=[],n=l.p.length;if(n<N)o.push(`Vel ${N-n} ${N-n===1?'spelar':'spelarar'} til.`);if(cost(l.p)>BUD)o.push(`Laget er ${f1(cost(l.p)-BUD)} mill. for dyrt.`);const c={};l.p.forEach(i=>c[M.get(i).f]=(c[M.get(i).f]||0)+1);for(const f in c)if(c[f]>MAXF)o.push(`Du har ${c[f]} spelarar frå ${land(f)}, maks er ${MAXF}.`);return o};
const raw=(t,k)=>{for(let j=k;j>0;j--){const l=clean(t?.d?.[j]);if(l)return{...l,x:j===k&&l.x}}return null};
const free=(k,prev)=>k===1||k===4||!prev;
const swaps=(a,b)=>a.p.filter(i=>!b.p.includes(i)).length;
const bonus=r=>r===1?30:r===2?22:r===3?16:r>=4&&r<=10?8:r>=11&&r<=25?4:0;
const lineup=(id,k)=>raw(teams[id],k);

/* Poeng: Lichess gir resultat per runde, arrangøren kan overstyre summen etter en dag */
let live=LS.get('live2',{}),scores={r:{},b:{}},liveInfo={at:0,err:'',on:[]};
draft=lay(draft);
function buildScores(){scores={r:{},b:{}};for(const id in live){const r=live[id];if(!r.k||r.ko)continue;for(const [a,b,v] of r.g){(scores[r.k][a]??={})[r.n]=v;(scores[r.k][b]??={})[r.n]=1-v}}auto={r:rankAll('r'),b:rankAll('b')}}
/* Sluttplassering etter FIDE-reglene: poeng, Buchholz Cut 1, Buchholz. Omspill og sluttspill avgjør toppen. */
let auto={r:null,b:null};
function rankAll(k){const mx=k==='r'?13:19,rs=Object.values(live).filter(r=>r.k===k),sw=rs.filter(r=>!r.ko),ko=rs.filter(r=>r.ko),all=scores[k],ids=Object.keys(all);if(!ids.length)return null;
const pt={},opp={};for(const i of ids)pt[i]=Object.values(all[i]).reduce((a,b)=>a+b,0);for(const r of sw)for(const [a,b] of r.g){(opp[a]??=[]).push(b);(opp[b]??=[]).push(a)}
const bh={},b1={};for(const i of ids){const o=(opp[i]||[]).map(x=>pt[x]||0);while(o.length<mx)o.push(pt[i]);const t=o.reduce((a,b)=>a+b,0);bh[i]=t;b1[i]=t-Math.min(...o)}
let ord=ids.sort((x,y)=>pt[y]-pt[x]||b1[y]-b1[x]||bh[y]-bh[x]);
const full=ids.length>=150,ts=[...new Set(sw.map(r=>r.t))],done=ts.length>0&&ts.every(t=>sw.some(r=>r.t===t&&r.n===mx&&r.f&&!r.o));
let why='',champ=null;const top=k==='b'?4:ord.filter(i=>pt[i]===pt[ord[0]]).length;
if(!full)why='Lichess viser ikkje alle borda.';else if(!done)why='Turneringa er ikkje ferdig.';
else if(top>1){const pr=new Map();ko.sort((a,b)=>a.s-b.s).forEach(r=>r.g.forEach(([a,b,v])=>{const q=[a,b].sort().join('|');if(!pr.has(q))pr.set(q,{});const m=pr.get(q);m[a]=(m[a]||0)+v;m[b]=(m[b]||0)+1-v;m._n=(m._n||0)+1;m._l=[b,v]}));
const w={},l={},P4=new Set();let ok=pr.size>0&&ko.every(r=>r.f&&!r.o);for(const [q,m] of pr){const [a,b]=q.split('|');P4.add(a);P4.add(b);let x=m[a]>m[b]?a:m[b]>m[a]?b:null;if(!x&&m._l[1]===.5&&m._n%2)x=m._l[0];if(!x){ok=false;continue}const y=x===a?b:a;w[x]=(w[x]||0)+1;l[y]=(l[y]||0)+1}
const un=[...P4].filter(i=>!l[i]);if(ok&&un.length===1&&P4.size>=Math.min(top,2)&&(k!=='b'||P4.size===4&&w[un[0]]>=2)){const pos=new Map(ord.map((x,i)=>[x,i]));const h=[...P4].sort((x,y)=>(l[x]||0)-(l[y]||0)||(w[y]||0)-(w[x]||0)||pos.get(x)-pos.get(y));champ=h[0];
if(k==='b'){const f=[...pr].map(([q])=>q.split('|')).find(q=>q.includes(champ)&&w[q.find(i=>i!==champ)]),se=f&&f.find(i=>i!==champ);if(se){h.splice(h.indexOf(se),1);h.splice(1,0,se)}}
ord=h.concat(ord.filter(i=>!P4.has(i)))}else why=k==='b'?'Ventar på sluttspelet.':'Ventar på omspelet om førsteplassen.'}
const rk={};ord.forEach((x,i)=>rk[x]=i+1);return{rk,ok:!why,why,n:ids.length}}
function cumAt(id,k){const d=DAYS[k],o=results[k]?.cum?.[id];if(typeof o==='number')return o;let s=k>1&&DAYS[k-1].k===d.k?cumAt(id,k-1):0;const g=scores[d.k][id];if(g)for(let n=d.lo;n<=d.mx;n++)s+=g[n]||0;return s}
const hasData=k=>!!results[k]||Object.values(live).some(r=>r.k===DAYS[k].k&&r.n>=DAYS[k].lo&&r.n<=DAYS[k].mx&&r.g.length);
function pp(id,k){const d=DAYS[k],prev=k>1&&DAYS[k-1].k===d.k?cumAt(id,k-1):0;let v=Math.max(0,cumAt(id,k)-prev)*(d.k==='r'?6:4);if(k===3||k===5)v+=bonus(placeOf(id,k));return v}
function placeOf(id,k){const r=results[k],a=auto[DAYS[k].k];return r?.fin?+(r.rank?.[id]??a?.rk[id]??0):a?.ok?a.rk[id]||0:0}
const tot=id=>D5.reduce((s,k)=>s+pp(id,k),0);
function brk(id){let used=false,sum=0;const days=[];for(const k of D5){if(!started(k))break;const l=lineup(id,k);if(!l||problems(l).length){days.push({k,none:true,pts:0});continue}
const x=l.x&&!used;if(x)used=true;const prev=k>1?lineup(id,k-1):null,ex=free(k,prev)?0:Math.max(0,swaps(l,prev)-FREE)*COST;
const ps=l.p.map(i=>({i,c:i===l.c,v:pp(i,k)*(i===l.c?(x?3:2):1)})),pts=ps.reduce((s,a)=>s+a.v,0)-ex;sum+=pts;days.push({k,ps,ex,x,pts})}return{days,sum}}
const brkH=b=>[...b.days].reverse().map(d=>`<h3><span>${DAYS[d.k].d} ${esc(DAYS[d.k].l)}</span><span class="num">${pn(d.pts)} p</span></h3>`+(d.none?'<p class="soft">Ikkje noko gyldig lag denne dagen.</p>':`<ul class="num">${d.ps.sort((a,b)=>b.v-a.v).map(a=>`<li><span>${esc(M.get(a.i).n)}${a.c?` <b>(${d.x?'trippelkaptein':'kaptein'})</b>`:''}</span><b>${pn(a.v)}</b></li>`).join('')}</ul>${d.ex?`<p class="small">Ekstra byte: −${d.ex} poeng</p>`:''}`)).join('');

/* Lichess */
const TOK=new Map(P.map(p=>[p.k.split(' ').sort().join(' '),p.id])),SUR=new Map(RAW.split('\n').map((l,i)=>[P[i].id,norm(l.split('|')[1].split(',')[0]).split(' ')]));
function who(q){const t=norm(q.name||'').split(' ').filter(Boolean),e=TOK.get([...t].sort().join(' '));if(e)return e;
const c=P.filter(p=>{const s=SUR.get(p.id),rest=p.k.split(' ').filter(x=>!s.includes(x)),tr=t.filter(x=>!s.includes(x));return s.every(x=>t.includes(x))&&(p.f==='FIDE'||!q.fed||q.fed===p.f)&&rest.some(x=>tr.some(y=>x[0]===y[0]&&(x.length<2||y.length<2||x.startsWith(y)||y.startsWith(x))))});return c.length===1?c[0].id:null}
const PT={'1-0':[1,0],'0-1':[0,1],'½-½':[.5,.5],'1/2-1/2':[.5,.5]};
let wait=0;const VENT='Lichess ber oss vente litt.';async function lj(path){if(Date.now()<wait)throw Error(VENT);const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),2e4);let r;
try{r=await fetch('https://lichess.org/api/broadcast/'+path,{headers:{Accept:'application/json'},signal:ac.signal});if(r.status===429){wait=Date.now()+65e3;throw Error(VENT)}if(!r.ok)throw Error('Lichess svara med feil '+r.status+'.');return await r.json()}
catch(e){throw r&&e.name==='Error'?e:Error('Får ikkje kontakt med Lichess.')}finally{clearTimeout(tm)}}
const srcIds=()=>[...new Set(String(cfg.src||C.lichess||'').split(/[\s,]+/).map(s=>s.split(/[?#]/)[0].replace(/\/$/,'').split('/').pop()).filter(s=>/^\w{8}$/.test(s)))];
/* Kjenner att sendinga på namn, adresse (slug) og spelform. Alt som ikkje er kvinneklassen, tel som open klasse. */
const kindOf=(n,tc='')=>{const s=String(n).replace(/rapid\W*(?:and|og)?\W*blitz/ig,' ');if(/women|kvinn|girl/i.test(s))return'';return/blitz|\blyn/i.test(s)?'b':/rapid|hurtig/i.test(s)?'r':/blitz/i.test(tc)||/^\s*3\D+2\b/.test(tc)?'b':/rapid/i.test(tc)||/^\s*15\D+10\b/.test(tc)?'r':''};
const isKo=s=>/stage[\s-]*2|knock|play-?off|tie-?break|final|sudden|omspill|sluttspill/i.test(s);
let navnNy=false;const NV=LS.get('navn',{}),hugsNavn=(i,q)=>{if(i[0]==='x'&&q.name&&!NV[i]){NV[i]=[q.name,q.fed||''];navnNy=true}return i};
const parseGames=j=>(j.games||[]).filter(g=>g.players?.length===2).map(g=>({p:g.players.map(who),q:g.players.map(q=>who(q)||hugsNavn('x'+(q.fideId||norm(q.name||'')),q)),s:g.status}));
const roundNo=r=>+((String(r.slug||'').match(/(?:round|rd)-?(\d+)/i)||String(r.name).match(/(?:round|runde|rd|ronde|partie)\D*(\d+)/i)||[])[1]||0);
const pause=ms=>new Promise(r=>setTimeout(r,ms));
let tours=null,tourAt=0,tourSrc='',usikker=false;
const les=(t,x='')=>{const s=[t?.name,t?.slug,x].filter(Boolean).join(' '),i=t?.info||{};return{id:t.id,name:[x,t?.name].filter(Boolean).sort((a,b)=>b.length-a.length)[0]||t.id,k:kindOf(s,[i.fideTC,i.tc].filter(Boolean).join(' ')),ko:isKo(s)}};
const kjend=LS.get('sending3',{});
async function groupOf(id){const j=await lj('-/-/'+id),t=j.tour,o=new Map();if(!t?.id)return{j,tours:[]};const full=await lj(t.id),g=[full.group,j.group].find(g=>Array.isArray(g?.tours))?.tours||[],eg={...t,...(full.tour||{})};
o.set(t.id,les(eg,g.find(e=>e.id===t.id)?.name));
for(const e of g){if(!e?.id||o.has(e.id))continue;if(kjend[e.id]){o.set(e.id,kjend[e.id]);continue}if(/women|kvinn/i.test(e.name)){o.set(e.id,{id:e.id,name:e.name,k:'',ko:false});continue}
let v=les(e);try{await pause(120);v=les({...e,...((await lj(e.id)).tour||{}),id:e.id},e.name);if(v.k)kjend[e.id]=v}catch(x){usikker=true}o.set(e.id,v)}
LS.set('sending3',kjend);return{j,tours:[...o.values()]}}
const useTours=l=>l.filter(t=>t.k);
async function findTours(){const ids=srcIds();if(tours&&tourSrc===ids.join()&&Date.now()-tourAt<6e5)return tours;usikker=false;const o=new Map();for(const id of ids)for(const t of useTours((await groupOf(id)).tours))o.set(t.id,t);tours=[...o.values()];tourAt=usikker?0:Date.now();tourSrc=ids.join();return tours}
/* Kva skjer med spelaren no: 'gar' (parti i gang), 'vant', 'remis' eller 'tap' i siste runde */
function stode(id){const k=[...D5].reverse().find(started);if(!k)return'';const d=DAYS[k],rs=Object.values(live).filter(r=>r.k===d.k&&(r.ko||r.n>=d.lo&&r.n<=d.mx));
if(rs.some(r=>r.lp?.includes(id)&&Date.now()-r.u<3e5))return'gar';const s=rs.filter(r=>!r.ko&&(r.g.length||r.lp?.length)),n=Math.max(0,...s.map(r=>r.n)),t=Math.max(0,...s.filter(r=>r.n===n).map(r=>r.s));
if(!n||Date.now()-t>(d.k==='b'?27e5:54e5))return'';const v=scores[d.k][id]?.[n];return v===1?'vant':v===.5?'remis':v===0?'tap':''}
const STO={gar:['LIVE','spelar no'],vant:['Seier','vann siste runde'],remis:['Remis','remis i siste runde'],tap:['Tap','tapte siste runde']};
const stM=id=>{const s=stode(id);return s?`<span class="sr ${s}" role="img" aria-label="${STO[s][1]}">${STO[s][0]}</span>`:''};
/* Stillinga i open klasse, til høgre på framsida */
const FL=(()=>{const s={};const add=(t,o)=>{for(const k in o)s[k]=[t,...o[k].split(' ')]};
add('h',{NED:'ae1c28 fff 21468b',GER:'111 d00 fc0',ARM:'d90012 0033a0 f2a800',POL:'fff dc143c',UKR:'0057b7 ffd700',AUT:'ed2939 fff ed2939',HUN:'cd2a3e fff 436f4d',BUL:'fff 00966e d62612',IND:'f93 fff 128807 .1a3f94',IRI:'239f40 fff da0000 .da0000',AZE:'00b5e2 ef3340 509e2f .fff',UZB:'0099b5 fff 1eb53a',ESP:'c60b1e ffc400 ffc400 c60b1e',SRB:'c6363c 0c4076 fff .edb92e',CRO:'f00 fff 171796 .f00',SLO:'fff 005da4 ed1c24',SVK:'fff 0b4ea2 ee1c25',ARG:'74acdf fff 74acdf .f6b40e',COL:'fcd116 fcd116 003893 ce1126',EGY:'ce1126 fff 111 .c09300',LTU:'fdb913 006a44 c1272d',LAT:'9e3039 9e3039 fff 9e3039 9e3039',EST:'0072ce 111 fff',BLR:'cf101f cf101f 007c30',INA:'ce1126 fff',SGP:'ef3340 fff',SIN:'ef3340 fff',CZE:'fff d7141a',UAE:'00732f fff 111',ISR:'fff 0038b8 fff fff 0038b8 fff .0038b8',USA:'b22234 fff b22234 fff b22234 fff b22234',GRE:'0d5eaf fff 0d5eaf fff 0d5eaf',PAR:'d52b1e fff 0038a8',LUX:'ed2939 fff 00a1de',MAS:'c00 fff c00 fff c00',TJK:'c00 fff 060',UGA:'111 fcdc04 d90000'});
add('v',{FRA:'0055a4 fff ef4135',ITA:'009246 fff ce2b37',BEL:'111 fdda24 ef3340',ROU:'002b7f fcd116 ce1126',MDA:'0046ae ffd200 cc092f .8a4b1f',MEX:'006847 fff ce1126 .8a5a2b',PER:'d91023 fff d91023',CAN:'f00 fff fff f00 .f00',IRL:'169b62 fff ff883e',MGL:'c4272f 015197 c4272f',ALG:'006233 fff .d21034',POR:'060 f00 f00 .ff0'});
add('x',{NOR:'ba0c2f fff 00205b',SWE:'006aa7 fecc00 fecc00',DEN:'c8102e fff fff',FIN:'fff 003580 003580',ISL:'02529c fff dc1e35',FAI:'fff 0065bd ed2939'});
add('p',{SUI:'d52b1e fff',ENG:'fff ce1124',GEO:'fff f00',SCO:'005eb8 fff'});
add('o',{TUR:'e30a17 fff',KAZ:'00afca fec50c',KGZ:'e8112d ffef00',VIE:'da251d ff0',CHN:'de2910 ffde00',JPN:'fff bc002d',BRA:'009c3b ffdf00',MKD:'d20000 ffe600',MNE:'c40308 d3ae3b',TKM:'00843d d22630',TUN:'e70013 fff',MAR:'c1272d 006233',BAN:'006a4e f42a41',KOR:'fff cd2e3a',CUB:'002a8f cf142b',CYP:'fff d57800',ALB:'e41e20 111',AUS:'00008b fff',NZL:'00247d cc142b',PHI:'0038a8 ce1126',KOS:'244aa5 d0a650',BIH:'002395 fecb00'});return s})();
function flagg(f){if(f==='FID'||f==='FIDE'||!f)return`<svg class="fg" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="11" fill="#3f4c78"/><use href="#wp" transform="translate(11 18.5) scale(.15)"/></svg>`;const s=FL[f],B='<svg class="fg" viewBox="0 0 22 22" aria-hidden="true">';if(!s)return`${B}<rect width="22" height="22" fill="#5b6478"/><text x="11" y="14" font-size="8" font-weight="700" fill="#fff" text-anchor="middle">${esc(f.slice(0,3))}</text></svg>`;
const c=s.slice(1).filter(x=>x[0]!=='.'),p=s.slice(1).find(x=>x[0]==='.'),r=(x,y,w,q,k)=>`<rect x="${x}" y="${y}" width="${w}" height="${q}" fill="#${k}"/>`,S=22/c.length;let o='';
if(s[0]==='h')o=c.map((k,i)=>r(0,i*S,22,S+.3,k)).join('');if(s[0]==='v')o=c.map((k,i)=>r(i*S,0,S+.3,22,k)).join('');if(s[0]==='x')o=r(0,0,22,22,c[0])+r(5,0,6,22,c[1])+r(0,8,22,6,c[1])+r(6.6,0,2.8,22,c[2])+r(0,9.6,22,2.8,c[2]);if(s[0]==='p')o=r(0,0,22,22,c[0])+(f==='SUI'?r(9,5,4,12,c[1])+r(5,9,12,4,c[1]):r(9,0,4,22,c[1])+r(0,9,22,4,c[1]));if(s[0]==='o')o=r(0,0,22,22,c[0])+`<circle cx="11" cy="11" r="5" fill="#${c[1]}"/>`;
if(f==='CHN'||f==='VIE')o=r(0,0,22,22,c[0])+`<path d="M11 4.6l1.9 4.2 4.6.5-3.4 3.1.9 4.5-4-2.3-4 2.3.9-4.5-3.4-3.1 4.6-.5z" fill="#${c[1]}"/>`;if(f==='USA')o+=r(0,0,11,12.6,'3c3b6e');if(f==='UAE')o+=r(0,0,6,22,'f00');if(f==='CZE')o+='<path d="M0 0L11 11L0 22z" fill="#11457e"/>';if(f==='TUR')o+='<circle cx="12.8" cy="11" r="4" fill="#e30a17"/>';if(p)o+=`<circle cx="11" cy="11" r="${c.length>5?3:3.2}" fill="#${p.slice(1)}"/>`;return B+o+'</svg>'}
const folk=i=>{const p=M.get(i);if(p)return[p.n,p.f];const v=NV[i];if(!v)return['Ukjend spelar',''];const [e,f]=v[0].split(',').map(x=>x.trim());return[f?f+' '+e:e,v[1]]};
let navnTry=0,stN=10;async function hentNavn(){for(const k of ['b','r']){const a=auto[k];if(!a)continue;for(let t=0;t<4&&navnTry<16;t++){const m=Object.keys(a.rk).find(i=>a.rk[i]<=stN&&!M.has(i)&&!NV[i]);if(!m)break;const r=Object.entries(live).filter(([,r])=>r.k===k&&!r.ko&&r.g.some(g=>g[0]===m||g[1]===m)).sort((x,y)=>y[1].n-x[1].n)[0];if(!r)break;navnTry++;try{await pause(150);parseGames(await lj('-/-/'+r[0]));if(!NV[m])break}catch(e){return}}}}
function stilling(dg,mitt){const k=DAYS[dg].k,a=auto[k];if(!a)return'';const pt=i=>Object.values(scores[k][i]).reduce((x,y)=>x+y,0),alle=Object.keys(a.rk).sort((x,y)=>a.rk[x]-a.rk[y]),me=new Set(mitt),topp=alle.slice(0,stN),att=Math.min(10,alle.length-topp.length);
const rs=Object.values(live).filter(r=>r.k===k&&!r.ko&&(r.g.length||r.lp?.length)),n=Math.max(...rs.map(r=>r.n)),gar=rs.some(r=>r.n===n&&!r.f&&r.o&&Date.now()-r.u<3e5);
const rad=i=>{const [nm,f]=folk(i),m=M.has(i),L=stode(i)==='gar'&&k===DAYS[siste()].k,inn=`<span>${a.rk[i]}</span>${flagg(f)}<span>${esc(nm)}${L?'<i class="sml" role="img" aria-label="spelar no"></i>':''}</span><span>${halv(pt(i))}</span>`;return`<li class="${me.has(i)?'min':''}">${m?`<button class="rd num" data-s="${i}" aria-haspopup="dialog">${inn}</button>`:`<div class="rd num">${inn}</div>`}</li>`};
return`<section class="stl" aria-label="Stillinga"><header><h3>Stillinga i ${k==='r'?'hurtigsjakken':'lynsjakken'}</h3><span>${a.ok?'Sluttresultat':gar?`Runde ${n} går no`:`Etter runde ${n}`}</span></header><ol>${topp.map(i=>rad(i)).join('')}</ol>${att>0||stN>10?`<div class="stk">${att>0?`<button data-m="10">Vis ${att} til</button>`:''}${stN>10?'<button data-m="0">Vis berre topp 10</button>':''}</div>`:''}<footer><i></i>Spelarane på laget ditt</footer></section>`}
const lik=g=>g.map(x=>x.join()).sort().join(';');
let busy=false,att=0,manglar=0,teikna=0;
const nyePoeng=now=>{buildScores();if(!now&&Date.now()-teikna<1500)return;teikna=Date.now();rLag();rTab();if(isAdm)rAuto()};
async function poll(force){if(busy||(!force&&document.hidden))return;const k=[...D5].reverse().find(started);if(!k||Date.now()>dl(5)+4*864e5)return;busy=true;clearTimeout(att);
const ferdig=LS.get('ferdig',[]).filter(id=>Object.values(live).some(r=>r.t===id)),on=[],ko=[];let err='';
try{await felles();const tl=await findTours();if(usikker)err='Får ikkje henta alt frå Lichess.';
tl.sort((a,b)=>(b.k===DAYS[k].k)-(a.k===DAYS[k].k)||a.ko-b.ko);for(const t of tl){t.alle=false;if(t.k==='b'&&DAYS[k].k==='r'||ferdig.includes(t.id))continue;let j;try{j=await lj(t.id)}catch(e){err=e.message;if(err===VENT)break;continue}
const rs=j.rounds||[],sist=Math.max(0,...rs.filter(r=>r.finished||r.ongoing||r.startsAt&&r.startsAt<Date.now()).map(roundNo));t.alle=t.k!==DAYS[k].k&&rs.every(r=>r.finished);t.feil=0;
for(const r of rs){const x=t.ko||isKo(r.name+' '+(r.slug||'')),n=x?0:roundNo(r);if((!x&&(!n||n>(t.k==='r'?13:19)))||(live[r.id]?.f&&t.k!==DAYS[k].k))continue;if(!r.finished&&!r.ongoing&&!(r.startsAt&&r.startsAt<Date.now()))continue;const l=live[r.id],al=l?Date.now()-(l.u||0):1/0;if(l&&!(l.f?al>[0,24e4,12e5][l.c||0]:(!r.finished&&(x||n>=sist-1))||al>18e4))continue;ko.push({t,r,x,n,p:!l?0:l.f?2:1})}}
ko.sort((a,b)=>a.p-b.p||b.n-a.n);{let q=0;for(let i=0;i<ko.length;i++)if(ko[i].p===2&&++q>6)ko.splice(i--,1)}
manglar=ko.filter(q=>q.r.finished&&!live[q.r.id]).length;if(manglar)rTab();
for(const {t,r,x,n,p} of ko){if(live[r.id]?.f&&p!==2)continue;const ny=!live[r.id],gml=live[r.id];
try{await pause(150);const gs=parseGames(await lj('-/-/'+r.id)),g=[],lp=[];let open=0;for(const y of gs){const s=PT[y.s];if(!s){open++;lp.push(...y.q.filter(i=>M.has(i)));continue}g.push([y.q[0],y.q[1],s[0]])}
if(open&&!r.finished&&!x)on.push(n);if(gml?.f&&gs.length<gml.g.length)continue;live[r.id]={t:t.id,k:t.k,n,ko:x,g,o:open,lp:!r.finished&&(r.ongoing||g.length)?lp:[],u:Date.now(),s:r.startsAt||0,f:!!r.finished&&gs.length>0&&(!open||Date.now()-r.startsAt>108e5)};{const l=live[r.id];l.c=!l.f?0:gml?.f&&lik(gml.g)===lik(g)?(gml.c||0)+1:1}
if(ny&&r.finished&&manglar)manglar--;LS.set('live2',live);nyePoeng()}catch(e){t.feil=1;err=e.message;if(err===VENT)break}}
for(const t of tl)if(t.alle&&!t.feil&&!ferdig.includes(t.id))ferdig.push(t.id);LS.set('ferdig',ferdig)}catch(e){err=e.message}
if(!err)await hentNavn();if(navnNy){navnNy=false;LS.set('navn',NV)}
liveInfo=err?{...liveInfo,err}:{at:Date.now(),err:'',on:[...new Set(on)]};
busy=false;nyePoeng(true);if(err)att=setTimeout(poll,wait>Date.now()?wait-Date.now()+1500:15e3);if(isAdm)delPoeng()}
/* Felles kopi av ferdige rundar. Telefonen til arrangøren legg han ut, alle andre hentar han, så ein ny telefon slepp å hente alt frå Lichess. */
let fellesAt=0,delt=null,delar=false;
const lesDelt=async()=>{const o={};for(const k of ['r','b']){const s=await F.getDoc(F.doc(F.db,'config','rundar_'+k));o[k]=s.exists()?JSON.parse(s.data().j):{}}return o};
async function felles(){if(!F||Date.now()-fellesAt<6e5)return;fellesAt=Date.now();try{delt=await Promise.race([lesDelt(),pause(8e3).then(()=>{throw 0})]);let n=0;for(const k of ['r','b'])for(const id in delt[k]){const r=delt[k][id];if(r?.f&&r.k===k&&Array.isArray(r.g)&&(!live[id]?.f||(r.u||0)>(live[id].u||0)&&lik(r.g)!==lik(live[id].g))){live[id]=r;n++}}if(n){LS.set('live2',live);nyePoeng(true)}}catch(e){fellesAt=0}}
async function delPoeng(){if(!F||!isAdm||delar)return;delar=true;try{const fr={r:{},b:{}},mang=(o,k,id)=>!o[k][id]||(fr[k][id].u||0)>(o[k][id].u||0)&&lik(o[k][id].g)!==lik(fr[k][id].g);for(const id in live)if(live[id].f)fr[live[id].k][id]=live[id];
if(!delt||['r','b'].some(k=>Object.keys(fr[k]).some(id=>mang(delt,k,id)))){const s=await lesDelt();for(const k of ['r','b']){const ny=Object.keys(fr[k]).filter(id=>mang(s,k,id));if(!ny.length)continue;const u={...s[k]};for(const id of ny)u[id]=fr[k][id];const t=JSON.stringify(u);if(t.length>9e5)continue;await F.setDoc(F.doc(F.db,'config','rundar_'+k),{j:t,at:F.serverTimestamp()});s[k]=u}delt=s}}catch(e){}delar=false}
buildScores();

/* Eget lag */
const prevL=()=>{const k=openDay();return k>1?raw(own,k-1):null};
const tripUsed=()=>{const k=openDay();return D5.filter(j=>j<k).some(j=>own?.d?.[j]?.x)};
function loadMine(){if(dirty)return;const l=own&&raw(own,openDay()||5);if(l){draft=lay(l);isSug=false}
for(const [i,f] of [['tn','n'],['mn','m']])if(own?.[f]!=null&&document.activeElement!==$(i))$(i).value=own[f]}
const keep=()=>LS.set('draft',{draft,n:$('tn').value,m:$('mn').value});
function edit(fn){hist.push(JSON.stringify(draft));if(hist.length>30)hist.shift();fn();draft.p=draft.s.filter(Boolean);draft.c=draft.s[3];dirty=true;isSug=false;$('msg').textContent='';keep();rLag();rStart()}
const short=p=>{const w=p.n.split(' ');return p.n.length<13?p.n:/^(Yu|Lu|Bu|Ma) |^R | [VM]$/.test(p.n)?p.n.replace(/^R /,''):p.n.startsWith('Jorden')?'Van Foreest':w[w.length-1]};
const pcs=(t,x='')=>`<svg viewBox="-48 ${x?-186:-168} 96 ${x?192:174}" aria-hidden="true"><use href="#${t}"/>${x?`<use href="#${x}"/>`:''}</svg>`;
let sel=null,fyr=null;
function rBoard(){const k=openDay(),s=draft.s,old=fyr||new Set(draft.p),har=started(1)&&D5.some(hasData);sel=null;
$('board').innerHTML=s.map((i,j)=>{const c=j===3,cl=`slot r${j<2?0:j<5?1:2}${[0,1,5,6].includes(j)?' e':''}${[2].includes(j)?' lf':j===4?' rt':''}`;if(!i)return`<div class="${cl} x${c?' c':''}"><button class="p" data-tom="${j}" aria-label="${c?'Vel kaptein':'Legg til spelar'}" ${k?'':'disabled'}>${pcs(c?'wk':'wp',c?'hat':'')}<div class="tag">${c?'Kaptein':'Spelar'}<span>+ Legg til</span></div></button></div>`;const p=M.get(i),ut=cfg.out.includes(i),v=sel===i;
return`<div class="${cl}${c?' c':''}${v?' v':''}${ut?' ut':''}${old.has(i)?'':' ny'}"><button class="p" data-v="${i}" aria-haspopup="dialog" aria-label="${esc(p.n)}${c?', kaptein':''}, ${f1(p.pr)} millionar${!harDag()&&stode(i)?', '+STO[stode(i)][1]:''}">${pcs('w'+(c?'k':kind(p)),c?'hat':'')}${c?`<div class="mrk">${draft.x&&!tripUsed()?'×3':'×2'}</div>`:''}<div class="tag num${short(p).length>12?' l':''}">${esc(short(p))}<span>${ut?'Trekt':`${p.f} · ${f1(p.pr)} mill.`}</span>${harDag()?'':stM(i)}${har?`<span class="pg">${pn(tot(i))} p</span>`:''}</div></button>${v?`<div class="pop"><b>${esc(p.n)}</b><br>Hurtig ${p.r} · Lyn ${p.b}${c?'<br>Kaptein':i===NOC?'<br>Kan ikkje vere kaptein':`<button class="kp" data-c="${i}">Gjer til kaptein</button>`}<button data-b="${j}">Byt spelar</button><button data-r="${i}">Ta ut av laget</button></div>`:''}</div>`}).join('');fyr=new Set(draft.p)}
/* Spelarkort med poeng dag for dag */
const spelt=k=>new Set(Object.values(live).filter(r=>r.k===DAYS[k].k&&!r.ko&&r.g.length&&r.n>=DAYS[k].lo&&r.n<=DAYS[k].mx).map(r=>r.n)).size;
function dagH(id){let o='';for(const k of D5){if(!started(k))break;const d=DAYS[k],f=k>1&&DAYS[k-1].k===d.k?cumAt(id,k-1):0,g=Math.max(0,cumAt(id,k)-f),pl=k===3||k===5?placeOf(id,k):0,b=pl?bonus(pl):0,n=spelt(k);
o+=`<li><span>${d.d}</span><span>${d.k==='r'?'Hurtig':'Lyn'}${n?`, ${halv(g)} av ${n}`:''}</span><span>${hasData(k)?pn(pp(id,k)-b)+' p':'–'}</span></li>`;if(b)o+=`<li class="bo"><span>Bonus</span><span>${pl}. plass i ${d.k==='r'?'hurtig':'lyn'}</span><span>+${b} p</span></li>`}
return o?`<ul class="dg num">${o}</ul>`:'<p style="padding:12px 0">Ingen poeng enno. Første runde startar 26. desember kl. 12.00.</p>'}
let spId=null;
function visSp(id,m){spId=id;const p=M.get(id),k=openDay(),inn=draft.p.includes(id),kap=draft.c===id,out=cfg.out.includes(id);let a='';
if(k&&m==='lag')a=`${kap||id===NOC?'':'<button class="kp" data-a="c">Gjer til kaptein</button>'}<button data-a="b">Byt spelar</button><button data-a="r">Ta ut av laget</button>`;
else if(k&&m==='mark')a=inn?'<button data-a="t">Ta ut av laget</button>':draft.p.length<N&&!out?'<button class="kp" data-a="t">Legg til på laget</button>':'';
$('skort').innerHTML=`<div class="spt">${pcs('w'+(kap&&m==='lag'?'k':kind(p)),kap&&m==='lag'?'hat':'')}<div><h2 id="skorth">${esc(p.n)}</h2><p class="num">${land(p.f)} · ${f1(p.pr)} mill.${out?' · Trekt':''}<br>Hurtig ${p.r} · Lyn ${p.b}</p></div><div class="sum num">${pn(tot(id))}<span>poeng</span></div><button data-a="x" aria-label="Lukk">✕</button></div><div class="spb">${dagH(id)}${m==='lag'&&id===NOC?'<p class="small soft" style="margin-top:10px">Carlsen kan ikkje vere kaptein.</p>':m!=='mark'&&started(1)?'<p class="small soft" style="margin-top:10px">Dobling eller tripling for kaptein er ikkje med her.</p>':''}${a?`<div class="spk">${a}</div>`:k&&m==='mark'&&!out?'<p class="small soft" style="margin-top:12px">Laget ditt er fullt. Trykk på ein spelar på brettet og vel «Byt spelar».</p>':''}</div>`;$('skort').showModal();$('skort').scrollTop=0}
$('skort').onclick=e=>{if(e.target===$('skort')){$('skort').close();return}const a=e.target.closest('button')?.dataset.a,i=spId;if(!a)return;$('skort').close();
if(a==='c')edit(()=>{const n=draft.s.indexOf(i);[draft.s[3],draft.s[n]]=[draft.s[n],draft.s[3]]});else if(a==='r')edit(()=>taUt(i));else if(a==='b')velg(draft.s.indexOf(i));else if(a==='t')edit(()=>draft.p.includes(i)?taUt(i):leggTil(i))};
const dag=(id,...k)=>k.reduce((s,x)=>s+pp(id,x),0),PO={pt:tot,ph:id=>dag(id,1,2,3),pl:id=>dag(id,4,5)};
/* Forklaring og tal når lista er sortert på poeng */
const halv=x=>f1(x).replace(',0','');
const poInfo=(p,s)=>{const k=s==='ph'?3:5,b=s==='pt'?0:bonus(placeOf(p.id,k));return s==='pt'?`Hurtig ${pn(PO.ph(p.id))} · Lyn ${pn(PO.pl(p.id))}`:!D5.some(x=>DAYS[x].k===DAYS[k].k&&hasData(x))?`H ${p.r} · L ${p.b}`:`${halv(cumAt(p.id,k))} av ${Math.max(0,...Object.values(live).filter(r=>r.k===DAYS[k].k&&!r.ko&&r.g.length).map(r=>r.n))}${b?` · bonus +${b}`:''}`};
const poTal=(p,s)=>{const v=PO[s](p.id);return`<div class="pq num${v?'':' nul'}"><strong>${pn(v)} p</strong><small>${f1(p.pr)} mill.</small></div>`};
const poNote=s=>s==='pl'&&!hasData(4)&&!hasData(5)?`<li class="lyt soft">${started(4)?'Ingen lynresultat enno.':'Lynsjakken startar 29. desember kl. 12.00, så ingen har fått poeng enno.'}</li>`:s==='ph'&&!hasData(1)?'<li class="lyt soft">Ingen hurtigresultat enno.</li>':'';
function rList(){const q=norm($('q').value),s=$('so').value,fi=$('fi').value,left=BUD-cost(draft.p),k=openDay();
let a=P.filter(p=>(!q||treff(p,q))&&(fi!=='nor'||p.f==='NOR')&&(fi!=='aff'||p.pr<=left||draft.p.includes(p.id)));
const key={pr:p=>-p.pr*1e4-p.r-p.b,pa:p=>p.pr*1e4-p.r-p.b,pt:p=>-tot(p.id)*1e4-p.r-p.b,ph:p=>-PO.ph(p.id)*1e4-p.r,pl:p=>-PO.pl(p.id)*1e4-p.b,r:p=>-p.r,b:p=>-p.b}[s];a.sort((x,y)=>key(x)-key(y));
const has=D5.some(hasData),po=!!PO[s],top=$('list').scrollTop;
$('list').innerHTML=(po?poNote(s):'')+(a.map(p=>{const inn=draft.p.includes(p.id),out=cfg.out.includes(p.id);return`<li class="${inn?'in':''}">${pcs('d'+kind(p))}<button class="snm" data-i="${p.id}" aria-haspopup="dialog"><b>${esc(p.n)}</b><span class="small soft num">${land(p.f)} · ${po?poInfo(p,s):`H ${p.r} · L ${p.b}`}${out?' · Trekt':''}</span></button>${po?poTal(p,s):`<div class="pr num">${f1(p.pr)}${has?`<small>${pn(tot(p.id))} p</small>`:''}</div>`}<button data-t="${p.id}" ${!k||(!inn&&(draft.p.length>=N||out))?'disabled':''} aria-label="${inn?'Fjern':'Kjøp'} ${esc(p.n)}">${inn?'−':'+'}</button></li>`}).join('')||'<li style="display:block">Ingen spelarar passar søket.</li>');$('list').scrollTop=top}
function rnd(){for(let t=0;t<4000;t++){const s=[...P].filter(p=>!cfg.out.includes(p.id)).sort(()=>Math.random()-.5).slice(0,N).map(p=>p.id),c=cost(s);if(c<=BUD&&c>=BUD-4&&!problems({p:s}).length)return s}return sug.slice()}
function rLag(){rIdag();$('lagh').textContent=harDag()&&openDay()?`Laget for ${DAYS[openDay()].d}`:'Laget ditt';const k=openDay(),left=BUD-cost(draft.p),pv=prevL();
$('lagp').textContent=!k?'Alle fristane er ute. Laget er låst.':isSug?'Her er eit forslag. Byt ut kven du vil, og lagre før fristen. Carlsen kan ikkje vere kaptein.':`Gjeld frå ${DAYS[k].d} (${DAYS[k].l.toLowerCase()}). ${dirty?'Du har endringar som ikkje er lagra.':''}`;if(k&&uid&&!Object.keys(own?.d||{}).length)$('lagp').textContent='Laget er ikkje lagra enno. Trykk «Lagre laget» for å vere med frå første runde.';
$('m1').textContent=f1(left).replace('-','−')+' mill.';$('mb').style.width=Math.max(0,Math.min(100,left/BUD*100))+'%';$('mp').innerHTML=Array.from({length:N},(_,i)=>`<i class="${i<draft.p.length?'on':''}"></i>`).join('');$('m1').className=left<0?'bad':'';$('m2').textContent=`${draft.p.length} av ${N}`;$('bhint').hidden=!k;
if(!k){$('m3').textContent='Låst';$('m3l').textContent='alle fristane er ute'}else if(free(k,pv)){$('m3').textContent='Fritt';$('m3l').textContent='så mange du vil'}else{const n=swaps(draft,pv),x=Math.max(0,n-FREE);$('m3').textContent=`${n} av ${FREE}`;$('m3l').textContent=x?`kostar ${x*COST} poeng`:'gratis brukt'}
const tu=tripUsed();$('trip').checked=draft.x&&!tu;$('trip').disabled=!k||tu;$('tripl').textContent=tu?'er alt brukt.':'gir tredoble poeng, berre éin dag.';
$('names').hidden=!uid;$('save').textContent=ventar()?(innFeil?'Ventar på nett …':'Loggar inn …'):uid?'Lagre laget':user?'Stadfest e-posten for å lagre':'Lag konto og lagre laget';
for(const i of ['save','rnd','clr'])$(i).disabled=!k;if(ventar())$('save').disabled=true;$('undo').disabled=!hist.length||!k;
rBoard();rList();
const opne=new Set([...document.querySelectorAll('.brd[open]')].map(e=>+e.dataset.d)),b=uid&&teams[uid]&&started(1)?brk(uid):null;$('mine').innerHTML=b?`<h2>${pn(b.sum)} poeng så langt</h2><div class="brk">${[...b.days].reverse().map((d,n)=>`<details class="brd" data-d="${d.k}" ${opne.size?opne.has(d.k)?'open':'':n?'':'open'}><summary class="num"><span>${DAYS[d.k].d} ${esc(DAYS[d.k].l)}</span><b>${pn(d.pts)} p</b></summary>${brkH({days:[d]})}</details>`).join('')}</div>`:''}
async function save(){const k=openDay();if(!k)return;const say=s=>$('msg').textContent=s,er=problems(draft);if(draft.p.some(i=>cfg.out.includes(i)))er.push('Laget har ein spelar som har trekt seg.');if(er.length){say(er.join(' '));return}
if(!uid){keep();location.hash='#konto';return}
const n=$('tn').value.trim(),m=$('mn').value.trim(),l='';if(!n||!m){say(!n?'Gi laget eit namn.':'Skriv namnet ditt.');return}
const lu={p:draft.s.slice(),c:draft.c,x:!!draft.x&&!tripUsed()};$('save').disabled=true;say('Lagrar …');
try{const b=F.writeBatch(F.db);b.set(F.doc(F.db,'days',String(k),'lineups',uid),{...lu,at:F.serverTimestamp()});b.set(F.doc(F.db,'profiles',uid),{n,m,l,at:F.serverTimestamp()});await b.commit();
own={n,m,l,d:{...(own?.d||{}),[k]:lu}};LS.set('meg',own);teams[uid]=own;dirty=false;LS.del('draft');rAll();if(!$('msg').getClientRects().length||$('msg').getBoundingClientRect().top>innerHeight)merk('Laget er lagra!');say(`Laget er lagra. Du kan endre det fram til ${DAYS[k].d} kl. 12.00.`)}
catch(e){say(e.code==='permission-denied'?'Laget vart ikkje lagra. Fristen kan vere ute, eller e-posten er ikkje stadfesta.':'Laget vart ikkje lagra. Sjekk nettsambandet og prøv igjen.')}$('save').disabled=!openDay()}

let mt;function merk(t){let e=$('merk');if(!e){e=document.createElement('div');e.id='merk';e.setAttribute('role','status');e.style.cssText='position:fixed;z-index:9;left:50%;top:18px;transform:translateX(-50%);background:#1f7a55;color:#fff;font-weight:700;font-size:18px;padding:14px 22px;border-radius:14px;box-shadow:0 8px 24px #0006;white-space:nowrap';document.body.append(e)}e.textContent='✓ '+t;e.hidden=false;clearTimeout(mt);mt=setTimeout(()=>e.hidden=true,3500)}
/* Liga */
let syncAt=0,syncing=false;
async function sync(force){if(!uid||syncing||(!force&&Date.now()-syncAt<6e4))return;syncing=true;const me=uid;
try{const c=LS.get('prof',{at:0,t:{}}),q=F.query(F.collection(F.db,'profiles'),F.where('at','>',F.Timestamp.fromMillis(Math.max(0,c.at-3e3))),F.orderBy('at'));
(await F.getDocs(q)).forEach(s=>{const d=s.data();c.at=Math.max(c.at,d.at?.toMillis?.()||0);if(d.del)delete c.t[s.id];else c.t[s.id]={n:String(d.n),m:String(d.m),l:String(d.l||'')}});LS.set('prof',c);
const t={};for(const i in c.t)t[i]={...c.t[i],d:{}};
for(const k of D5){if(!started(k))break;let l=LS.get('day'+k,null);if(!l){l={};(await F.getDocs(F.collection(F.db,'days',String(k),'lineups'))).forEach(s=>{const d=s.data();l[s.id]={p:d.p,c:d.c,x:d.x}});LS.set('day'+k,l)}for(const i in l)if(t[i])t[i].d[k]=l[i]}
if(me===uid){if(own)t[uid]=own;teams=t;ready=true;loadErr='';syncAt=Date.now()}}catch(e){loadErr='Tabellen kunne ikkje oppdaterast. Sjekk nettsambandet og prøv igjen.'}
syncing=false;rLag();rTab();if(isAdm)rAl()}
function liveText(){const k=[...D5].reverse().find(started);if(!k)return'Resultata kjem frå Lichess når første runde startar 26. desember kl. 12.00.';if(manglar)return`Hentar resultat, ${manglar} ${manglar===1?'runde':'rundar'} igjen. Poenga er ikkje komplette enno.`+(liveInfo.err===VENT?' Lichess ber oss vente litt, så dette held fram av seg sjølv om eitt minutt.':'');if(liveInfo.err)return liveInfo.err+' Viser siste kjende resultat.';if(!liveInfo.at)return'Hentar resultat frå Lichess …';
return(liveInfo.on.length?`Runde ${liveInfo.on.join(', ')} blir spelt no. `:'')+'Oppdatert kl. '+new Date(liveInfo.at).toLocaleTimeString('nb-NO',{hour:'2-digit',minute:'2-digit'})+' frå Lichess.'}
function rTab(){$('live').textContent=liveText();$('terr').textContent=loadErr;
const last=[...D5].reverse().find(k=>started(k)&&hasData(k))||0;
const a=Object.keys(teams).map(i=>{const b=brk(i);return{i,t:teams[i],b,l:b.days.find(d=>d.k===last)?.pts||0}}).sort((x,y)=>y.b.sum-x.b.sum||String(x.t.n).localeCompare(String(y.t.n),'nb'));
if(!a.length&&ventar()){$('tab').innerHTML='<p class="soft" style="margin-top:12px">Hentar laga …</p>';return}if(!a.length){$('tab').innerHTML=`<div class="empty">${pcs('wk','hat')}<div><h3>${!uid?'Logg inn for å sjå ligaen':ready?'Ingen lag er påmelde enno':'Hentar laga …'}</h3><p>${!uid?'Alle som lagar konto og stadfestar e-posten, blir automatisk med i hovudligaen. <a href="#konto" style="color:#fff">Lag konto eller logg inn</a>':'Lagre laget ditt, så er du først på lista.'}</p></div></div>`;return}
let rk=0,pv=null;rekkje=[];$('tab').innerHTML=`<p class="small soft" style="margin-bottom:8px">${a.length} ${a.length===1?'deltakar':'deltakarar'}. Trykk på eit lag for å sjå det.</p><div class="head"><span></span><span>Lag</span><span>${last?DAYS[last].d:'Dag'}</span><span>Totalt</span><span></span></div>`+a.map((x,j)=>{if(x.b.sum!==pv){rk=j+1;pv=x.b.sum}
rekkje.push({i:x.i,rk});return`<button class="row num${x.i===uid?' me':''}" data-id="${esc(x.i)}"><span class="rk m${rk}">${rk}</span><span><b>${esc(x.t.n)}</b><br><span class="small soft">${esc(x.t.m)}</span></span><span class="d">${last?pn(x.l):''}</span><span class="t">${pn(x.b.sum)}</span><i class="pil"></i></button>`}).join('');if($('lv').open)visLag();rIdag()}
/* Laget til andre: brettet deira, dag for dag */
let rekkje=[],lvId=null;const lvGarl=document.querySelector('.garl').outerHTML;let lvK=0;const lvBak=(()=>{let t=document.querySelector('.board .bak').outerHTML;for(const [,i] of t.matchAll(/ id="([^"]+)"/g))t=t.replaceAll(` id="${i}"`,` id="lv-${i}"`).replaceAll(`#${i})`,`#lv-${i})`).replaceAll(`"#${i}"`,`"#lv-${i}"`);return t})();
const navn=a=>a.map(i=>esc(M.get(i).n)).join(', ');
function visLag(){const t=teams[lvId],n=rekkje.findIndex(r=>r.i===lvId);if(!t||n<0)return lukkLag();const b=brk(lvId),meg=lvId===uid,d=b.days.find(x=>x.k===lvK)||b.days[b.days.length-1],top=$('lvb').scrollTop;lvK=d?.k||0;
$('lvt').innerHTML=`<div><h2 id="lvh">${esc(t.n)}</h2><p>${esc(t.m)} · ${rekkje[n].rk}. plass${meg?' · laget ditt':''}</p></div><div class="sum num">${pn(b.sum)}<span>poeng</span></div><button id="lvx" aria-label="Lukk">✕</button>`;
$('lvn').innerHTML=`<button data-n="-1" ${n?'':'disabled'}>‹ Laget over</button><button data-n="1" ${n<rekkje.length-1?'':'disabled'}>Laget under ›</button>`;
if(!d){$('lvb').innerHTML='<div class="lvi"><div><h3>Laget er hemmeleg enno</h3><p>Det blir synleg når første frist er ute, 26. desember kl. 12.00.</p></div></div>';return}
const x=lagDag(lvId,b,d,meg,lvBak);$('lvb').innerHTML=x.o+x.inn;$('lvb').scrollTop=top}
function lagDag(id,b,d,meg,bak){let inn='',o=`<div class="lvd" role="group" aria-label="Speledag">${b.days.map(x=>`<button class="num" data-k="${x.k}" aria-pressed="${x===d}">${DAYS[x.k].d}<b>${pn(x.pts)}</b></button>`).join('')}</div>`;
if(d.none)o+='<div class="lvi"><div><h3>Ikkje noko lag denne dagen</h3><p>Laget var ikkje lagra før fristen, eller det var ikkje gyldig.</p></div></div>';
else{const l=lineup(id,d.k),v=new Map(d.ps.map(p=>[p.i,p])),mb=!meg&&uid&&teams[uid]?brk(uid).days.find(x=>x.k===d.k):null,mine=new Set(mb&&!mb.none?mb.ps.map(p=>p.i):[]),har=hasData(d.k);
o+=`${lvGarl}<div class="board">${bak}<div class="lvg">${lay(l).s.map((i,q)=>{const p=M.get(i),c=i===l.c,s=v.get(i);return`<div class="slot r${q<2?0:q<5?1:2}${[0,1,5,6].includes(q)?' e':''}${c?' c':''}"><button class="p" data-s="${i}" aria-haspopup="dialog">${pcs('w'+(c?'k':kind(p)),c?'hat':'')}${c?`<div class="mrk">${d.x?'×3':'×2'}</div>`:''}<div class="tag num${short(p).length>12?' l':''}">${esc(short(p))}<span>${p.f} · ${f1(p.pr)} mill.</span>${d===b.days[b.days.length-1]?stM(i):''}${har?`<span class="pg${s.v?'':' nul'}">${pn(s.v)}</span>`:''}</div></button></div>`}).join('')}</div></div>`;
const inf=[],pre=d.k>1?lineup(id,d.k-1):null,k=v.get(l.c);
inf.push([DAYS[d.k].l,har?`<b>${pn(d.pts)} poeng</b> denne dagen. ${esc(M.get(l.c).n)} var ${d.x?'trippelkaptein':'kaptein'} og gav ${pn(k.v)}.${d.ex?` ${pn(d.ex)} poeng er trekte for ekstra byte.`:''}`:`Ingen resultat enno. ${esc(M.get(l.c).n)} er ${d.x?'trippelkaptein':'kaptein'}.`]);
if(pre){const inn=l.p.filter(i=>!pre.p.includes(i)),ut=pre.p.filter(i=>!l.p.includes(i));inf.push(['Byte før denne dagen',inn.length?`<b>Inn:</b> ${navn(inn)}<br><b>Ut:</b> ${navn(ut)}`:'Ingen byte.'])}
if(mb&&!mb.none){const f=l.p.filter(i=>mine.has(i)).length,df=d.pts-mb.pts;inf.push(['Mot laget ditt',`${f===0?'Ingen felles spelarar':f===7?'De har same spelarane':`${f} av 7 spelarar er felles: ${navn(l.p.filter(i=>mine.has(i)))}`}. ${!har?'':df>0?`Du fekk ${pn(df)} poeng færre denne dagen.`:df<0?`Du fekk ${pn(-df)} poeng meir denne dagen.`:'De fekk like mange poeng denne dagen.'}`])}
inn=`<div class="lvi">${inf.map(([a,b])=>`<div><h3>${a}</h3><p>${b}</p></div>`).join('')}</div>`}
return{o,inn}}
/* Framsida: dagens lag, same visning som i ligaen. Oppsettet for neste dag ligg bak eigen knapp. */
let visn=null,idK=0,idSist='';const idBak=lvBak.replaceAll('lv-','idg-'),mi=()=>uid||(ventar()?LS.get('megid',null):null);
const siste=()=>[...D5].reverse().find(started)||0;
const erIdag=k=>k&&Date.now()-dl(k)<432e5;
const harDag=()=>{const i=mi(),k=siste();return!!(i&&k&&teams[i]&&lineup(i,k))};
const visNo=()=>!harDag()?'oppsett':!openDay()?'idag':visn||(erIdag(siste())?'idag':'oppsett');
function rIdag(){const v=visNo(),har=harDag(),ok=openDay(),k=siste();$('idag').hidden=v!=='idag';$('idst').hidden=v!=='idag';$('idst').firstChild.textContent=busy&&manuell?'Hentar alle rundane på nytt …':liveText();$('oppsett').hidden=v==='idag';$('vel').hidden=!har||!ok;
if(har&&ok)$('vel').innerHTML=`<button data-v="idag" aria-pressed="${v==='idag'}">${erIdag(k)?'Laget i dag':'Laget '+DAYS[k].d}<small>låst, poenga tel</small></button><button data-v="oppsett" aria-pressed="${v!=='idag'}">Set opp ${DAYS[ok].d}<small>${dirty?'ikkje lagra enno':'byte og kaptein'}</small></button>`;
if(v!=='idag'){idSist='';$('idag').innerHTML='';return}
const i=mi(),t=teams[i],b=brk(i),d=b.days.find(x=>x.k===idK)||b.days[b.days.length-1],r=rekkje.find(x=>x.i===i),x=lagDag(i,b,d,true,idBak);
const H=`<div><div class="idh"><div><h2>${esc(t.n)}</h2><p>${r?`<a href="#tabell">${r.rk}. plass i ligaen</a>`:'<a href="#tabell">Sjå ligaen</a>'}</p></div><div class="sum num">${pn(b.sum)}<span>poeng</span></div></div>${x.o}</div><div>${x.inn}${ok?`<button class="go" data-g>Set opp laget for ${DAYS[ok].d}</button>`:''}${stilling(d.k,d.none?[]:lineup(i,d.k).p)}</div>`;
if(H!==idSist){idSist=H;$('idag').innerHTML=H}}
const tilOppsett=()=>{visn='oppsett';rIdag();rStart()};
$('vel').onclick=e=>{const b=e.target.closest('button');if(!b)return;visn=b.dataset.v;idK=0;rIdag();rStart();$('vel').querySelector('[aria-pressed=true]').focus({preventScroll:true})};
$('idag').onclick=async e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.m){const m=+b.dataset.m,y=scrollY;stN=m?stN+m:10;rIdag();if(m){scrollTo(0,y);$('idag').querySelector('.stk button')?.focus({preventScroll:true})}else $('idag').querySelector('.stl').scrollIntoView({block:'nearest'});if(m&&!busy){await hentNavn();if(navnNy){navnNy=false;LS.set('navn',NV);rIdag()}}return}if(b.dataset.s)visSp(b.dataset.s,'');else if(b.dataset.k){idK=+b.dataset.k;rIdag();$('idag').querySelector('.lvd [aria-pressed=true]')?.focus({preventScroll:true})}else if('g'in b.dataset){tilOppsett();$('vel').scrollIntoView({block:'start'})}};
function lukkLag(){if(!$('lv').open)return;$('lv').close()}
$('tab').onclick=e=>{const r=e.target.closest('.row');if(!r)return;lvId=r.dataset.id;lvK=0;visLag();$('lv').showModal();$('lvb').scrollTop=0;$('lvb').focus?.();history.pushState({lv:1},'')};
$('lv').onclick=e=>{if(e.target===$('lv')||e.target.closest('#lvx')){lukkLag();return}const b=e.target.closest('button');if(!b)return;if(b.dataset.s)visSp(b.dataset.s,'');else if(b.dataset.k){lvK=+b.dataset.k;visLag();$('lvb').querySelector('.lvd '+'[aria-pressed=true]').focus()}else if(b.dataset.n){const r=rekkje[rekkje.findIndex(r=>r.i===lvId)+ +b.dataset.n];if(r){lvId=r.i;visLag();$('lvb').scrollTop=0}}};
$('lv').addEventListener('close',()=>{const id=lvId;if(history.state?.lv)history.back();[...document.querySelectorAll('.row')].find(r=>r.dataset.id===id)?.focus({preventScroll:true})});
addEventListener('popstate',()=>{if($('skort').open&&$('lv').open){$('skort').close();history.pushState({lv:1},'')}else lukkLag()})

/* Konto */
let innFeil=false;const ventar=()=>!uid&&!!C.firebase?.apiKey&&(authKlar?!!user?.emailVerified:true);
/* Sist kjende liga på denne telefonen, så tabellen er klar med ein gong */
function lager(){const c=LS.get('prof',{}).t||{},t={};for(const i in c)t[i]={...c[i],d:{}};for(const k of D5){if(!started(k))break;const l=LS.get('day'+k,null);for(const i in l||{})if(t[i])t[i].d[k]=l[i]}return t}
let mode='ny';const ERR={'auth/email-already-in-use':'Det finst alt ein konto med denne e-posten. Logg inn i staden.','auth/invalid-email':'E-postadressa er ikkje gyldig.','auth/weak-password':'Vel eit lengre passord.','auth/invalid-credential':'Feil e-post eller passord.','auth/wrong-password':'Feil passord.','auth/user-not-found':'Feil e-post eller passord.','auth/too-many-requests':'For mange forsøk. Vent litt og prøv igjen.','auth/network-request-failed':'Ikkje noko nettsamband. Prøv igjen.','auth/operation-not-allowed':'Innlogging med e-post er ikkje slått på i Firebase enno.'};
const kay=s=>$('kmsg').textContent=s,aerr=e=>kay(ERR[e.code]||'Noko gjekk gale. Prøv igjen.');
function rKonto(){$('k-off').hidden=!!F;$('k-ut').hidden=!F||!!user||ventar();$('k-ver').hidden=!user||!!uid||ventar();$('k-vent').hidden=!ventar()||innFeil;$('k-inn').hidden=!uid;
$('ny').setAttribute('aria-pressed',mode==='ny');$('inn').setAttribute('aria-pressed',mode==='inn');$('kreg').hidden=mode!=='ny';$('kreg2').hidden=mode!=='ny';$('kglemt').hidden=mode==='ny';$('kgo').textContent=mode==='ny'?'Lag konto':'Logg inn';$('kpw').autocomplete=mode==='ny'?'new-password':'current-password';
if(user){$('vmail').textContent=user.email;$('imail').textContent=user.email;$('slem').value=user.email}$('navk').textContent=user||ventar()?'Konto':'Lag konto'}
async function mailVer(){try{await F.sendEmailVerification(user,{url:location.origin+location.pathname+'?stadfesta=1#konto'})}catch(e){if(e.code==='auth/unauthorized-continue-uri'||e.code==='auth/invalid-continue-uri')await F.sendEmailVerification(user);else throw e}}
async function checkVer(quiet){if(!user||uid)return;try{await user.reload();if(user.emailVerified){await enter()}else if(!quiet)kay('E-posten er ikkje stadfesta enno. Opne lenka i e-posten først.')}catch(e){if(!quiet)aerr(e)}}
let inne=null;function enter(){return inne||(inne=enter2().finally(()=>inne=null))}
async function enter2(){const u=user;if(!(await u.getIdTokenResult?.().catch(()=>null))?.claims?.email_verified)await u.getIdToken(true);
const id=u.uid,ref=F.doc(F.db,'profiles',id),d={},[s,ad]=await Promise.all([F.getDoc(ref),F.getDoc(F.doc(F.db,'admin','ping')).then(()=>true,()=>false),...D5.map(async k=>{const x=await F.getDoc(F.doc(F.db,'days',String(k),'lineups',id));if(x.exists()){const y=x.data();d[k]={p:y.p,c:y.c,x:y.x}}})]);let p=s.exists()?s.data():null;
if(!p||p.del){const r=LS.get('reg',{}),m=(u.displayName||r.m||'Spelar').slice(0,30);p={n:(r.n||'Laget til '+m).slice(0,30),m,l:''};await F.setDoc(ref,{...p,at:F.serverTimestamp()})}
if(user!==u)return;own={n:p.n,m:p.m,l:p.l||'',d};uid=id;innFeil=false;LS.set('meg',own);LS.set('megid',id);teams={...lager(),[id]:own};
const q=LS.get('draft',null);if(q&&!Object.keys(d).length&&dcl(q.draft)){draft=dcl(q.draft);isSug=false;dirty=true;$('tn').value=own.n;$('mn').value=own.m;}
isAdm=ad;$('navadm').hidden=!isAdm;if(isAdm)delPoeng();if(isAdm)adm.day=[...D5].reverse().find(started)||1;const hugsa=!!LS.get('harkonto',0);LS.set('harkonto',1);authKlar=true;const tom=!Object.keys(d).length,bygd=!!(q&&dcl(q.draft))&&!problems(draft).length;if(location.hash==='#konto'&&!hugsa)location.hash='#lag';kay('');rAll();rKonto();page();sync(true);if(tom&&bygd&&openDay())await save();if(tom)tilBrett()}
function leave(){LS.del('meg');LS.del('megid');visn=null;uid=null;own=null;isAdm=false;teams={};ready=false;syncAt=0;$('navadm').hidden=true;rAll();rKonto();page()}
$('ny').onclick=()=>{mode='ny';kay('');rKonto()};$('inn').onclick=()=>{mode='inn';kay('');rKonto()};
$('kform').onsubmit=async e=>{e.preventDefault();const em=$('kem').value.trim(),pw=$('kpw').value,n=$('ktn').value.trim(),m=$('kmn').value.trim();
if(mode==='ny'&&(!n||!m)){kay(!n?'Gi laget eit namn.':'Skriv namnet ditt.');return}if(!em||pw.length<(mode==='ny'?8:1)){kay(!em?'Skriv e-posten din.':'Passordet må ha minst 8 teikn.');return}
$('kgo').disabled=true;kay('Eit augeblikk …');try{if(mode==='ny'){LS.set('reg',{n,m});const c=await F.createUserWithEmailAndPassword(F.auth,em,pw);user=c.user;await F.updateProfile(user,{displayName:m});await mailVer();kay('')}else{await F.signInWithEmailAndPassword(F.auth,em,pw);kay('')}$('kpw').value=''}catch(x){aerr(x)}$('kgo').disabled=false;rKonto()};
$('kglemt').onclick=async()=>{const em=$('kem').value.trim();if(!em){kay('Skriv e-posten din først.');return}try{await F.sendPasswordResetEmail(F.auth,em);kay('Har adressa ein konto, får du ein e-post der du kan velje nytt passord.')}catch(e){e.code==='auth/user-not-found'?kay('Har adressa ein konto, får du ein e-post der du kan velje nytt passord.'):aerr(e)}};
$('vok').onclick=()=>checkVer();$('vny').onclick=async()=>{try{await mailVer();kay('Vi har sendt ein ny e-post.')}catch(e){aerr(e)}};
$('vut').onclick=$('iut').onclick=async()=>{dirty=false;for(const k of ['prof','draft','reg'])LS.del(k);await F.signOut(F.auth)};
$('slett').onclick=()=>{$('slettb').hidden=!$('slettb').hidden};
$('slettb').onsubmit=e=>{e.preventDefault();$('slettj').click()};
$('slettj').onclick=async()=>{const id=uid;try{await F.reauthenticateWithCredential(user,F.EmailAuthProvider.credential(user.email,$('slpw').value));for(const k of D5)if(!started(k))await F.deleteDoc(F.doc(F.db,'days',String(k),'lineups',id));await F.setDoc(F.doc(F.db,'profiles',id),{n:'Sletta',m:'Sletta',l:'',del:true,at:F.serverTimestamp()});for(const k of ['prof','draft','reg'])LS.del(k);await F.deleteUser(user);$('slpw').value='';$('slettb').hidden=true;kay('Kontoen er sletta.')}catch(e){aerr(e)}};

/* Installer */
const ua=navigator.userAgent,ios=/iphone|ipad|ipod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),andr=/android/i.test(ua),inapp=/FBAN|FBAV|FB_IAB|Messenger|Instagram|Snapchat|TikTok|musical_ly|LinkedInApp|GSA\//i.test(ua)||(andr&&/; wv\)/.test(ua));
let app=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
function iBar(){$('app').hidden=app;$('ibar').hidden=!uid||!Object.keys(own?.d||{}).length||app||!!LS.get('skjul',0)||!(ios||andr||window.rfInst)}
async function install(){const e=window.rfInst;if(e&&!inapp){window.rfInst=null;e.prompt();const r=await e.userChoice;if(r.outcome==='accepted'){app=true}iBar();return}
const del='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="Del-ikonet"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>',sam=/SamsungBrowser/i.test(ua),ff=/Firefox/i.test(ua);let p='',s=[];
if(inapp){p='Du har opna sida inne i ein annan app, og der går det ikkje an å leggje ho på heimskjermen.';s=['Trykk «Kopier lenka» under.',`Opne ${ios?'Safari':'Chrome'} og lim inn lenka i adressefeltet.`,'Trykk «Last ned appen» der.']}
else if(ios){p='På iPhone og iPad legg du ho til sjølv. Det tek nokre få trykk.';s=[`Trykk på Del-knappen ${del} i nettlesaren. Ser du han ikkje, så trykk først på dei tre prikkane.`,'Bla nedover og vel <b>Legg til på Hjem-skjerm</b>.','Trykk <b>Legg til</b>. Så ligg appen på heimskjermen.']}
else if(andr){p='Nokre få trykk, så ligg appen på heimskjermen.';s=sam?['Trykk på menyen ☰ nedst til høgre.','Vel <b>Legg til side på</b> og så <b>Startsiden</b>.','Trykk <b>Legg til</b>.']:['Trykk på menyen ⋮ øvst til høgre i nettlesaren.',`Vel <b>${ff?'Legg til på startsiden':'Legg til på startsiden'}</b> eller <b>Installer app</b>.`,'Stadfest med <b>Installer</b> eller <b>Legg til</b>.']}
else{p='Opne denne sida på telefonen, og trykk «Last ned appen» der.';s=['Kopier lenka og send ho til telefonen din.','Opne ho i Safari på iPhone eller Chrome på Android.']}
$('idp').textContent=p;$('ids').innerHTML=s.map(x=>'<li>'+x+'</li>').join('');$('idc').hidden=!(inapp||(!ios&&!andr));$('idc').textContent='Kopier lenka';$('idlg').showModal()}
$('iopen').onclick=$('ibtn').onclick=install;$('ilukk').onclick=()=>{LS.set('skjul',1);iBar()};$('idx').onclick=()=>$('idlg').close();$('idlg').onclick=e=>{if(e.target===$('idlg'))$('idlg').close()};
$('idc').onclick=async()=>{const l=location.href.split('#')[0];try{await navigator.clipboard.writeText(l);$('idc').textContent='Kopiert'}catch(e){$('idp').textContent=l}};
addEventListener('rf-inst',iBar);addEventListener('appinstalled',()=>{app=true;iBar()});iBar();
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});

/* Arrangør */
function loadAdm(){const r=results[adm.day]||{};adm.cum={...(r.cum||{})};adm.rank={...(r.rank||{})};adm.fin=!!r.fin;adm.dirty=false}
function rAdm(){if(!isAdm)return;const k=adm.day;$('ad').value=k;$('fin').checked=adm.fin;$('fin').disabled=k!==3&&k!==5;rAuto();if(document.activeElement!==$('src'))$('src').value=cfg.src||C.lichess||'';
$('atb').innerHTML=P.map(p=>`<tr><td>${esc(p.n)}</td><td><input id="c-${p.id}" data-cum="${p.id}" inputmode="decimal" autocomplete="off" aria-label="Poeng ${esc(p.n)}" placeholder="${started(k)&&hasData(k)?pn(cumAt(p.id,k)):''}" value="${adm.cum[p.id]!=null?pn(adm.cum[p.id]):''}"></td><td><input id="k-${p.id}" data-rank="${p.id}" inputmode="numeric" autocomplete="off" aria-label="Plass ${esc(p.n)}" placeholder="${(k===3||k===5)&&auto[DAYS[k].k]?.rk[p.id]||''}" value="${adm.rank[p.id]??''}"></td><td><input type="checkbox" id="o-${p.id}" data-out="${p.id}" aria-label="${esc(p.n)} har trekt seg" ${cfg.out.includes(p.id)?'checked':''}></td></tr>`).join('');rAl()}
function rAuto(){const d=DAYS[adm.day],a=auto[d.k],nm=d.k==='r'?'hurtigsjakken':'lynsjakken',mg=[];let last=0;for(const r of Object.values(live))if(r.k===d.k&&!r.ko&&r.f)last=Math.max(last,r.n);
for(const p of P){const g=scores[d.k][p.id]||{},m=[];for(let n=1;n<=last;n++)if(g[n]==null)m.push(n);if(m.length&&results[adm.day]?.cum?.[p.id]==null&&!cfg.out.includes(p.id))mg.push(p.n+' ('+(m.length===last?'alle rundar':'runde '+m.join(', '))+')')}
$('autop').textContent=!a?`Ingen resultat frå ${nm} enno.`:a.ok?`Plasseringsbonusen for ${nm} er delt ut automatisk.`:`Bonusen for ${nm} er ikkje delt ut: ${a.why}`;
$('mangl').textContent=mg.length?'Manglar parti på Lichess: '+mg.join('; ')+'. Skriv inn rett sum om dei har fått poeng, til dømes ved friplass.':''}
function rAl(){$('alist').innerHTML=Object.keys(teams).map(i=>`<div class="day" style="grid-template-columns:minmax(0,1fr) auto;align-items:center"><span>${esc(teams[i].n)}<br><span class="small soft">${esc(teams[i].m)}</span></span><button data-del="${esc(i)}">Fjern</button></div>`).join('')||'<p class="soft">Ingen lag enno.</p>'}
const say=(i,s)=>$(i).textContent=s,fail=()=>'Det gjekk ikkje å lagre. Prøv igjen.',saveCfg=c=>F.setDoc(F.doc(F.db,'config','main'),{out:c.out,src:c.src||''});
function parse(){const tx=$('paste').value.replace(/(\d)\s?½/g,'$1,5').replace(/½/g,'0,5'),found=[];
for(const ln of tx.split('\n')){const s=' '+norm(ln)+' ',p=P.find(p=>s.includes(' '+p.k+' '));if(!p)continue;const m=ln.match(/[A-Z]{3}\D+?(\d{4})\D+?(\d{1,2}(?:[.,]\d)?)(?=\s|$)/),r=ln.match(/^\s*(\d{1,3})\b/);if(!m)continue;const v=parseFloat(m[2].replace(',','.'));if(v>DAYS[adm.day].mx)continue;adm.cum[p.id]=v;if(r)adm.rank[p.id]=+r[1];found.push(p.id)}
if(found.length)adm.dirty=true;rAdm();const miss=P.length-found.length;say('amsg',found.length?`Las ${found.length} spelarar.${miss?` ${miss} vart ikkje funne, sjekk lista.`:''} Sjå over tala og lagre.`:'Fann ingen spelarar. Kopier heile tabellen med namn, land, rating og poeng.')}
$('ad').innerHTML=D5.map(k=>`<option value="${k}">${DAYS[k].d} ${DAYS[k].l}</option>`).join('');
$('ad').onchange=e=>{adm.day=+e.target.value;loadAdm();rAdm();say('amsg','')};$('parse').onclick=parse;$('fin').onchange=e=>{adm.fin=e.target.checked;adm.dirty=true};
$('atb').onchange=async e=>{const t=e.target,d=t.dataset;if(d.cum||d.rank){const v=parseFloat(t.value.replace(',','.')),o=d.cum?adm.cum:adm.rank,i=d.cum||d.rank;if(isNaN(v))delete o[i];else o[i]=v;adm.dirty=true}
if(d.out){const c={...cfg,out:t.checked?[...new Set([...cfg.out,d.out])]:cfg.out.filter(i=>i!==d.out)};try{await saveCfg(c);cfg=c;rLag()}catch(x){t.checked=!t.checked;say('amsg',fail())}}};
$('asave').onclick=async()=>{const k=adm.day;if(!started(k)){say('amsg','Denne speledagen har ikkje starta.');return}const bad=P.find(p=>adm.cum[p.id]!=null&&(adm.cum[p.id]>DAYS[k].mx||adm.cum[p.id]<0||adm.cum[p.id]*2%1));if(bad){say('amsg',`Sjekk poenga til ${bad.n}. Dei må vere mellom 0 og ${DAYS[k].mx}.`);return}
const d={cum:adm.cum,rank:adm.rank,fin:adm.fin&&(k===3||k===5)};try{await F.setDoc(F.doc(F.db,'results','d'+k),d);results[k]=d;adm.dirty=false;rAll();say('amsg','Resultata er lagra, og tabellen er oppdatert.')}catch(e){say('amsg',fail())}};
$('srcs').onclick=async()=>{const c={...cfg,src:$('src').value.trim()};try{await saveCfg(c);cfg=c;tours=null;say('smsg','Lenka er lagra.');poll(true)}catch(e){say('smsg',fail())}};
$('srct').onclick=async()=>{const old=cfg;say('smsg','Testar …');try{cfg={...cfg,src:$('src').value.trim()};const ids=srcIds();if(!ids.length)throw Error('Fann inga rundelenke. Lim inn adressa til ein runde på Lichess.');let sett=[],j;for(const i of ids){const g=await groupOf(i);j??=g.j;sett.push(...g.tours)}sett=[...new Map(sett.map(t=>[t.id,t])).values()];const all=useTours(sett),andre=sett.filter(t=>!t.k);const gs=parseGames(j),has=(k,re)=>all.some(t=>t.k===k&&!t.ko&&re.test(t.name)),low=/31|\+/,mi=[['r','hurtig'],['b','lyn']].flatMap(([k,n])=>!all.some(t=>t.k===k&&!t.ko)?[n]:has(k,/1\s*-\s*30/)&&!has(k,low)?[n+' bord 31 og oppover']:[]),kj=new Set(gs.flatMap(g=>g.p).filter(Boolean));
say('smsg',`Kontakt med Lichess. Fann ${all.length} sendingar: ${all.map(t=>t.name).join('; ')||'ingen for open klasse'}. ${mi.length?'Manglar førebels: '+mi.join(', ')+'.':'Hurtig og lyn er dekt på alle bord.'} ${andre.length?'Ikkje i bruk: '+andre.map(t=>t.name).join('; ')+'. ':''}${j.round?.name||'Runden'}: ${gs.length} parti, ${gs.filter(g=>PT[g.s]).length} ferdige, ${kj.size} av ${P.length} spelarar kjende att.`)}catch(e){say('smsg',e.message==='Failed to fetch'?'Får ikkje kontakt med Lichess.':e.message)}cfg=old};
$('alist').onclick=async e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.s!=='1'){b.dataset.s='1';b.textContent='Sikker? Fjern';return}const i=b.dataset.del;try{await F.setDoc(F.doc(F.db,'profiles',i),{n:'Sletta',m:'Sletta',l:'',del:true,at:F.serverTimestamp()});delete teams[i];rTab();rAl()}catch(x){say('amsg',fail())}};

/* Hendelser */
$('board').onclick=e=>{const b=e.target.closest('button'),d=b?.dataset;if(!d)return;if(d.v){visSp(d.v,'lag');return}sel=null;if(d.c)edit(()=>{const a=draft.s.indexOf(d.c);[draft.s[3],draft.s[a]]=[draft.s[a],draft.s[3]]});else if(d.r)edit(()=>taUt(d.r));else if(d.tom||d.b){rBoard();velg(+(d.tom??d.b))}};
const taUt=i=>{draft.s[draft.s.indexOf(i)]=null};
/* Spelar frå marknaden: første ledige plass, kapteinsplassen sist */
function leggTil(i){const l=[0,1,2,4,5,6].find(n=>!draft.s[n]);if(l!=null){draft.s[l]=i;return}if(draft.s[3])return;if(i!==NOC){draft.s[3]=i;return}const b=[0,1,2,4,5,6].sort((x,y)=>M.get(draft.s[y]).pr-M.get(draft.s[x]).pr)[0];draft.s[3]=draft.s[b];draft.s[b]=i}
/* Velg spelar rett på brettet */
let plass=null;
function velg(n){plass=n;const ut=draft.s[n];$('vq').value='';$('vh').textContent=ut?'Byt ut '+short(M.get(ut)):n===3?'Vel kaptein':'Vel spelar';rVelg();$('vdlg').showModal();$('vl').scrollTop=0;if(matchMedia('(hover:hover)').matches)$('vq').focus();else $('vh').focus()}
function rVelg(){const n=plass,ut=draft.s[n],rest=draft.p.filter(i=>i!==ut),left=BUD-cost(rest),fl={},q=norm($('vq').value),so=$('vs').value;rest.forEach(i=>fl[M.get(i).f]=(fl[M.get(i).f]||0)+1);
$('vb').textContent=`Du kan bruke ${f1(left)} mill.${rest.length<N-1?` på ${N-rest.length} spelarar`:''}`.replace(' -',' −');
const why=p=>cfg.out.includes(p.id)?'Trekt':n===3&&p.id===NOC?'Kan ikkje vere kaptein':(fl[p.f]||0)>=MAXF?`Maks ${MAXF} frå ${land(p.f)}`:p.pr>left?'For dyr':'';
const a=P.filter(p=>!draft.p.includes(p.id)&&(!q||treff(p,q))&&(so!=='nor'||p.f==='NOR')).map(p=>({p,w:why(p)})).sort((x,y)=>PO[so]?PO[so](y.p.id)-PO[so](x.p.id)||(so==='pl'?y.p.b-x.p.b:y.p.r-x.p.r):!!x.w-!!y.w||(so==='pa'?x.p.pr-y.p.pr:so==='r'?y.p.r-x.p.r:so==='b'?y.p.b-x.p.b:y.p.pr-x.p.pr)||y.p.r+y.p.b-x.p.r-x.p.b);
$('vl').innerHTML=(PO[so]?poNote(so):'')+(a.map(({p,w})=>`<li><button data-p="${p.id}" ${w?'disabled':''}>${pcs('d'+(n===3?'k':kind(p)))}<span><b>${esc(p.n)}</b><small class="num">${w?`<em>${w}</em>${w.startsWith('Maks')?'':' · '+land(p.f)}`:`${land(p.f)} · ${PO[so]?poInfo(p,so):`H ${p.r} · L ${p.b}`}`}</small></span>${PO[so]?poTal(p,so):`<b class="num">${f1(p.pr)}</b>`}</button><button class="ib" data-i="${p.id}" aria-label="Poeng dag for dag for ${esc(p.n)}"></button></li>`).join('')||'<li class="soft" style="padding:16px 4px">Ingen spelarar passar søket.</li>')}
$('vl').onclick=e=>{const ib=e.target.closest('.ib');if(ib){visSp(ib.dataset.i,'');return}const i=e.target.closest('button')?.dataset.p;if(!i)return;const n=plass;$('vdlg').close();edit(()=>{draft.s[n]=i});document.querySelector(`[data-v="${i}"]`)?.focus({preventScroll:true})};
$('vq').oninput=$('vs').onchange=()=>{rVelg();$('vl').scrollTop=0};$('vx').onclick=()=>$('vdlg').close();$('vdlg').onclick=e=>{if(e.target===$('vdlg'))$('vdlg').close()};
document.addEventListener('click',e=>{if(sel&&!e.composedPath().includes($('board'))){sel=null;rBoard()}});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&sel){sel=null;rBoard()}});
$('list').onclick=e=>{const nb=e.target.closest('.snm');if(nb){visSp(nb.dataset.i,'mark');return}const i=e.target.closest('button')?.dataset.t;if(i){edit(()=>draft.p.includes(i)?taUt(i):leggTil(i));document.querySelector(`[data-t="${i}"]`)?.focus({preventScroll:true})}};
$('q').oninput=$('so').onchange=$('fi').onchange=rList;
$('rnd').onclick=()=>edit(()=>{const p=rnd();draft.s=lay({p,c:defC(p)}).s});$('clr').onclick=()=>edit(()=>draft.s=Array(N).fill(null));
$('undo').onclick=()=>{if(hist.length){draft=JSON.parse(hist.pop());dirty=true;keep();rLag()}};
$('trip').onchange=e=>{const v=e.target.checked;edit(()=>draft.x=v)};for(const i of ['tn','mn'])$(i).oninput=()=>{dirty=true;keep()};
$('save').onclick=save;let manuell=false;async function hentAlt(){if(busy||manuell)return;manuell=true;const k=siste();if(k)for(const r of Object.values(live))if(r.k===DAYS[k].k)r.c=0,r.u=0;fellesAt=0;for(let i=0;i<6;i++){const p=poll(true);rIdag();await p;const kk=DAYS[k]?.k;if(liveInfo.err||!Object.values(live).some(r=>r.k===kk&&r.f&&!r.c))break}manuell=false;rIdag();sync(true)}
$('idst').lastChild.onclick=hentAlt;
$('opp').onclick=()=>{sync(true);poll(true)};
const TABS=['lag','tabell','notter','regler','konto','personvern','admin'];
function page(){let h=location.hash.slice(1);if(!TABS.includes(h)||(h==='admin'&&!isAdm))h='lag';for(const s of TABS)$('p-'+s).hidden=s!==h;$('om').hidden=h!=='lag'&&h!=='regler';document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));if(h==='tabell')sync();if(h==='notter')rNott();document.body.classList.toggle('under',h!=='lag');document.title=({tabell:'Tabell · ',notter:'Julenøtter · ',regler:'Reglar · ',konto:'Konto · ',personvern:'Personvern · ',admin:'Arrangør · '}[h]||'')+'Romjuls Sjakkfantasy';rStart()}
addEventListener('hashchange',()=>{page();scrollTo(0,0)});
document.querySelectorAll('nav [data-i]').forEach(e=>e.innerHTML=pcs('w'+e.dataset.i));
$('prog').innerHTML=D5.map(k=>`<div class="day"><b>${DAYS[k].d}</b><div><b>${DAYS[k].l}</b><br><span class="soft">${DAYS[k].s}</span></div></div>`).join('');
document.querySelectorAll('.kontakt').forEach(e=>e.textContent=C.kontakt||'arrangøren');
/* Julenøtter */
const NO=window.NOTTER||{fakta:[],notter:[]},TY={tips:'Fantasytips',fakta:'Visste du?',nytt:'Sjakknytt'},HB={p:124,r:142,n:142,b:158,q:166,k:180};
{const d=document.querySelector('#scene defs'),g=document.getElementById('pd').cloneNode(true);g.id='ps';['#6b4a58','#38141f','#160409'].forEach((c,i)=>g.children[i].setAttribute('stop-color',c));d.append(g);for(const k in HB){const s=document.getElementById('w'+k).cloneNode(true);s.id='s'+k;s.firstElementChild.setAttribute('fill','url(#ps)');s.querySelectorAll('[stroke]').forEach(e=>e.setAttribute('stroke','#f3d9de'));s.querySelectorAll('circle[fill]').forEach(e=>e.setAttribute('fill','#f3d9de'));d.append(s)}}
const brikke=c=>{const k=c.toLowerCase(),x=HB[k];return`<svg viewBox="${-x/2} ${8-x} ${x} ${x}" aria-hidden="true"><use href="#${c===k?'s':'w'}${k}"/></svg>`};
const NAMN={p:'bonde',r:'tårn',n:'springar',b:'løpar',q:'dronning',k:'konge'};
function brett(f,snu,fr,ti){const b=[];f.split('/').forEach((r,y)=>{let x=0;for(const c of r)if(/\d/.test(c))x+=+c;else b[(7-y)*8+x++]=c});let o='',ord=[];b.forEach((c,i)=>ord.push(`${c===c.toLowerCase()?'svart':'kvit'} ${NAMN[c.toLowerCase()]} ${'abcdefgh'[i%8]}${(i>>3)+1}`));
for(let v=0;v<64;v++){const y=snu?v>>3:7-(v>>3),x=snu?7-v%8:v%8,i=y*8+x;o+=`<i class="${(x+y)%2?'l':'m'}${i===fr?' fr':i===ti?' ti':''}">${v%8===0?`<em class="a">${y+1}</em>`:''}${v>55?`<em class="b">${'abcdefgh'[x]}</em>`:''}${b[i]?brikke(b[i]):''}</i>`}
return`<div class="brt" role="img" aria-label="Sjakkbrett: ${ord.filter(Boolean).join(', ')}">${o}</div>`}
let svar=LS.get('notter',{}),nr=0,spel=0,nStart=false;const nid=n=>n.o,rett=()=>NO.notter.filter(n=>svar[nid(n)]===n.r).length;
function vis(i){nr=i;spel++;rNott()}
function rNott(){if(!NO.notter.length)return;if(!nStart){nStart=true;const u=NO.notter.findIndex(n=>svar[nid(n)]==null);nr=u<0?0:u}
const n=NO.notter[nr],s=svar[nid(n)],f=s!=null,ok=s===n.r,sv=Object.keys(svar).filter(k=>NO.notter.some(n=>nid(n)===k)).length,sl=n.s?.[n.s.length-1],A=NO.notter.length;
$('nott').innerHTML=`<div class="nb ${n.b?'br':'utan'}">${n.b?`<div id="nbr">${f&&sl?brett(sl[0],n.h,sl[1],sl[2]):brett(n.b,n.h)}</div>`:''}<div><p class="nt num">Nøtt ${nr+1} av ${A} · ${rett()} rette${n.s?` · ${n.h?'svart':'kvit'} trekkjer`:''}</p><h3 id="nh" tabindex="-1" style="outline:0">${esc(n.o)}</h3><p>${esc(n.q)}</p>
<div class="vl">${n.v.map((v,i)=>`<button data-s="${i}" ${f?'disabled':''} class="${f?(i===n.r?'ja':i===s?'nei':''):''}">${esc(v)}</button>`).join('')}</div>
<div role="status">${f?`<div class="sv"><b>${ok?'Heilt rett!':'Ikkje denne gongen.'}</b>${esc(n.f)}</div>`:''}</div>
<div class="acts"><button data-n="-1" ${nr?'':'disabled'}>Førre</button><button data-n="1" class="${f?'go':''}" ${nr<A-1?'':'disabled'}>Neste nøtt</button>${f&&n.s?'<button data-n="0">Spel av</button>':''}</div>
<div class="pk" aria-label="Alle nøttene">${NO.notter.map((x,i)=>{const q=svar[nid(x)];return`<button class="num ${q==null?'':q===x.r?'ja':'nei'}" data-g="${i}" ${i===nr?'aria-current="true"':''} aria-label="Nøtt ${i+1}${q==null?'':q===x.r?', rett':', feil'}">${i+1}</button>`}).join('')}</div>
${sv===A?`<div class="sv" style="margin-top:16px"><b>Du klarte ${rett()} av ${A}!</b>${rett()===A?'Imponerande. Alle rette!':rett()>=A*.7?'Sterkt levert.':'Godt forsøk. Prøv gjerne ein gong til.'}<div class="acts"><button class="go" data-k="1">Utfordre ein ven</button><button data-k="0">Start på nytt</button></div></div>`:''}</div></div>`}
async function spelAv(n){const id=++spel,el=()=>$('nbr'),ro=matchMedia('(prefers-reduced-motion:reduce)').matches;if(!n.s||!el())return;el().innerHTML=brett(n.b,n.h);for(const [f,a,b] of n.s){await pause(ro?0:750);if(id!==spel||!el())return;el().innerHTML=brett(f,n.h,a,b)}}
$('nott').onclick=async e=>{const b=e.target.closest('button'),d=b?.dataset;if(!d)return;const n=NO.notter[nr];if(d.s!=null){svar[nid(n)]=+d.s;LS.set('notter',svar);rNott();if(n.s)spelAv(n)}else if(d.n==='0')spelAv(n);else if(d.n||d.g){vis(d.g?+d.g:nr+ +d.n);$('nh').focus({preventScroll:true});const t=$('nott').getBoundingClientRect().top;if(t<0)scrollBy(0,t-70)}
else if(d.k==='0'){svar={};LS.set('notter',svar);vis(0)}else if(d.k){const t=`Eg klarte ${rett()} av ${NO.notter.length} julenøtter i Romjuls Sjakkfantasy. Klarer du fleire? https://imlandoy.github.io/romjulsfantasy/#notter`;try{if(navigator.share&&(ios||andr))await navigator.share({text:t});else{await navigator.clipboard.writeText(t);b.textContent='Kopiert, lim inn til ein ven'}}catch(x){}}};
let ff='';function rFakta(){$('nfl').innerHTML=[['','Alt'],['fakta','Fun facts'],['tips','Fantasytips'],['nytt','Sjakknytt']].map(([k,t])=>`<button data-f="${k}" aria-pressed="${ff===k}">${t}</button>`).join('');$('fk').innerHTML=NO.fakta.filter(x=>!ff||x.t===ff).map(x=>`<article class="${esc(x.t)}"><small>${TY[x.t]||''}</small><h3>${esc(x.o)}</h3><p>${esc(x.x)}</p>${/^https:\/\//.test(x.u||'')?`<a href="${esc(x.u)}" target="_blank" rel="noopener">Kjelde: ${esc(x.k)}</a>`:''}</article>`).join('')}
$('nfl').onclick=e=>{const b=e.target.closest('button');if(b){ff=b.dataset.f;rFakta()}};rFakta();
let ti=LS.get('tipsnr',-1);function nyttTips(){if(!NO.fakta.length){$('tips').hidden=true;return}ti=(ti+1)%NO.fakta.length;LS.set('tipsnr',ti);const x=NO.fakta[ti];$('tips').innerHTML=`<small>${TY[x.t]}</small><b>${esc(x.o)}</b><u>Les meir og løys julenøtter</u>`}
nyttTips();if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(!document.hidden&&!$('p-lag').hidden&&!$('tips').matches(':hover,:focus'))nyttTips()},12e3);
/* Kom i gang: konto, stadfest, lagre */
let authKlar=!LS.get('harkonto',0);
const steg=()=>!F||ventar()||!openDay()?0:!user?1:!uid?2:!Object.keys(own?.d||{}).length?3:4;
const tilKonto=m=>{if(m){mode=m;rKonto()}location.hash='#konto'},tilBrett=()=>{visn='oppsett';rIdag();if(location.hash&&location.hash!=='#lag')location.hash='#lag';setTimeout(()=>document.querySelector('.meter').scrollIntoView({behavior:'smooth',block:'start'}),60)};
let sisteSteg='';
function rStart(){const s=steg(),side=TABS.find(t=>!$('p-'+t).hidden),lag=side==='lag',ny=s>0&&s<4;document.body.classList.toggle('ny',ny&&lag);
$('cta').hidden=!ny;$('cta').textContent=['','Lag konto og bli med','Stadfest e-posten din','Set opp laget ditt'][s]||'';
const fv=lag&&visNo()!=='idag'&&(((s===1||s===2)&&scrollY>520)||(uid&&openDay()&&(dirty||s===3)));$('fast').hidden=!fv;document.body.classList.toggle('med-fast',!!fv);if(fv){const n=N-draft.p.length;$('fastb').textContent=s===1?'Lag konto for å vere med':s===2?'Stadfest e-posten for å vere med':n?`Vel ${n} ${n===1?'spelar':'spelarar'} til`:'Lagre laget'}
const vis=ny&&side!=='konto'&&side!=='personvern'&&side!=='admin';$('stg').hidden=!vis;if(!vis){sisteSteg='';return}const key=s+(user?.email||'');if(key===sisteSteg)return;sisteSteg=key;
const L=[['Lag konto','Gratis. Du treng berre e-post og eit passord.','<button data-a="ny">Lag konto</button><button data-a="inn">Eg har konto</button>'],['Stadfest e-posten',s===2?`Trykk på lenka vi sende til ${esc(user.email)}. Sjekk søppelposten!`:'Trykk på lenka du får på e-post. Ho hamnar ofte i søppelposten.','<button data-a="ver">Eg har stadfesta</button><button data-a="igjen">Send på nytt</button>'],['Vel laget og lagre','Sju spelarar og ein kaptein. Hugs å trykkje «Lagre laget».','<button data-a="lag">Set opp laget</button>']];
$('stg').innerHTML=`<div><h2 id="sth">${s===1?'Slik blir du med':s===2?'Nesten framme!':'Siste steg!'}</h2><ol>${L.map(([t,x,k],i)=>{const c=i+1<s?'ferdig':i+1===s?'no':'seinare';return`<li class="${c}"><i>${i+1<s?'✓':i+1}</i><b>${t}</b><span>${x}</span>${i+1===s?`<div class="kn">${k}</div>`:''}</li>`}).join('')}</ol><p id="stm" role="status" style="font-weight:700;margin-top:10px"></p></div>`}
$('stg').onclick=async e=>{const a=e.target.closest('button')?.dataset.a;if(!a)return;if(a==='ny'||a==='inn')tilKonto(a);else if(a==='lag')tilBrett();else if(a==='igjen'){try{await mailVer();$('stm').textContent='Vi har sendt ein ny e-post.'}catch(x){$('stm').textContent=ERR[x.code]||'Noko gjekk gale. Prøv igjen.'}}else{$('stm').textContent='Sjekkar …';await checkVer();if(!uid&&$('stm'))$('stm').textContent='E-posten er ikkje stadfesta enno. Trykk på lenka i e-posten først.'}};
let nede=false;addEventListener('scroll',()=>{const n=scrollY>520;if(n!==nede){nede=n;rStart()}},{passive:true});
$('cta').onclick=()=>{const s=steg();s===1?tilKonto('ny'):s===2?tilKonto():tilBrett()};
$('fastb').onclick=()=>{const s=steg();if(s===1){if(!isSug)keep();tilKonto('ny')}else if(s===2)tilKonto();else if(draft.p.length<N)tilBrett();else{save().then(()=>{if(dirty)$('msg').scrollIntoView({behavior:'smooth',block:'center'})})}};
/* Ventar på stadfesting: sjekk av seg sjølv */
setInterval(()=>{if(user&&!uid&&!document.hidden)checkVer(true)},5e3);document.addEventListener('visibilitychange',()=>{if(user&&!uid&&!document.hidden)checkVer(true)});
if(/[?&]stadfesta=1/.test(location.search)){history.replaceState(null,'',location.pathname+'#konto');setTimeout(()=>{if(!user){mode='inn';rKonto();kay('E-posten er stadfesta! Logg inn her, eller gå tilbake dit du laga kontoen.')}},1800)}
let lastOpen=-1;
/* Etter siste frist: tel ned til semifinale og finale, og vis vinnaren av ligaen til slutt */
function sluttUr(){const z=x=>String(x).padStart(2,'0'),n=Date.now(),d5=dl(5),neste=[[d5+162e5,'Semifinale kl. 16.30'],[d5+225e5,'Finale kl. 18.15']].find(([t])=>t>n);
if(neste){const s=Math.floor((neste[0]-n)/1e3);$('clockl').textContent=neste[1];ur([[Math.floor(s/3600),'timar'],[z(Math.floor(s%3600/60)),'min'],[z(s%60),'sek']]);return}
const v=auto.b?.ok&&auto.r?.ok&&rekkje[0]&&teams[rekkje[0].i];if(v){$('clockl').textContent='Vinnar av ligaen';ur([[v.n,brk(rekkje[0].i).sum+' poeng']]);$('clock').classList.add('vinn')}else{$('clockl').textContent=n<d5+32e6?'Finalen i lynsjakk':'VM i lynsjakk';ur([[n<d5+32e6?'Blir spelt no':'Ventar på resultat','bonusen kjem til slutt']]);$('clock').classList.add('vinn')}}
function tick(){const k=openDay();if(k!==lastOpen){const f=lastOpen!==-1;lastOpen=k;rAll();if(f){dirty=dirty&&!!k;setTimeout(()=>{sync(true);poll()},4e3)}}if(!k){sluttUr();return}const s=Math.max(0,Math.floor((dl(k)-Date.now())/1e3)),z=x=>String(x).padStart(2,'0');$('clockl').textContent=`Frist ${DAYS[k].d} kl. 12.00`;ur([[Math.floor(s/86400),'dagar'],[z(Math.floor(s%86400/3600)),'timar'],[z(Math.floor(s%3600/60)),'min'],[z(s%60),'sek']])}
function ur(a){const e=$('clock');if(e.children.length!==a.length)e.innerHTML=a.map(()=>'<span><b></b><em style="font-style:normal"></em></span>').join('');a.forEach(([v,t],i)=>{const c=e.children[i];c.firstChild.textContent=v;c.lastChild.textContent=t})}
{const sky=document.querySelector('.sky');if(matchMedia('(hover:hover)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches)sky.addEventListener('pointermove',e=>sky.style.setProperty('--px',(.5-e.clientX/innerWidth)*2));
sky.addEventListener('click',e=>{const p=e.target.closest('.pc');if(!p)return;p.classList.remove('opp');p.getBoundingClientRect();p.classList.add('opp')});sky.addEventListener('animationend',e=>{if(e.animationName==='opp')e.target.classList.remove('opp')})}
/* Fjern e-post som nettlesaren sjølv har fylt inn i søkjefelta */
for(const t of [300,1000,2500])setTimeout(()=>{for(const i of ['q','vq'])if($(i).value.includes('@')){$(i).value='';rList()}},t);
function rAll(){loadMine();rLag();rTab();rStart();iBar();if(isAdm&&!adm.dirty){loadAdm();rAdm()}}
{const q=LS.get('draft',null);if(q&&dcl(q.draft)){draft=dcl(q.draft);isSug=false;$('tn').value=q.n||'';$('mn').value=q.m||'';}}
if(!authKlar&&C.firebase?.apiKey){own=LS.get('meg',null);teams=lager();const i=LS.get('megid',null);if(own&&i)teams[i]=own}
page();tick();setInterval(tick,1000);rKonto();poll();let pn2=0;setInterval(()=>{if(++pn2%2===0||liveInfo.on?.length)poll()},3e4);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){poll();checkVer(true);if(!$('p-tabell').hidden)sync()}});

/* Firebase */
if(C.firebase?.apiKey&&!/LIM/.test(C.firebase.apiKey)){const V='https://www.gstatic.com/firebasejs/10.14.1/';
try{const [a,b,c]=await Promise.all(['firebase-app.js','firebase-auth.js','firebase-firestore.js'].map(f=>import(V+f)));const ap=a.initializeApp(C.firebase);F={...b,...c,auth:b.getAuth(ap),db:c.getFirestore(ap)};F.auth.languageCode='no';rKonto();felles();
F.onSnapshot(F.collection(F.db,'results'),s=>{results={};s.forEach(d=>{const k=+d.id.slice(1);if(DAYS[k])results[k]=d.data()});rAll()},()=>{});
F.onSnapshot(F.doc(F.db,'config','main'),s=>{const d=s.exists()?s.data():{},o=cfg.src;cfg={out:Array.isArray(d.out)?d.out:[],src:d.src||''};if(o!==cfg.src){tours=null;poll()}rAll()},()=>{});
F.onAuthStateChanged(F.auth,async u=>{user=u;authKlar=true;if(!u){LS.del('harkonto');leave();return}rKonto();rLag();rStart();if(u.emailVerified)try{await enter()}catch(e){innFeil=true;rLag();rKonto();kay('Fekk ikkje henta laget ditt. Sjekk nettsambandet og last sida på nytt.')}else{rLag()}})}
catch(e){innFeil=true;rLag();rKonto();$('k-off').hidden=false;$('k-off').textContent='Får ikkje kontakt med innlogginga. Sjekk nettsambandet og last sida på nytt.'}}
