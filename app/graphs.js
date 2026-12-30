/* Step-by-step diagrams on a 0 to 100 grid.
   Shapes: ['l',points,colour,label,[lx,ly],dash]  ['d',x,y,xName,yName] drop lines  ['a',points] shaded area  ['t',x,y,text]
   colour: 1 main line, 2 accent line, 3 warning line. Three or more points are drawn as a smooth curve. */
{
const f=(a,b)=>q=>a+b*q,L=(fn,a,b)=>[[a,fn(a)],[b,fn(b)]];
const MSB=f(90,-.7),MPC=f(10,.6),MSC=f(34,.6),Q1=80/1.3,Q2=56/1.3;
const AC=[[20,60.2],[25,52.4],[32,46.3],[42,42.1],[60,40.1],[75,40.8],[92,42.8]],MC=f(10,.5);
window.GRAPHS={
ext:{y:'Costs, benefits',x:'Quantity',steps:[
 ['MSB slopes down. It is what each extra unit is worth to society. Here it is the same as demand.',['l',L(MSB,4,90),1,'MSB']],
 ['MPC slopes up. This is the cost the factory actually pays.',['l',L(MPC,0,86),1,'MPC']],
 ['Where they meet, mark Q1 and P1. This is what the market does alone.',['d',Q1,MSB(Q1),'Q1','P1']],
 ['Now add the smoke. MSC sits above MPC. The gap is the external cost.',['l',L(MSC,0,86),3,'MSC']],
 ['Where MSC meets MSB, mark Q2 and P2. This is best for society.',['d',Q2,MSB(Q2),'Q2','P2']],
 ['Shade the triangle between Q2 and Q1. It points at Q2. This is the welfare loss.',['a',[[Q1,MSC(Q1)],[Q1,MSB(Q1)],[Q2,MSB(Q2)]]]]]},
pos:{y:'Costs, benefits',x:'Quantity',steps:[
 ['Start with MPB. It is what buyers think a vaccine is worth to them.',['l',L(f(70,-.7),2,88),1,'MPB']],
 ['Add MSC, the cost of supplying it.',['l',L(MPC,0,86),1,'MSC']],
 ['The market stops at Q1.',['d',60/1.3,70-.7*60/1.3,'Q1','P1']],
 ['Others are protected too, so the benefit to society is higher. Draw MSB above MPB.',['l',L(f(92,-.7),2,92),2,'MSB']],
 ['Society wants Q2, which is higher than Q1.',['d',82/1.3,92-.7*82/1.3,'Q2','P2']],
 ['The welfare gain we are missing is this triangle.',['a',[[46.15,37.7],[46.15,59.7],[63.1,47.8]]]],
 ['A subsidy shifts supply down until buyers choose Q2.',['l',L(f(-12,.6),22,90),3,'MSC − subsidy',[60,16],1]]]},
indiff:{y:'Good Y',x:'Good X',steps:[
 ['The budget line shows every mix you can afford.',['l',[[0,80],[80,0]],1,'']],
 ['An indifference curve joins mixes you like equally.',['l',[[20,80],[28,57],[40,40],[57,28],[80,20]],2,'IC1',[81,17]]],
 ['The best choice is where they just touch.',['d',40,40,'X1','Y1']],
 ['The price of X falls, so the budget line pivots out.',['l',[[0,80],[98,1.6]],3,'']],
 ['Now you can reach a higher curve.',['l',[[25,80],[35,57],[50,40],[70,28.6],[92,21.7]],2,'IC2',[90,27]]],
 ['The new best choice has more X. That is the price effect.',['d',50,40,'X2','']]]},
lrac:{y:'Average cost',x:'Output',steps:[
 ['As the firm grows, average cost falls. Bulk buying, better machines, specialists.',['l',[[8,82],[20,59],[34,43],[50,36]],1,'']],
 ['For a while, bigger makes no difference.',['l',[[50,36],[66,36]],1,'']],
 ['Then it gets too big to manage and average cost rises.',['l',[[66,36],[80,43],[92,58]],1,'LRAC',[84,66]]],
 ['The first point at the bottom is the minimum efficient scale.',['d',50,36,'MES','']],
 ['Left side: economies of scale. Right side: diseconomies of scale.',['t',12,18,'Economies'],['t',69,18,'Diseconomies']]]},
pc:{y:'Costs, revenue',x:'Output of one firm',steps:[
 ['Draw average cost as a U shape.',['l',AC,1,'AC',[92,36]]],
 ['MC rises and cuts AC at its lowest point.',['l',L(MC,14,92),1,'MC']],
 ['The market price is a flat line. The firm must accept it.',['l',[[0,50],[90,50]],2,'P = AR = MR',[3,55]]],
 ['The firm makes the output where MC = MR.',['d',80,50,'Q1','']],
 ['Price is above average cost, so this box is supernormal profit.',['a',[[0,50],[80,50],[80,41.2],[0,41.2]]]],
 ['New firms join and the price falls to the bottom of AC. Only normal profit is left.',['l',[[0,40.1],[90,40.1]],3,'Long-run P',[3,33]],['d',60,40.1,'Q2','']]]},
mono:{y:'Costs, revenue',x:'Output',steps:[
 ['A monopoly faces the whole demand curve. This is AR.',['l',L(f(90,-.7),2,92),1,'AR']],
 ['MR falls twice as steeply as AR.',['l',L(f(90,-1.4),2,62),1,'MR',[63,5]]],
 ['Add MC, rising from left to right.',['l',L(MC,0,90),2,'MC']],
 ['Find where MC = MR. Go down for quantity, then up to AR for price.',['d',42.1,60.5,'Q1','P1']],
 ['Add AC. It is below the price.',['l',AC,1,'AC',[92,36]]],
 ['The box between price and AC is supernormal profit.',['a',[[0,60.5],[42.1,60.5],[42.1,42.1],[0,42.1]]]]]},
kink:{y:'Price, cost',x:'Output',steps:[
 ['Above today’s price, demand is elastic. Rivals do not follow a price rise.',['l',[[0,75],[50,60]],1,'']],
 ['Below it, demand is inelastic. Rivals copy a price cut.',['l',[[50,60],[88,29.6]],1,'AR']],
 ['The kink is at today’s price.',['d',50,60,'Q','P']],
 ['Because AR bends, MR has a gap.',['l',[[0,75],[50,45]],2,''],['l',[[50,20],[61,2.4]],2,'MR',[62,6]],['l',[[50,45],[50,20]],2,'','',1]],
 ['Costs can move from MC1 to MC2 inside the gap and the price does not change.',['l',[[14,14],[86,42]],3,'MC1'],['l',[[14,26],[86,54]],3,'MC2']]]},
wage:{y:'Wage',x:'Number of workers',steps:[
 ['Demand for labour slopes down. It is the MRP curve.',['l',L(MSB,4,90),1,'D = MRP',[74,43]]],
 ['Supply slopes up. Higher pay attracts more workers.',['l',L(MPC,0,86),1,'S']],
 ['They meet at the market wage.',['d',Q1,MSB(Q1),'Q','W1']],
 ['Set a minimum wage above it.',['l',[[0,64],[95,64]],3,'Minimum wage',[2,69]]],
 ['Firms now want only Qd workers, but Qs people want to work.',['d',37.1,64,'Qd',''],['d',90,64,'Qs','']],
 ['The gap between Qd and Qs is unemployment. Against a monopsony, this may not happen.',['a',[[37.1,64],[90,64],[61.5,46.9]]]]]},
keynes:{y:'Spending',x:'National income',steps:[
 ['On the 45 degree line, spending equals income.',['l',[[0,0],[95,95]],1,'AD = Y',[70,92]]],
 ['AD slopes up, because people spend more as they earn more.',['l',L(f(25,.6),0,95),2,'AD1',[91,75]]],
 ['Where they cross is equilibrium income.',['d',62.5,62.5,'Y1','']],
 ['Investment rises by 10, so AD shifts up by 10.',['l',L(f(35,.6),0,95),3,'AD2',[91,98]]],
 ['Income rises by 25, from Y1 to Y2. That extra push is the multiplier: 25 ÷ 10 = 2.5.',['d',87.5,87.5,'Y2','']]]},
phil:{y:'Inflation',x:'Unemployment',steps:[
 ['The short-run curve: less unemployment comes with more inflation.',['l',[[10,85],[20,55],[35,35],[60,20],[90,12]],1,'SRPC1',[83,17]]],
 ['The economy starts at the natural rate, point A.',['d',35,35,'Natural','A']],
 ['Government boosts demand. Unemployment falls, inflation rises. Point B.',['d',20,55,'','B']],
 ['Workers expect higher prices and ask for more pay. The curve shifts up.',['l',[[18,88],[25,70],[35,55],[60,36],[90,26]],3,'SRPC2',[83,32]]],
 ['Unemployment goes back to the natural rate. Join the points and the long-run curve is vertical.',['l',[[35,0],[35,95]],2,'LRPC',[37,93]]]]},
laffer:{y:'Tax revenue',x:'Tax rate, 0% to 100%',steps:[
 ['At a 0% tax rate there is no revenue. As the rate rises, revenue rises.',['l',[[0,0],[12,35],[28,65],[50,80]],1,'']],
 ['At some rate, revenue is as high as it can be.',['d',50,80,'t*','Max']],
 ['Beyond that, people work less, avoid tax or leave. Revenue falls.',['l',[[50,80],[72,65],[88,35],[98,0]],3,'']],
 ['Nobody knows exactly where t* is. That is your evaluation point.',['t',34,30,'Where is t* ?']]]},
jcurve:{y:'Trade balance',x:'Time',mid:50,steps:[
 ['The middle line is a balanced trade position. Above is surplus, below is deficit.',['t',62,54,'Balance']],
 ['The country starts with a deficit, then its currency falls.',['l',[[0,38],[14,38]],1,'']],
 ['At first it gets worse. Imports cost more and orders are already placed.',['l',[[14,38],[24,24],[36,20]],3,'']],
 ['Later, buyers switch and the balance improves. It looks like a letter J.',['l',[[36,20],[50,30],[66,58],[90,80]],2,'']]]},
lorenz:{y:'Share of income, %',x:'Share of people, %',steps:[
 ['If everyone earned the same, you would get this straight line.',['l',[[0,0],[95,95]],1,'Perfect equality',[34,80]]],
 ['Real countries sag below it. The poorest half earn much less than half.',['l',[[0,0],[25,7],[50,23],[75,50],[95,95]],3,'Lorenz curve',[62,22]]],
 ['The gap is area A. A bigger gap means more inequality.',['a',[[0,0],[95,95],[75,50],[50,23],[25,7]]],['t',52,44,'A'],['t',80,30,'B']],
 ['Gini = A ÷ (A + B). Closer to 0 is more equal.']]}
};
/* the essay version also names the tax line */
GRAPHS.exttax={...GRAPHS.ext,steps:[...GRAPHS.ext.steps,['A tax equal to the external cost lifts MPC up to MSC.',['t',87.5,77,'MPC + tax']]]};
const X=q=>46+q*4.6,Y=p=>388-p*3.7;
const curve=p=>{if(p.length<3)return`M${X(p[0][0])} ${Y(p[0][1])}L${X(p[1][0])} ${Y(p[1][1])}`;let d=`M${X(p[0][0])} ${Y(p[0][1])}`;
 for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;d+=`C${X(b[0]+(c[0]-a[0])/6)} ${Y(b[1]+(c[1]-a[1])/6)} ${X(c[0]-(e[0]-b[0])/6)} ${Y(c[1]-(e[1]-b[1])/6)} ${X(c[0])} ${Y(c[1])}`}return d};
