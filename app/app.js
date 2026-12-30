{
const $=(q,r=document)=>r.querySelector(q),esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
/* ---------- dates (always local) ---------- */
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const day=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d,12)},plus=(s,n)=>{const d=day(s);d.setDate(d.getDate()+n);return iso(d)};
const today=()=>iso(new Date()),gapDays=(a,b)=>Math.round((day(b)-day(a))/864e5),nice=s=>day(s).toLocaleDateString('en-GB',{day:'numeric',month:'short'});
/* ---------- saved state ---------- */
const KEY='margin-v1';
let S={done:{},srs:{},days:{},started:'',target:'2027-03-31',time:'19:00',off:[0],rem:false,tab:'today',look:'econ',essay:'econ',mode:'read',txt:{},show:{},marks:{econ:50,biz:50},goal:'B',log:[],split:'mix',week:{1:'econ',2:'biz',3:'econ',4:'econ',5:'biz',6:'econ',0:'econ'},pick:null};
try{S={...S,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
S.tab='home';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const VERSION='1.3',WEB=/\/app\/(index\.html)?$/.test(location.pathname)&&location.protocol.startsWith('http')&&'serviceWorker'in navigator&&!window.Native?.on;
let ui={on:null,skill:null,msg:''},P=null;
/* ---------- topics and the daily order ---------- */
const T={};ECON.forEach(t=>T[t[0]]={s:'econ',t});BIZ.forEach(t=>T[t[0]]={s:'biz',t});
const OE='ext pol cost rev pc mono olig mult phil mac lab wage exch bop gro une eff gf obj grow bank int equ dev aid char glob util ind'.split(' ').map(x=>'e-'+x);
const OB='ans acc rat inv tools org lead mst mkt hrm ops cpa fin plan loc qual com pol soc'.split(' ').map(x=>'b-'+x);
const ORDER=[];{let e=0,b=0;while(e<OE.length||b<OB.length){if(b>=OB.length||(e<OE.length&&e/OE.length<=b/OB.length))ORDER.push(OE[e++]);else ORDER.push(OB[b++])}}
const NAME={econ:'Economics',biz:'Business'},UNIT={econ:{7:'Markets and firms',8:'Government and markets',9:'The economy',10:'Running the economy',11:'The world economy'},biz:{6:'The world outside and strategy',7:'People',8:'Marketing',9:'Operations',10:'Finance'}};
const left=()=>ORDER.filter(i=>!S.done[i]),doneToday=()=>ORDER.filter(i=>S.done[i]===today()).length;
const studyDays=(a,b)=>{let n=0;for(let d=a;d<b;d=plus(d,1))if(!S.off.includes(day(d).getDay()))n++;return n};
/* the last 4 weeks are kept for past papers */
const papersFrom=()=>plus(S.target,-28);
/* which subject a day belongs to: today's own choice first, then the timetable, else null for a mix */
const other=s=>s==='econ'?'biz':'econ',leftOf=s=>left().filter(i=>T[i].s===s);
const subjOn=d=>{let s=S.pick&&S.pick.d===d?S.pick.s:S.split==='days'?S.week[day(d).getDay()]:null;return s&&!leftOf(s).length&&leftOf(other(s)).length?other(s):s};
const nextId=()=>{const s=subjOn(today());return(s&&leftOf(s)[0])||left()[0]};
const daysOf=s=>{let n=0;for(let d=today();d<papersFrom();d=plus(d,1)){const w=day(d).getDay();if(!S.off.includes(w)&&S.week[w]===s)n++}return n};
const need=s=>{const rest=leftOf(s).length+ORDER.filter(i=>T[i].s===s&&S.done[i]===today()).length;return rest?Math.min(6,Math.max(1,Math.ceil(rest/Math.max(1,daysOf(s))))):1};
const perDay=()=>S.split==='days'&&left().length?need(subjOn(today())):mixDay();
const mixDay=()=>{const rest=left().length+doneToday();return rest?Math.min(6,Math.max(1,Math.ceil(rest/Math.max(1,studyDays(today(),papersFrom()))))):0};
const due=()=>Object.keys(S.srs).filter(k=>S.srs[k].d<=today()&&T[k.split(':')[0]]);
const STEP=[1,3,7,14,30];
const now=()=>{const l=left(),quota=perDay(),n=doneToday();return{id:n>=quota?null:nextId(),quota,n,due:due(),all:!l.length}};
/* the next topics with the day each one falls on */
const coming=k=>{const n=now(),pool=left(),out=[],take=(d,s)=>{const i=pool.findIndex(x=>!s||T[x].s===s),id=pool.splice(i<0?0:i,1)[0];if(id)out.push([id,d])};
 if(n.id){pool.splice(pool.indexOf(n.id),1);for(let j=n.n+1;j<n.quota;j++)take(today(),subjOn(today()))}
 for(let d=plus(today(),1),g=0;out.length<k&&pool.length&&g<60;d=plus(d,1),g++){if(S.off.includes(day(d).getDay()))continue;const s=subjOn(d);for(let j=0;j<(S.split==='days'?need(s):n.quota);j++)take(d,s)}return out.slice(0,k)};
const when=d=>{const g=gapDays(today(),d);return g===0?'Today':g===1?'Tomorrow':day(d).toLocaleDateString('en-GB',{weekday:'long'})};
/* ---------- drawings ---------- */
const I={home:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l9 8h-2.500v9.500h-5V14h-3v6.500h-5V11H3z"/></svg>',how:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M8 8.500a4 4 0 117 2.600c-1.500 1.400-3 1.900-3 3.900M12 20v.01"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 today:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 2L5 13.5h6L9.8 22 19 10h-6.2z"/></svg>',topics:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="8" height="8" rx="2.5"/><rect x="13" y="3" width="8" height="8" rx="2.5"/><rect x="3" y="13" width="8" height="8" rx="2.5"/><rect x="13" y="13" width="8" height="8" rx="2.5"/></svg>',
 answers:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 20l1.2-4.6L16 4.6a2.4 2.4 0 013.4 3.4L8.6 18.8z"/></svg>',plan:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 2h2.6v2H20l-3 4.5L20 13H7.600v9H5z"/></svg>',
 graph:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M4 4v16h16M8 7l10 9M8 16l10-9"/></svg>'};
/* Red has three moods: ready, stern, proud */
const pen=m=>`<svg class="penin" viewBox="0 0 90 150" aria-hidden="true"><path d="M27 12h36a9 9 0 019 9v72H18V21a9 9 0 019-9z" fill="#ff4b5c"/><path d="M60 12h3a9 9 0 019 9v72H60z" fill="#d92f42"/><rect x="18" y="20" width="54" height="9" fill="#15132e"/><path d="M18 93h54L55 128H35z" fill="#ffe3c4"/><path d="M60 93h12L55 128h-6z" fill="#efc79d"/><path d="M38 128h14l-7 15z" fill="#15132e"/>
 <g class="eyes" style="transform-origin:45px 56px"><ellipse cx="34" cy="56" rx="8.500" ry="${m==='proud'?9:10}" fill="#fff"/><ellipse cx="56" cy="56" rx="8.500" ry="${m==='proud'?9:10}" fill="#fff"/><circle cx="36" cy="57" r="4.500" fill="#15132e"/><circle cx="54" cy="57" r="4.500" fill="#15132e"/></g>
 ${m==='stern'?'<path d="M24 42l17 5M66 42l-17 5" stroke="#15132e" stroke-width="4.500" stroke-linecap="round"/><path d="M37 79q8-6 16 0" stroke="#15132e" stroke-width="4" fill="none" stroke-linecap="round"/>':m==='proud'?'<path d="M26 42q8-6 14-2M50 40q6-4 14 2" stroke="#15132e" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M33 72q12 16 24 0z" fill="#15132e"/>':'<path d="M37 76q8 7 16 0" stroke="#15132e" stroke-width="4" fill="none" stroke-linecap="round"/>'}</svg>`;
const red=(m,t)=>`<div class="red">${pen(m)}<p class="bub">${t}</p></div>`;
/* ---------- screens ---------- */
const V={};
V.home=()=>{const n=now(),id=n.id||nextId(),s=id?T[id].s:'econ',d=Math.max(0,gapDays(today(),S.target)),h=new Date().getHours(),fresh=!Object.keys(S.days).length,done=ORDER.length-left().length;document.body.className=s;
 const say=fresh?'Hi, I’m Red. I pick the topic, you turn up. New here? Read how it works first.':n.all?'Every topic learned. Now it’s all past papers.':!n.id?'You’re done for today. I’m impressed.':h<12?'Good morning. Get it done early and forget about it.':h<18?'Good afternoon. Ten minutes, then you’re free.':'Good evening. Ten minutes, then you’re free.';
 const btn=n.all?['Log a past paper','goplan']:n.id?['Start studying','learn']:['Do one more','extra'],both2=leftOf('econ').length&&leftOf('biz').length;
 return `<header class="top home front"><div class="split"><b>Margin</b><b>${d} days left</b></div>${red(n.id||fresh?'ready':'proud',say)}<h1>${n.all?'Practise under the clock':n.id?'Let’s study':'Done for today'}</h1>
 ${both2?`<div class="ask"><b id="sj">What do you want to study today?</b><div class="seg" role="group" aria-labelledby="sj">${['econ','biz'].map(x=>`<button data-a="subj" data-v="${x}" aria-pressed="${x===s}">${NAME[x]}</button>`).join('')}</div></div>`:''}
 <div class="hero only-wide">${pen(n.id||fresh?'ready':'proud')}</div>
 <button class="go full" data-a="${btn[1]}">${btn[0]}</button>${id?`<p class="up">${n.id?'Up now':'Next'}: ${T[id].t[1]}</p>`:''}</header>
 <div class="sheet"><section><div class="tiles">
 <button class="t1" data-a="how">${I.how}<b>How to use Margin</b><span>Six quick cards</span></button>
 ${n.due.length?`<button class="t2" data-a="review">${I.today}<b>Quick questions</b><span>${n.due.length} waiting for you</span></button>`:`<button class="t2" data-a="tab" data-v="topics">${I.topics}<b>All topics</b><span>${left().length} left to learn</span></button>`}
 <button class="t3" data-a="tab" data-v="answers">${I.answers}<b>Sample answers</b><span>See what full marks need</span></button>
 <button class="t4" data-a="gosplit">${I.plan}<b>My study days</b><span>${S.split==='days'?'Your own timetable':'Both subjects mixed'}</span></button></div></section>
 <section><h2>${done} of ${ORDER.length} topics learned</h2><div class="meter tint"><i style="width:${done/ORDER.length*100}%"></i></div>${weekRow()}</section></div>`};
const weekRow=()=>{const t=today(),mon=plus(t,-((day(t).getDay()+6)%7));return `<div class="week">${['M','T','W','T','F','S','S'].map((n,i)=>{const d=plus(mon,i),h=S.days[d];return `<span class="${h?'hit':''} ${d===t?'now':''}"><i>${h?I.check:''}</i>${n}</span>`}).join('')}</div>`};
V.today=()=>{const n=now(),d=Math.max(0,gapDays(today(),S.target)),id=n.id||nextId(),t=id&&T[id].t,hour=new Date().getHours();
 let mood='ready',say,h,btn,sub='';
 const y=plus(today(),-1),missed=Object.keys(S.days).length&&!S.days[y]&&!S.off.includes(day(y).getDay());
 if(n.all){h='Past paper time';say='No more new topics. Now we practise under the clock.';btn=['Log a paper','goplan'];sub='Do one paper, mark it with the official mark scheme, then write down your score.'}
 else if(n.id){h=t[1];sub=n.quota>1?`Topic ${n.n+1} of ${n.quota} today. About 10 minutes each.`:'About 10 minutes, then you’re free.';btn=[n.n?'Next topic':'Start','learn'];
  if(missed){mood='stern';say='You skipped yesterday. No speech. Just start this one.'}else if(hour>=21){mood='stern';say='It’s getting late. Ten minutes and today still counts.'}else say=S.days[today()]?'You’re already moving. One more.':'You don’t need to feel like it. You only need to start.'}
 else{mood='proud';h='Done for today';say='Finished. Close the app, I mean it.';sub='Want to get ahead? You can do tomorrow’s topic now.';btn=['Do one more','extra']}
 document.body.className=n.id||(!n.all&&id)?T[id].s:'econ';
 const g=t&&n.id?t[8]&&GRAPHS[t[8]]?`<div class="hero">${drawGraph(t[8],99,0)}</div>`:`<p class="hero idea">${t[3]}</p>`:n.id?'':`<div class="hero only-wide">${pen('proud')}</div>`;
 const next=coming(4),sw=id&&leftOf(other(T[id].s)).length?other(T[id].s):'';
 return `<header class="top home"><div class="split"><b>${id&&!n.all?NAME[T[id].s]:'Margin'}</b><b>${d} days left</b></div>${red(mood,say)}<h1>${h}</h1>${g}<p style="font-size:18px;font-weight:500">${sub}</p>
 <button class="go full" data-a="${btn[1]}">${btn[0]}</button>${n.id?`<button class="quiet short" data-a="short">I can’t be bothered. Give me 2 minutes</button>`:''}${sw?`<button class="quiet short" data-a="subj" data-v="${sw}">Switch to ${NAME[sw]} today</button>`:''}</header>
 <div class="sheet cols"><div class="stacky"><section>${weekRow()}</section>
 ${n.due.length?`<section><button class="item next" data-a="review"><span class="tick">${n.due.length}</span><span><b>Questions are back</b><small>Answer them before you forget</small></span></button></section>`:''}</div>
 ${next.length?`<section><h2>Coming up</h2><div class="list">${next.map(([i,d])=>row(i,when(d)+', '+NAME[T[i].s])).join('')}</div><button class="quiet" data-a="gosplit">Change which subject on which day</button></section>`:''}</div>`};
const row=(i,note)=>{const t=T[i].t,ok=S.done[i];return `<button class="item ${ok?'ok':''}" data-a="open" data-v="${i}"><span class="tick">${ok?I.check:t[8]&&GRAPHS[t[8]]?I.graph:T[i].s==='econ'?'E':'B'}</span><span><b>${t[1]}</b><small>${ok?'Learned '+nice(ok):note||'Syllabus '+t[2]}</small></span></button>`};
const seg=(k,opts)=>`<div class="seg" role="group">${opts.map(([v,n])=>`<button data-a="set" data-k="${k}" data-v="${v}" aria-pressed="${S[k]===v}">${n}</button>`).join('')}</div>`,both=k=>seg(k,[['econ','Economics'],['biz','Business']]);
V.topics=()=>{const L=S.look==='econ'?ECON:BIZ,n=L.filter(t=>S.done[t[0]]).length;document.body.className=S.look;const u={};L.forEach(t=>(u[parseInt(t[2])]??=[]).push(t[0]));
 return `<header class="top">${both('look')}<h1>${n} of ${L.length} learned</h1><div class="meter"><i style="width:${n/L.length*100}%"></i></div></header><div class="sheet topics">${Object.keys(u).map(k=>`<section><h2>${UNIT[S.look][k]}</h2><div class="list">${u[k].map(row).join('')}</div></section>`).join('')}</div>`};
V.answers=()=>{const k=S.essay,a=ANS[k];document.body.className=k;
 const sent=(x,p,i)=>`<span role="button" tabindex="0" class="s ${x[0]} ${ui.on===p+'-'+i?'on':''} ${ui.skill===x[0]?'keep':''}" data-a="s" data-v="${p}-${i}">${x[1]}</span> `;
 const box=(id,h)=>`<label class="wide" for="${id}">${h}<textarea id="${id}" data-t="1">${esc(S.txt[id]||'')}</textarea></label>`;
 const body=a.paras.map((p,n)=>{const fig=p.fig?`<div style="margin-bottom:22px">${drawGraph('exttax')}</div>`:'';
  if(S.mode==='write'){const id=`w-${k}-${n}`;return `<div style="margin-bottom:26px">${box(id,(n+1)+'. '+p.job)}<button class="quiet" data-a="show" data-v="${id}">${S.show[id]?'Hide the sample':'Compare with the sample'}</button>${S.show[id]?fig+`<p>${p.s.map((x,i)=>sent(x,n,i)).join('')}</p>`:''}</div>`}
  let h=fig,buf='';p.s.forEach((x,i)=>{const id=`g-${k}-${n}-${i}`;if(S.mode==='gaps'&&x[3]&&!S.show[id]){if(buf){h+=`<p>${buf}</p>`;buf=''}h+=`<div style="margin-bottom:18px">${box(id,x[3])}<button class="quiet" data-a="show" data-v="${id}">Show the sample sentence</button></div>`}else buf+=sent(x,n,i)});return h+(buf?`<p>${buf}</p>`:'')}).join('');
 const note=ui.on&&a.paras[ui.on.split('-')[0]].s[ui.on.split('-')[1]][2];
 return `<header class="top">${both('essay')}<h1 style="font-size:clamp(26px,7.4vw,34px);line-height:1.1">${a.q}</h1></header><div class="sheet ans">
 <section class="ctl">${a.case?`<p>${a.case}</p>`:''}${seg('mode',[['read','Read'],['gaps','Fill gaps'],['write','Write it']])}<p class="soft">${{read:'Tap any sentence. Red tells you why it earns marks.',gaps:'Write the missing sentences in your own words.',write:'Only the job of each paragraph is left. Write, then compare.'}[S.mode]}</p>
 ${S.mode!=='write'?`<div class="row" style="gap:8px">${[...a.keys].map(c=>`<button class="chip ${c}" data-a="skill" data-v="${c}" aria-pressed="${ui.skill===c}">${SK[c]}</button>`).join('')}</div>`:''}</section>
 <div class="essay ${ui.skill&&S.mode!=='write'?'dim':''}">${body}</div>
 <section class="shape"><h2>Use this shape for any 20 mark question</h2><ol style="padding-left:22px;display:grid;gap:6px">${a.recipe.map(r=>`<li>${r}</li>`).join('')}</ol><p class="soft small">${a.split}. This sample was written for the app from Cambridge’s published marking information. No examiner has marked it.</p></section></div>
 ${note?`<div class="pop" role="status">${red('ready',note)}</div>`:''}`};
V.plan=()=>{const d=Math.max(0,gapDays(today(),S.target)),l=left().length,q=perDay(),p=papersFrom(),k=S.look,g=GR[k],R=RE[k],m=S.marks[k],r=g[S.goal].map(v=>Math.max(0,v-m)),al=R.all[S.goal],over=r[0]>=g.max*.98,mid=(r[0]+r[1])/2;document.body.className=k;
 const inPapers=today()>=p||!l,lvl=over?'You would need full marks or more':mid>R.a2[0]+2?'above grade A standard':mid>=R.a2[0]-2?'grade A standard':mid>=R.a2[1]-1?'about grade B standard':mid>=R.a2[2]-1?'about grade C standard':'below grade C standard';
 const bars=k==='econ'?[['Paper 3, multiple choice',{K:47,A:40,E:13}],['Paper 4, data response and essays',{K:33,A:37,E:30}]]:[['Paper 3, decision-making',{K:20,P:27,A:23,E:30}],['Paper 4, strategy',{K:15,P:10,A:40,E:35}]];
 return `<header class="top"><b>Until ${nice(S.target)}</b><div class="num huge">${d}</div><h2>${d===1?'day':'days'} left. ${l?`${l} topics to go${S.split==='days'?'':`, ${q===1?'one':q} a day`}.`:'All topics learned.'}</h2></header><div class="sheet plan">
 <section><h2>Your ${d>21?'three months':'plan'}</h2><div class="phase"><div class="${inPapers?'':'here'}"><h3>Learn every topic</h3>Now to ${nice(p)}. Short lessons, and questions that keep coming back.</div><div class="${inPapers?'here':''}"><h3>Past papers</h3>${nice(p)} to ${nice(S.target)}. Timed papers, marked with the official mark scheme.</div></div>
 <label class="wide">Be ready by<br><input id="target" type="date" value="${S.target}" min="${today()}"></label></section>
 <section id="split"><h2>Economics or Business?</h2>${seg('split',[['mix','Mix for me'],['days','I choose the days']])}
 <p>${S.split==='days'?'Tap a day to change it to Economics, Business or a day off.':`You get ${q===1?'one topic':q+' topics'} a day and the subject changes as you go. Economics comes up more because it has ${ECON.length} topics and Business has ${BIZ.length}. Tap a day to take it off.`}</p>
 <div class="days">${[1,2,3,4,5,6,0].map(x=>{const o=S.off.includes(x),w=S.week[x],D=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][x];return S.split==='days'?`<button data-a="turn" data-v="${x}" class="${o?'':w+' hue'}" aria-label="${D}, ${o?'day off':NAME[w]}">${D.slice(0,3)}<small>${o?'Off':w==='econ'?'Econ':'Biz'}</small></button>`:`<button data-a="off" data-v="${x}" aria-label="${D}" aria-pressed="${!o}">${D.slice(0,3)}</button>`}).join('')}</div>
 ${S.split==='days'?['econ','biz'].map(s=>{const c=leftOf(s).length,e=daysOf(s),m=need(s);return !c?`<p>${NAME[s]}: all topics learned.</p>`:!e?`<p class="warn"><b>${NAME[s]} has no day yet. Give it at least one.</b></p>`:`<p><b>${NAME[s]}:</b> ${c} ${c===1?'topic':'topics'} over ${e} ${e===1?'day':'days'}, ${m===1?'one each time':`up to ${m} each time`}.${c>e*6?' That will not fit, so add a day.':''}</p>`}).join(''):''}</section>
 <section><div class="split"><h2>Reminders</h2><button class="switch" role="switch" id="rem" aria-checked="${S.rem}" aria-label="Reminders" data-a="rem"></button></div>
 <p>Red messages you 10 minutes before, at your time, then again 15 and 90 minutes later. It stops once you start.</p>${ui.msg?`<p role="status"><b>${ui.msg}</b></p>`:''}
 <label class="wide">Study time<br><input id="time" type="time" value="${S.time}"></label>${window.Native?.on?`<button class="quiet" data-a="test">Send a test in 10 seconds</button>`:''}</section>
 <section><h2>What you need</h2>${both('look')}<div class="fields"><label>AS mark out of ${g.max}<input id="mark" type="number" inputmode="numeric" min="0" max="${g.max}" value="${m}"></label><label>Target<select id="goal">${['C','B','A','A*'].map(x=>`<option ${x===S.goal?'selected':''}>${x}</option>`).join('')}</select></label></div>
 <h3>${over?'Out of reach if you keep your AS mark':`${r[0]} to ${Math.min(r[1],g.max)} out of ${g.max} in A2, ${lvl}`}</h3><h3>Or ${al[0]} to ${al[1]} out of ${R.tot} if you retake AS and sit all four papers, about ${Math.round((al[0]+al[1])/2/R.tot*100)}%</h3><p class="soft small">Type your real AS mark to make this right for you. Based on Cambridge’s June 2026 boundaries, which change every year.</p></section>
 <section><h2>Where the marks are</h2>${bars.map(b=>`<div class="bar"><b>${b[0]}</b><div>${Object.entries(b[1]).map(([c,v])=>`<span class="${c}" style="width:${v}%">${v}%</span>`).join('')}</div></div>`).join('')}<div class="row" style="gap:8px">${[...ANS[k].keys].map(c=>`<span class="chip ${c}">${SK[c]}</span>`).join('')}</div></section>
 <section id="papers"><h2>Past paper scores</h2><div class="fields"><label>Paper<select id="pname">${PAPERS.map(x=>`<option>${x}</option>`).join('')}</select></label><label>Your mark<input id="pmark" type="number" inputmode="numeric" min="0" max="60"></label></div><button class="go" data-a="log">Save score</button>
 ${S.log.length?`<div class="list">${S.log.map((x,i)=>`<div class="item"><span class="tick">${Math.round(x.m/x.o*100)}%</span><span><b>${x.p}</b><small>${x.m} out of ${x.o}, ${nice(x.d)}</small></span><button class="quiet" data-a="unlog" data-v="${i}">Remove</button></div>`).join('')}</div>`:'<p class="soft">Your first score goes here. A bad one is useful too.</p>'}</section>
 <section id="move"><h2>Phone and laptop</h2><p>Each device keeps its own progress. To match them, copy the code here, send it to your other device and add it there. Nothing gets lost.</p><button class="go" data-a="copy">Copy my progress</button><label class="wide">Code from your other device<textarea id="code" style="min-height:80px" spellcheck="false">${esc(ui.code||'')}</textarea></label><button class="quiet" data-a="load">Add this progress</button>${ui.moved?`<p role="status"><b>${ui.moved}</b></p>`:''}</section>
 <section><h2>Version ${VERSION}</h2>${WEB?`<p>Margin updates itself when you open it online.</p><button class="quiet" data-a="update">Check for an update now</button>${ui.upd?`<p role="status"><b>${ui.upd}</b></p>`:''}`:window.Native?.on?'<p>To update, download the newest file from the page where you got Margin and install it over this one.</p>':''}</section></div>`};
/* ---------- how to use it ---------- */
const HOW=[['Press Start studying','Margin picks the topic for you. It takes about 10 minutes, once a day.',()=>`<div style="width:120px">${pen('ready')}</div>`],
 ['Read one card at a time','Each card has one idea. When a graph appears, draw every line on paper as it shows up. That is how you remember it.',()=>`<div class="hero">${drawGraph('ext',99,0)}</div>`],
 ['Wrong answers are useful','Every lesson ends with three questions. They come back later, just before you would forget them.',()=>`<div class="chips">${['1 day','3 days','7 days','14 days','30 days'].map(x=>`<span>${x}</span>`).join('')}</div>`],
 ['Copy good answers first','In Answers, read a sample and tap a sentence to see why it earns marks. Then fill the gaps. Then write your own.',()=>`<div class="chips big"><span>Read</span><span>Fill gaps</span><span>Write it</span></div>`],
 ['Pick your subjects','Leave both subjects mixed, or choose which days are Economics and which are Business in Plan. You can also switch just for today.',()=>`<div class="chips big"><span>Economics</span><span>Business</span></div>`],
 ['Finish with past papers','The last four weeks are only for past papers. Time yourself, mark it, and save your score in Plan.',()=>`<div class="num huge">4 weeks</div>`]];
/* ---------- lesson player ---------- */
const cards=id=>{const t=T[id].t,c=[{k:'idea'},{k:'tale',i:0},{k:'tale',i:1},{k:'tale',i:2}];if(GRAPHS[t[8]])c.push({k:'graph'});if(t[8]==='ext')c.push({k:'live'});if(t[8]==='ansoff')SCENES.forEach((_,i)=>c.push({k:'ansoff',i}));c.push({k:'learn'});t[7].forEach((_,i)=>c.push({k:'quiz',id,i}));return c};
const begin=(id,mode)=>{S.started=today();save();plan();P={id,mode,i:0,g:1,pick:null,right:0,e:24,t:0};
 P.c=mode==='review'?due().slice(0,12).map(k=>({k:'quiz',id:k.split(':')[0],i:+k.split(':')[1]})):mode==='short'?[{k:'idea'},{k:'tale',i:0},{k:'quiz',id,i:0}]:cards(id);$('#play').hidden=false;document.body.style.overflow='hidden';show()};
const show=still=>{const c=P.c[P.i],id=c?.id||P.id,box=$('#play');box.className=id?T[id].s:P.mode==='how'?'econ':box.className;let b='',f='<button class="go full" data-a="nextcard">Continue</button>';
 if(!c){const more=P.mode==='short'?'Two minutes done, and today counts. Got 8 more in you?':P.mode==='review'?`${P.right} of ${P.c.length} right. The ones you missed come back tomorrow.`:`${P.right} of 3 right. These questions come back tomorrow, so don’t worry about remembering it all.`;
  b=`<div style="width:170px;align-self:center">${pen('proud')}</div><h2 style="text-align:center">${P.mode==='short'?'You showed up':P.mode==='review'?'Memory topped up':'One more topic done'}</h2><p class="tale" style="text-align:center;font-size:21px">${more}</p>`;f=P.mode==='short'?'<button class="go full" data-a="goon">Do the full lesson</button>':'<button class="go full" data-a="close">Finish</button>'}
 else{const t=T[id]?.t;
 if(c.k==='how'){const x=HOW[c.i];b=`${x[2]()}<h2>${x[0]}</h2><p class="tale">${x[1]}</p>`;if(c.i===HOW.length-1)f=`<button class="go full" data-a="howend">${now().id?'Start studying':'Got it'}</button>`}
 if(c.k==='idea')b=`<p class="kick">${NAME[T[id].s]}, syllabus ${t[2]}</p><h2>${t[1]}</h2><p class="tale">${t[3]}</p>`;
 if(c.k==='tale')b=`<div style="width:92px">${pen(['ready','stern','proud'][c.i])}</div><p class="tale">${t[4][c.i]}</p>`;
 if(c.k==='graph'){const G=GRAPHS[t[8]].steps;b=`<div class="pic">${drawGraph(t[8],P.g,P.g-1)}</div><div class="side"><p class="kick only-wide">Line ${P.g} of ${G.length}</p><p class="cap" aria-live="polite">${G[P.g-1][0]}</p></div>`;f=`<button class="go full" data-a="line">${P.g<G.length?'Drawn it. Next line':'Got it'}</button>`}
 if(c.k==='live'){const d=P.t-P.e,m=P.e<2?'No damage, so the market gets it right by itself.':!P.t?'No tax, so the factory makes too much.':Math.abs(d)<=1?'Fixed. The tax equals the damage and the triangle is gone.':d<0?'Better, but still too much is made.':'Too far. Now too little is made. That is government failure.';b=`<div class="pic">${drawGraph('ext',0,99,P)}</div><div class="side"><p class="cap" id="lm" style="min-height:2.8em" aria-live="polite">${m}</p><label>Damage from the smoke<input id="le" type="range" min="0" max="36" value="${P.e}"></label><label>Tax on the factory<input id="lt" type="range" min="0" max="36" value="${P.t}"></label></div>`}
 if(c.k==='ansoff'){const s=SCENES[c.i];b=`<h2 style="font-size:27px">${s[0]}</h2><p class="kick">Which strategy is this?</p><div class="matrix">${CELLS.map((x,j)=>`<button data-a="cell" data-v="${j}" class="${P.pick===null?'':j===s[1]?'yes':j===P.pick?'no':''}">${x[0]}<span>${x[1]}</span></button>`).join('')}</div>${P.pick!==null?`<p class="why" aria-live="polite">${s[2]}</p>`:''}`;if(P.pick===null)f=''}
 if(c.k==='learn')b=`<h2>Learn these</h2><ul class="facts">${t[5].map(x=>`<li>${x}</li>`).join('')}</ul><div><b>Skip these</b><br>${t[6].join('<br>')}</div>`;
 if(c.k==='quiz'){const q=t[7][c.i];b=`${P.mode==='review'?`<p class="kick">${t[1]}</p>`:''}<h2 style="font-size:clamp(25px,7vw,32px)">${q[0]}</h2><div class="opts">${q[1].map((o,j)=>`<button class="opt ${P.pick===null?'':j===q[2]?'yes':j===P.pick?'no':'off'}" data-a="pick" data-v="${j}">${o}${P.pick!==null&&j===q[2]?I.check:P.pick===j?I.x:''}</button>`).join('')}</div>${P.pick!==null?`<p class="why" aria-live="polite">${P.pick===q[2]?'Yes. ':'Not this time. '}${q[3]}</p>`:''}`;if(P.pick===null)f=''}}
 const back=c&&P.i>0&&c.k!=='quiz'&&P.pick===null?'<button class="quiet" data-a="backcard">Back</button>':'';
 box.innerHTML=`<div class="pbar">${P.c.map((_,i)=>`<i class="${i<P.i||(i===P.i&&!!c)?'on':''}"></i>`).join('')}<button data-a="close" aria-label="Close">${I.x}</button></div><div class="card k-${c?c.k:'end'} ${still?'still':''}">${b}</div>${f||back?`<div class="foot">${back}${f}</div>`:''}${c?`<p class="keys">${(c.k==='quiz'||c.k==='ansoff')&&P.pick===null?`Press 1 to ${c.k==='quiz'?3:4} to answer`:'Press Enter to continue'}</p>`:''}`;
 const card=$('.card',box);if(card.scrollHeight>card.clientHeight+2)card.style.justifyContent='flex-start';if(still&&P.pick!==null)$('.why',box)?.scrollIntoView({block:'nearest'});if(!still||P.pick!==null)$('.foot .go',box)?.focus({preventScroll:true})};
const finish=()=>{S.days[today()]=1;if(P.mode==='learn'){S.done[P.id]??=today();T[P.id].t[7].forEach((_,i)=>S.srs[P.id+':'+i]??={s:0,d:plus(today(),1)})}save();plan()};
const close=()=>{P=null;$('#play').hidden=true;document.body.style.overflow='';draw(1)};
/* ---------- reminders (phone app only) ---------- */
const LINES=[['In 10 minutes','Finish what you’re doing and get some water.'],['It’s time','Open the app and read one card. That’s all I’m asking.'],['You haven’t started','Two minutes, right now, and I’ll leave you alone.'],['Last call','Answer one question so today isn’t a zero.']];
let queue=Promise.resolve();
const plan=()=>{if(!window.Native?.on)return;queue=queue.then(async()=>{const list=[],[h,m]=S.time.split(':').map(Number),t0=Date.now(),l=left();if(S.rem)for(let i=0;i<30;i++){const d=plus(today(),i);if(d>S.target||S.off.includes(day(d).getDay())||(i===0&&(S.started===d||S.days[d])))continue;
 [-10,0,15,90].forEach((o,k)=>{const at=day(d);at.setHours(h,m+o,0,0);if(at.getTime()>t0+5000)list.push({id:gapDays('2026-01-01',d)*10+k,title:LINES[k][0],body:(k!==1||!l[0]?'':i===0?T[nextId()].t[1]+'. ':subjOn(d)?NAME[subjOn(d)]+' today. ':'')+LINES[k][1],at})})}
 await Native.set(list)}).catch(e=>{ui.msg='Reminders could not be set: '+(e.message||e);if(S.tab==='plan'&&!P)draw()})};
/* ---------- move progress between devices ---------- */
const pack=()=>'MARGIN1.'+btoa(JSON.stringify({done:S.done,srs:S.srs,days:S.days,log:S.log}));
const PAPERS=['Economics Paper 3','Economics Paper 4','Business Paper 3','Business Paper 4'];
const merge=code=>{const D=/^\d{4}-\d\d-\d\d$/;let x;try{if(!code.startsWith('MARGIN1.'))throw 0;x=JSON.parse(atob(code.slice(8).replace(/\s/g,'')))}catch(e){return 'That code is not complete. Copy it again from the other device.'}
 const before=Object.keys(S.done).length;
 for(const[k,d]of Object.entries(x.done||{}))if(T[k]&&D.test(d)&&(!S.done[k]||d<S.done[k]))S.done[k]=d;
 for(const[k,v]of Object.entries(x.srs||{})){const[i,q]=k.split(':');if(T[i]&&T[i].t[7][q]&&v&&D.test(v.d)&&STEP[v.s]&&(!S.srs[k]||v.d>S.srs[k].d))S.srs[k]={s:v.s,d:v.d}}
 for(const d of Object.keys(x.days||{}))if(D.test(d))S.days[d]=1;
 for(const e of Array.isArray(x.log)?x.log:[])if(e&&PAPERS.includes(e.p)&&Number.isFinite(e.m)&&e.o>0&&D.test(e.d)&&!S.log.some(y=>y.p===e.p&&y.m===e.m&&y.d===e.d))S.log.push({p:e.p,m:e.m,o:+e.o,d:e.d});
 S.log.sort((a,b)=>a.d<b.d?1:-1);const n=Object.keys(S.done).length-before;return n?`Added ${n} ${n===1?'topic':'topics'}.`:'Added. Your topics already matched.'};
/* ---------- run ---------- */
const TABS=[['home','Home'],['today','Today'],['topics','Topics'],['answers','Answers'],['plan','Plan']];
function draw(top){$('#app').innerHTML=V[S.tab]();$('#nav').innerHTML=`<div class="brand">${pen('ready')}<b>Margin</b></div>`+TABS.map(([k,n])=>`<button data-a="tab" data-v="${k}" ${S.tab===k?'aria-current="page"':''}>${I[k]}${n}</button>`).join('');save();if(top)scrollTo(0,0)}
const DO={
 tab(v){S.tab=v;ui.on=ui.skill=null;ui.msg=ui.moved=ui.code='';draw(1)},goplan(){S.tab='plan';draw();$('#papers').scrollIntoView()},
 learn(){begin(now().id||nextId(),'learn')},extra(){begin(nextId(),'learn')},
 subj(v){S.pick={d:today(),s:v};const y=scrollY;draw();scrollTo(0,y);plan()},gosplit(){DO.tab('plan');$('#split').scrollIntoView()},
 how(){P={id:null,mode:'how',i:0,g:1,pick:null,right:0,c:HOW.map((_,i)=>({k:'how',i}))};$('#play').hidden=false;document.body.style.overflow='hidden';show()},howend(){const id=now().id;close();if(id)begin(id,'learn')},
 turn(v){v=+v;if(S.off.includes(v)){S.off=S.off.filter(x=>x!==v);S.week[v]='econ'}else if(S.week[v]==='econ')S.week[v]='biz';else if(S.off.length<6)S.off=[...S.off,v];else S.week[v]='econ';const y=scrollY;draw();scrollTo(0,y);plan()},short(){begin(now().id,'short')},review(){if(due().length)begin(null,'review')},open(v){begin(v,'learn')},
 set(v,b){const y=scrollY;S[b.dataset.k]=v;ui.on=ui.skill=null;draw();scrollTo(0,y);if(b.dataset.k==='split')plan()},s(v){ui.on=ui.on===v?null:v;draw()},skill(v){ui.skill=ui.skill===v?null:v;draw()},show(v){S.show[v]=!S.show[v];draw()},
 nextcard(){P.i++;P.pick=null;P.g=1;if(P.i>=P.c.length)finish();show()},backcard(){P.i--;P.pick=null;P.g=1;show()},line(){const c=T[P.id].t[8];if(P.g<GRAPHS[c].steps.length){P.g++;show(1)}else DO.nextcard()},
 cell(v){if(P.pick===null){P.pick=+v;show(1)}},
 pick(v){if(P.pick!==null)return;const c=P.c[P.i],q=T[c.id].t[7][c.i],ok=+v===q[2],k=c.id+':'+c.i;P.pick=+v;if(ok)P.right++;if(P.mode==='review'){const x=S.srs[k];x.s=ok?Math.min(x.s+1,STEP.length-1):0;x.d=plus(today(),STEP[x.s]);save()}show(1)},
 close(){close()},goon(){const id=P.id;begin(id,'learn')},
 off(v){v=+v;S.off=S.off.includes(v)?S.off.filter(x=>x!==v):S.off.length<6?[...S.off,v]:S.off;const y=scrollY;draw();scrollTo(0,y);plan()},
 async rem(){if(!window.Native?.on){ui.msg='Reminders work in the Android app, not in this browser version.';return draw()}
  if(!S.rem&&!await Native.ask()){ui.msg='Notifications are blocked. Turn them on in your phone’s settings for Margin, then try again.';return draw()}S.rem=!S.rem;ui.msg=S.rem?'On. The next one comes at your study time.':'';draw();plan()},
 async test(){if(!await Native.ask()){ui.msg='Notifications are blocked. Turn them on in your phone’s settings for Margin.';return draw()}await Native.test();ui.msg='Sent. Lock your phone and wait 10 seconds.';draw()},
 log(){const p=$('#pname').value,o=/Economics Paper 3/.test(p)?30:/Business Paper 4/.test(p)?40:60,v=$('#pmark').value;if(v===''||+v<0||+v>o){$('#pmark').focus();$('#pmark').setCustomValidity(`Type a mark from 0 to ${o}`);$('#pmark').reportValidity();return}S.log.unshift({p,m:+v,o,d:today()});S.days[today()]=1;draw();plan()},
 async copy(){const c=pack();let ok=true;try{await navigator.clipboard.writeText(c)}catch(e){ok=false;ui.code=c}ui.moved=ok?'Copied. Send it to your other device, for example in a message to yourself.':'Your code is in the box. Select it all and copy it.';const y=scrollY;draw();scrollTo(0,y)},
 load(){ui.moved=merge($('#code').value.trim());ui.code='';const y=scrollY;draw();scrollTo(0,y);plan()},
 async update(){const say=m=>{ui.upd=m;if(S.tab==='plan'&&!P){const y=scrollY;draw();scrollTo(0,y)}};say('Checking.');try{const r=await fetch('../version.json',{cache:'no-store'});if(!r.ok)throw 0;const v=(await r.json()).version;if(v===VERSION)return say('You have the newest version.');say('Updating to '+v+'.');await(await navigator.serviceWorker.getRegistration())?.update();setTimeout(()=>location.reload(),1500)}catch(e){say('Could not check. Are you online?')}},
 unlog(v){S.log.splice(+v,1);draw()}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)DO[b.dataset.a](b.dataset.v,b)});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('span[data-a]')){e.preventDefault();DO[e.target.dataset.a](e.target.dataset.v)}if(e.ctrlKey||e.metaKey||e.altKey)return;if(P){const box=$('#play'),inp=e.target.matches('input');if(e.key==='Escape')close();else if(!inp&&/^[1-4]$/.test(e.key))box.querySelectorAll('[data-a=pick],[data-a=cell]')[e.key-1]?.click();else if(!inp&&e.key==='ArrowRight')$('.foot .go',box)?.click();else if(!inp&&e.key==='ArrowLeft')$('[data-a=backcard]',box)?.click();else if(e.key==='Enter'&&!e.target.closest('button')&&!e.repeat)$('.foot .go',box)?.click();
 else if(e.key==='Tab'){const f=[...box.querySelectorAll('button,input')],a=document.activeElement,i=f.indexOf(a);if(i<0||(e.shiftKey?i===0:i===f.length-1)){e.preventDefault();f[e.shiftKey?f.length-1:0].focus()}}}});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.t){S.txt[t.id]=t.value;save()}if(t.id==='pmark')t.setCustomValidity('');if(t.id==='le'||t.id==='lt'){P[t.id==='le'?'e':'t']=+t.value;const keep=t.id;show(1);$('#'+keep).focus()}});