/* upto: how many steps to show. fresh: animate from this step on. ext takes live values {e,t}. */
window.drawGraph=(id,upto=99,fresh=99,live)=>{const g=GRAPHS[id],txt=(x,y,s,a='start',c='')=>`<text class="${c}" x="${X(x)}" y="${Y(y)}" text-anchor="${a}">${s}</text>`;
 let areas='',lines='',marks='';
 const add=(s,k)=>{const n=k>=fresh?' new':'';
  if(s[0]==='l'){const p=s[1],e=p[p.length-1],at=s[4]||[e[0]+1.5,e[1]-1];lines+=`<path class="l c${s[2]}${n}${s[5]?' dash':''}" pathLength="1" d="${curve(p)}"/>`;if(s[3])marks+=txt(at[0],at[1],s[3],'start','b'+n)}
  if(s[0]==='d'){marks+=`<path class="drop${n}" d="M${X(0)} ${Y(s[2])}H${X(s[1])}V${Y(0)}"/><circle class="dot${n}" cx="${X(s[1])}" cy="${Y(s[2])}" r="6"/>`+(s[3]?txt(s[1],-6,s[3],'middle',n):'')+(s[4]?txt(-1.5,s[2]-1.5,s[4],'end',n):'')}
  if(s[0]==='a')areas+=`<polygon class="area${n}" points="${s[1].map(p=>X(p[0])+','+Y(p[1])).join(' ')}"/>`;
  if(s[0]==='t')marks+=txt(s[1],s[2],s[3],'start','b'+n)};
 if(live){const{e,t}=live,q1=Q1,q2=(80-e)/1.3,now=(80-t)/1.3,ms=q=>10+.6*q+e;
  add(['l',L(MSB,4,90),1,'MSB'],0);add(['l',L(MPC,0,86),1,'MPC'],0);
  if(e>1){const m=Math.min(86,(96-e-10)/.6);add(['l',L(ms,0,m),3,'MSC'],0);add(['d',q2,MSB(q2),Math.abs(q2-now)>14?'Q2':'',''],0)}
  if(t>0){const h=q=>MPC(q)+t,m=Math.min(70,(94-t-10)/.6);add(['l',L(h,0,m),2,'','',1],0)}
  add(['d',now,MSB(now),'Q now',''],0);if(Math.abs(now-q2)>.5)add(['a',[[now,ms(now)],[now,MSB(now)],[q2,MSB(q2)]]],0);
 }else g.steps.slice(0,upto).forEach((s,k)=>s.slice(1).forEach(h=>add(h,k)));
 const mid=g.mid?`<path class="drop" d="M${X(0)} ${Y(g.mid)}H${X(98)}"/>`:'';
 return `<svg class="g" viewBox="0 0 560 440" role="img" aria-label="${g.steps.slice(0,upto).map(s=>s[0]).join(' ')}">${areas}<path class="axis" d="M${X(0)} ${Y(100)}V${Y(0)}H${X(100)}"/>${mid}${lines}${marks}${txt(2,97,g.y)}${txt(100,-12.5,g.x,'end')}</svg>`};
}