document.addEventListener('change',e=>{const t=e.target,y=scrollY;if(t.id==='mark')S.marks[S.look]=Math.max(0,Math.min(GR[S.look].max,+t.value||0));else if(t.id==='goal')S.goal=t.value;else if(t.id==='time'&&t.value)S.time=t.value;else if(t.id==='target'&&t.value>today())S.target=t.value;else return;draw();scrollTo(0,y);plan()});
/* laptop version: look for a new version on opening and on coming back, then refresh between lessons */
if(WEB){const had=!!navigator.serviceWorker.controller;let ready=false;const swap=()=>{if(ready&&!P&&!document.activeElement?.matches('input,textarea,select')){ready=false;location.reload()}};
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had){ready=true;swap()}});
 navigator.serviceWorker.register('../sw.js',{scope:'../',updateViaCache:'none'}).then(r=>{const look=()=>{if(!document.hidden){r.update().catch(()=>{});swap()}};document.addEventListener('visibilitychange',look);addEventListener('focus',look)}).catch(()=>{});
 document.addEventListener('click',()=>setTimeout(swap,0))}
let seen=today();const wake=()=>{if(seen!==today()){seen=today();if(!P)draw(1)}plan()};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()});
window.Native?.back?.(()=>{if(P){close();return true}if(S.tab!=='home'){DO.tab('home');return true}return false});
draw();plan();
}
