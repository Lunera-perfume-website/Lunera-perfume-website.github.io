// Scroll position (in screen heights) drives everything; the visitor's choices drive colour, notes, label and price.
{const $=i=>document.getElementById(i),J=$('journey'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const S={fam:'Floral',notes:[...FAMS.Floral[3]],size:2,gift:1,paper:0,str:1,msg:'',name:'',skip:false,line:null};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x);},mix=(a,b,t)=>a+(b-a)*t;
const K=(k,x)=>{if(x<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(x<=k[i][0])return mix(k[i-1][1],k[i][1],ss(k[i-1][0],k[i][0],x));return k.at(-1)[1];};
const Kl=(k,x)=>{if(x<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(x<=k[i][0])return mix(k[i-1][1],k[i][1],(x-k[i-1][0])/(k[i][0]-k[i-1][0]));return k.at(-1)[1];};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),avg=a=>[0,1,2].map(i=>a.reduce((s,c)=>s+c[i],0)/a.length);
const SPAN=9.8,W0=5.0,WM=7.1,W1=8.0,SLOW=1.7,SLOW2=2.6,D1=(WM-W0)*SLOW,D2=(W1-WM)*SLOW2; // the pour gets more scrolling room than the rest
const S0=4.72,S1=4.80,HOLD_=1.55, // the journey waits here while the strength is chosen
warpA=r=>r<W0?r:r<W0+D1?W0+(r-W0)/SLOW:r<W0+D1+D2?WM+(r-W0-D1)/SLOW2:W1+r-W0-D1-D2,unwarpA=x=>x<W0?x:x<WM?W0+(x-W0)*SLOW:x<W1?W0+D1+(x-WM)*SLOW2:W0+D1+D2+x-W1;
const X0=7.655,X1=7.675,HP=1.5,Q0=unwarpA(X0),Q1=unwarpA(X1),HD=HP-(Q1-Q0), // room for one push of the sprayer before the cap comes down
warp0=r=>r<Q0?warpA(r):r<Q0+HP?X0+(r-Q0)/HP*(X1-X0):warpA(r-HD),unwarp0=x=>x<=X0?unwarpA(x):x<X1?Q0+(x-X0)/(X1-X0)*HP:unwarpA(x)+HD;
const A0=2.5,A1=2.55,HA=1.2,SR=S0+HA-(A1-A0),GATE=8.7; // a pause before leaving the fragrances, and a stop at the bottle until the visitor creates it
const warp1=r=>r<S0?r:r<S0+HOLD_?S0+(r-S0)/HOLD_*(S1-S0):warp0(r-HOLD_+S1-S0),unwarp1=x=>x<=S0?x:unwarp0(Math.max(x,S1))+HOLD_-(S1-S0);
const warp=r=>r<A0?r:r<A0+HA?A0+(r-A0)/HA*(A1-A0):warp1(r-HA+A1-A0),unwarp=x=>x<=A0?x:x<A1?A0+(x-A0)/(A1-A0)*HA:unwarp1(x)+HA-(A1-A0);window.__un=unwarp;
const cost=i=>Math.round(SIZES[i][1]*STR[S.str][4]);
const by=g=>S.notes.filter(n=>NOTES[n][1]===g),names=a=>a.map(n=>NOTES[n][0]).join(', ').replace(/, ([A-Z])/g,(m,c)=>', '+c.toLowerCase());
let touched=false,made=false,mixed=false,peek=0;
const limit=()=>made?unwarp(SPAN)+1:mixed?unwarp(GATE):SR+.92; // how far the page scrolls: first to the strength, then to the bottle, then all the way
const btns=(el,a,f)=>{el.innerHTML=a.map(([k,t])=>`<button type="button" data-k="${k}"><span>${t}</span></button>`).join('');el.addEventListener('click',e=>{const b=e.target.closest('button');if(b)f(b.dataset.k);});};
btns($('fam'),Object.keys(FAMS).map(k=>[k,`<img src="i/${FAMPIC[k]}.webp" alt=""><b>${k}</b>`]),k=>{touched=true;S.fam=k;S.notes=[...FAMS[k][3]];sync();Snd?.root(k);play('swap');play(NOTE_SOUND[S.notes[0]],.7);});
{const F=$('fam'),e=()=>{$('fpv').disabled=F.scrollLeft<4;$('fnx').disabled=F.scrollLeft>F.scrollWidth-F.clientWidth-4;},by_=d=>F.scrollBy({left:d*F.clientWidth*.4,behavior:still?'auto':'smooth'});F.addEventListener('scroll',e,{passive:true});addEventListener('resize',e);$('fpv').onclick=()=>{peek=-1;by_(-1);};$('fnx').onclick=()=>{peek=-1;by_(1);};F.addEventListener('pointerdown',()=>{peek=-1;});F.addEventListener('wheel',()=>{peek=-1;},{passive:true});$('keep').onclick=()=>go(3.7);requestAnimationFrame(e);}
$('ing').innerHTML=GROUPS.map((g,i)=>`<div class="g"><h3>${g[0]}</h3><p class="dim">${g[1]}</p><div class="o" id="o${i}" role="group" aria-label="${g[0]} notes"></div></div>`).join('');
GROUPS.forEach((g,i)=>btns($('o'+i),Object.entries(NOTES).filter(n=>n[1][1]===i).map(n=>[n[0],`<img src="i/${n[0]}.webp" alt=""><b>${n[1][0]}</b>`]),k=>{const h=by(i);if(h.includes(k)){if(h.length>1){S.notes=S.notes.filter(n=>n!==k);play('swap',.6);}}else{play(NOTE_SOUND[k]);if(h.length>1)S.notes=S.notes.filter(n=>n!==h[0]);S.notes.push(k);}sync();}));
const radios=(el,n,a,key)=>{el.innerHTML=a.map((q,i)=>`<label class="rd"><input type="radio" id="${n}${i}" name="${n}" value="${i}">${q[0]}<span>${q[1]?'$'+q[1]:'Included'}</span></label>`).join('');el.addEventListener('change',e=>{S[key]=+e.target.value;sync();play(key==='paper'?'paper':key==='gift'?'paper':'tick');});};
radios($('sz'),'sz',SIZES,'size');radios($('gf'),'gf',GIFTS,'gift');radios($('pp'),'pp',PAPERS,'paper');for(const e of $('pp').querySelectorAll('span'))if(e.textContent==='Included')e.remove();$('ms').addEventListener('input',e=>{S.msg=e.target.value;});
$('str').innerHTML=STR.map((q,i)=>`<label class="sc"><input type="radio" name="str" id="str${i}" value="${i}"><span class="orb" style="--lv:${[.30,.54,.82][i]};--dp:${[.62,.85,1.05][i]}" aria-hidden="true"><i></i></span><span class="n s">${q[0]}</span><span class="q" id="sp${i}"></span><span class="d">${q[1]}, ${q[2]}% perfume oil<br>${q[3]}</span></label>`).join('')+'<span class="hl" aria-hidden="true"></span>';
$('str').addEventListener('change',e=>{S.str=+e.target.value;sync();play('swap');play('petal',.5+.4*S.str);});
$('nm').addEventListener('input',e=>{S.name=e.target.value;S.skip=false;sync();play('pen');});
for(const b of $('sug').children)b.addEventListener('click',()=>{S.name=$('nm').value=b.textContent;S.skip=false;sync();play('pen');});
const finish=()=>{open_();play('swap');go(9.75);};$('skip').addEventListener('click',()=>{S.skip=true;sync();finish();});
$('ren').addEventListener('click',()=>{$('rnf').hidden=false;$('ren').hidden=true;$('rnm').value=S.name;$('rnm').focus();$('rnm').select();});
$('rnm').addEventListener('input',e=>{S.name=e.target.value;sync();play('pen');});$('rnf').addEventListener('submit',e=>{e.preventDefault();S.name=$('nm').value=$('rnm').value.trim();$('rnf').hidden=true;$('ren').hidden=false;sync();$('ren').focus();});
$('lv').addEventListener('click',()=>{if(sm>9.2)$('ren').click();else{$('nm').focus({preventScroll:true});$('nm').select();}});
const at=x=>x==='s'?SR+.75:unwarp(+x),go=x=>{const far=App.view?.('');scrollTo({top:J.offsetTop+at(x)*innerHeight,behavior:still||far?'instant':'smooth'});};
const App=window.App={S,go};
document.addEventListener('click',e=>{const a=e.target.closest('[data-go]');if(a){e.preventDefault();go(a.dataset.go);}});
// the page ends at the bottle until it is created, so scrolling simply stops here
const lock=()=>{J.style.height=`${(limit()+1)*100}vh`;$('day').hidden=!made;};lock();
const open_=()=>{made=mixed=true;lock();};
$('blend').addEventListener('click',()=>{if(!mixed){mixed=true;lock();}play('swap');go(5.3);});
$('make').addEventListener('click',()=>{if(!S.name.trim()){$('mk').textContent='Give your creation a name, or skip it for now.';$('mk').classList.add('need');$('nm').focus();return;}open_();play('swap');go(9.75);});
for(const e of $('mn').children)e.addEventListener('click',()=>$('mn').hidePopover?.());
App.open=()=>open_();App.made=()=>made;App.sm=()=>sm;App.reset=()=>{made=mixed=false;touched=false;lock();};
let ty=0;const nudge=()=>{if(made||raw()<limit()-.1||sr<limit()-.35)return;const[b,m]=mixed?[$('make'),$('mk')]:[$('blend'),$('bk')];if(b.classList.contains('ask'))return;b.classList.add('ask');m.textContent=`Press ${b.textContent} to continue.`;m.classList.add('need');play('swap',.6);setTimeout(()=>b.classList.remove('ask'),1300);};
addEventListener('wheel',e=>{if(e.deltaY>0)nudge();},{passive:true});addEventListener('touchstart',e=>{ty=e.touches[0].clientY;},{passive:true});addEventListener('touchmove',e=>{if(ty-e.touches[0].clientY>24)nudge();},{passive:true});addEventListener('keydown',e=>{if(['PageDown','ArrowDown','End',' '].includes(e.key)&&!e.target.closest('input,button'))nudge();});
const mkSnd=()=>{if(!Snd){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;Snd=makeSound(new A());Snd.root(S.fam);}return Snd;};
const setSound=on=>{sndOn=on;if(on){if(!mkSnd())return;Snd.ac.resume().then(()=>{Snd.volume(.9);play('swap');if(away)setTimeout(()=>away&&Snd.volume(0,.4),900);});}else Snd?.volume(0,.08);$('sndt').textContent=on?'Sound on':'Sound off';$('snd').setAttribute('aria-pressed',on);$('snd2').style.visibility=on?'hidden':'';$('fsnd').textContent=on?'Turn the sound off':'Turn the sound on';};
$('snd').addEventListener('click',()=>setSound(!sndOn));$('snd2').addEventListener('click',()=>setSound(true));$('fsnd').addEventListener('click',()=>setSound(!sndOn));$('fbag').addEventListener('click',()=>$('bag').click());$('top').addEventListener('click',()=>scrollTo({top:0,behavior:still?'auto':'smooth'}));
document.addEventListener('visibilitychange',()=>{if(Snd)document.hidden?Snd.ac.suspend():sndOn&&Snd.ac.resume();});
let cueX=0,away=false;function hear(x,v,dt){for(const[p,a,b]of CUES){if(cueX<p&&x>=p&&x-cueX<1.9)a&&play(a);else if(cueX>=p&&x<p&&cueX-x<1.9)b&&play(b,.6);}cueX=x;if(sndOn&&Snd)Snd.bed(x,v,dt,ss(8.7,9.6,x));}
let pourOf='';
let col={},cur=null,wordNow='';
function sync(){order();const f=FAMS[S.fam],nm=S.name.trim()||'My Creation';if(S.name.trim()&&$('mk').textContent.startsWith('Give')){$('mk').textContent='Next you see the finished bottle and its price.';$('mk').classList.remove('need');}$('nmk').textContent=`${S.name.length} of 22`;$('skip').hidden=!!S.name.trim();$('lv').lastChild.textContent=S.name.trim()?'Your label, live':'Your name appears here';
for(const b of $('fam').children)b.setAttribute('aria-pressed',b.dataset.k===S.fam);GROUPS.forEach((g,i)=>{for(const b of $('o'+i).children)b.setAttribute('aria-pressed',S.notes.includes(b.dataset.k));});
$('str'+S.str).checked=true;$('str').style.setProperty('--i',S.str);STR.forEach((q,i)=>{$('sp'+i).textContent='$'+Math.round(SIZES[S.size][1]*q[4]);});SIZES.forEach((q,i)=>{$('sz'+i).parentNode.querySelector('span').textContent='$'+cost(i);});$('strn').textContent=`Prices are for ${SIZES[S.size][0]}. You can change the size later.`;
$('sz'+S.size).checked=$('gf'+S.gift).checked=$('pp'+S.paper).checked=true;$('famt').textContent=f[1];$('famn').textContent=f[2];
$('lay').innerHTML=[0,1,2].map(i=>`<div class="pc" data-at="${[.74,.34,-.03][i]}"><span class="s">${[25,40,35][i]}%</span><span>${GROUPS[i][0]}<br><span class="dim">${by(i).map((n,j)=>`<span data-n="${n}">${j?NOTES[n][0].toLowerCase():NOTES[n][0]}</span>`).join(', ')}</span></span></div>`).join('');
$('tipt').textContent=touched?`${S.fam} is selected`:`There are ${Object.keys(FAMS).length} fragrances to explore`;$('keep').setAttribute('aria-label','Continue with '+S.fam);
$('rn').textContent=nm;{const w=Math.max(...nm.split(/\s+/).map(q=>q.length));$('rn').style.fontSize=innerWidth<821?`${Math.min(40,(innerWidth-40)/Math.max(nm.length>14?9:nm.length,w)/.56)}px`:`min(clamp(40px,5.2vw,80px),${Math.round(400/w/.58)}px)`;}$('rd').innerHTML=[...[0,1,2].map(i=>[GROUPS[i][0]+' notes',names(by(i)),3.7]),['Strength',`${STR[S.str][0]}, ${STR[S.str][1].toLowerCase()}`,'s'],['Size',SIZES[S.size][0],8.5]].map(q=>`<dt>${q[0]}</dt><dd>${q[1]}</dd><dd><button type="button" class="lnk" data-go="${q[2]}" aria-label="Change ${q[0].toLowerCase()}">Change</button></dd>`).join('');$('pn2').textContent=names(S.notes);
$('pr').textContent='$'+(cost(S.size)+GIFTS[S.gift][1]+PAPERS[S.paper][1]);$('pd').textContent=`${SIZES[S.size][0]} ${STR[S.str][1].toLowerCase()}, ${GIFTS[S.gift][0].toLowerCase()}. Tax included.`;
const L=[2,1,0].map(g=>avg(by(g).map(n=>rgb(NOTES[n][2]))).map((v,i)=>Math.pow(mix(v,[.82,.56,.27][i],.30),STR[S.str][6]))),m=avg([L[0],L[1],L[1],L[2]]),t=rgb(f[0]).map((v,i)=>mix([.55,.64,.61][i],v,.30));
col={c:[...L,m.map((x,i)=>cl(x*1.06+[.05,.01,-.05][i]))],tint:t};$('str').style.setProperty('--oil',`rgb(${col.c[3].map(v=>Math.round(cl(v)*255)).join()})`);App.total=cost(S.size)+GIFTS[S.gift][1]+PAPERS[S.paper][1];App.nm=nm;App.onsync?.();Stage?.label(S.name.trim()||(S.skip||made?nm:'Your name here'),STR[S.str][1]+', '+SIZES[S.size][0],S.paper===0,!S.name.trim()&&!S.skip&&!made);last=-1;}
// the order of the pour: base, then heart, then top. a and b are the share of the bottle filled when each one starts and stops
let plan=[];const F0=5.45,F1=7.1,fill=x=>(x-F0)/(F1-F0);
function order(){plan=[];let a=0;for(const g of[2,1,0]){const h=by(g),w=[.25,.40,.35][g]/h.length;for(const n of h){plan.push({n,a,b:a+w,c:rgb(NOTES[n][2])});a+=w;}}}
const lerpC=(a,b,k)=>a.map((x,i)=>Array.isArray(x)?lerpC(x,b[i],k):mix(x,b[i],k));
const pos={};let sm=0,sr=0,dens=1,last=-1,t0=0,vis=true,pct=0;
const P=[...document.querySelectorAll('.pn')],FOG=[...document.querySelectorAll('[data-r] h2,[data-r] .lead,#str,.sc,#blend,#bk')]; // the strength step condenses out of the mist, in place

// the sprayer can be pressed as often as the visitor likes. Each press is its own puff; when many are in the air the oldest clear first
let puffs=[],prs=0,hold=0,held=false,presses=0,seq=0;const SP=$('sp'),SH=$('sph');
const puff=(by)=>{puffs.push({t:0,s:seq++%23,a:1});if(puffs.length>7)puffs.shift();hold=.15;play('press',.5);play('spray',by?1:1.2);if(by){presses++;SP.classList.add('used');navigator.vibrate?.(12);if(presses===3)SH.textContent='Spray again, or scroll on';}};
SP.addEventListener('pointerdown',e=>{if(e.button)return;held=true;puff(1);});for(const n of['pointerup','pointercancel','pointerleave'])SP.addEventListener(n,()=>{held=false;});SP.addEventListener('click',e=>{if(!e.detail)puff(1);});
const air=(x,dt)=>{hold-=dt;const d=held||hold>0;prs+=((d?1:0)-prs)*(1-Math.exp(-dt*(d?34:15)));puffs.forEach((p,i)=>{p.t+=dt;if(puffs.length-i>4)p.a=Math.max(0,p.a-dt*3.5);});puffs=puffs.filter(p=>p.t<4.6&&p.a>0);if(x<X0-.05||x>8.6)puffs=[];};
const LV=$('lv'),tagAt=(s,x)=>{const o=Math.min(ss(8.3,8.5,x),1-ss(8.95,9.1,x));LV.style.visibility=o>.3?'visible':'hidden';LV.style.opacity=o;if(o<.01)return;const bh=s.scale,y=s.y+.21*bh+(2*.285-1)*bh-.02;LV.style.transform=`translate(${(s.x*.5+.5)*innerWidth+bh*innerHeight*.5*.05}px,${(.5-y*.5)*$('stage').clientHeight}px) translate(-50%,0)`;};
const seat=(s,x)=>{tagAt(s,x);const o=ss(7.628,7.648,x)*(1-ss(7.678,7.69,x));SP.style.visibility=o>.3?'visible':'hidden';SP.style.opacity=o;if(o<.01)return;const bh=s.scale,kz=50/70,y=s.y+.21*bh/kz+(2*.598-1)*bh/kz;SP.style.transform=`translate(${(s.x*.5+.5)*innerWidth}px,${(.5-y*.5)*$('stage').clientHeight}px) translate(-50%,-50%)`;const w=Math.max(84,bh*innerHeight*.17);SP.style.width=w+'px';SP.style.height=Math.max(72,w*.72)+'px';};
const raw=()=>cl((scrollY-J.offsetTop)/innerHeight,0,limit());
function panels(x0,rw=unwarp(x0)){$('frame').style.setProperty('--k',still?(x0<.5?0:1):ss(.05,.8,x0));let x=x0;for(const p of P){const a=+p.dataset.a,b=+p.dataset.b;x=p.dataset.r?rw-SR:x0;const o=Math.min(ss(a,a+.28,x),1-ss(b-.02,b+.22,x));p.style.opacity=o;p.style.visibility=o>.02?'visible':'hidden';p.inert=o<.3;if(!p.dataset.r)p.style.transform=still?'':`translateY(${(1-ss(a,a+.4,x))*46-ss(b-.05,b+.3,x)*46}px)`;else if(o>0)FOG.forEach((e,i)=>{const q=still?1:Math.min(ss(a+i*.035,a+.24+i*.035,x),1-ss(b-.06+i*.03,b+.10+i*.03,x));e.style.opacity=q;e.style.filter=q>.995?'':`blur(${((1-q)*12).toFixed(1)}px)`;e.style.scale=q>.995?'':(.985+.015*q).toFixed(4);});}
{const o=ss(A0-.08,A0+.12,rw),T=$('tip');T.style.opacity=o;T.style.visibility=o>.02?'inherit':'hidden';T.style.transform=still?'':`translateY(${(1-o)*14}px)`;const ask=o>.5&&rw<A0+HA+.1;$('fw').classList.toggle('ask',ask&&!touched);
if(ask&&!touched&&!peek&&!still&&!window.HOLD){peek=1;const F=$('fam');play('swap',.6);setTimeout(()=>peek===1&&F.scrollTo({left:F.scrollWidth,behavior:'smooth'}),500);setTimeout(()=>{if(peek===1)F.scrollTo({left:0,behavior:'smooth'});},2300);}}
x=x0;const f=fill(x);for(const e of $('lay').children)e.classList.toggle('on',f>+e.dataset.at);const now=f<1?plan.findLast(p=>f>=p.a-.03&&f<p.b)?.n:'';for(const e of $('lay').querySelectorAll('[data-n]'))e.classList.toggle('cur',e.dataset.n===now);}
function items(x,time,mob,nk,bh,sy,F){const out=[],inn=ss(1.0,1.9,x),mid=ss(2.7,3.4,x);const N=S.notes.length,q=ss(4.82,5.12,x),A=innerWidth/innerHeight,f=fill(x),str=ss(4.5,4.72,x)*(1-q),lim=mob?A:(1-696/innerWidth)*A-.02,bw=mob?.18:.29,sX=Math.min(.58,(lim+bw)/2),sS=Math.min(.145,(lim-bw)*.46);
for(const n in pos)if(!S.notes.includes(n)){pos[n].k-=.05;if(pos[n].k<=0)delete pos[n];}
S.notes.forEach((n,i)=>{const p=pos[n]??={k:0,th:i/N*6.283,w:0};p.k=Math.min(1,p.k+.035);p.w=i;p.th+=((i/N*6.283-p.th))*.06;});
for(const n in pos){const p=pos[n],e=ss(0,1,p.k)*inn;if(e<.01)continue;const th=p.th+.35+(x-3.7)*.5+.12*Math.sin(time*.12),R=mix(1.0,mix(.86,.56,mid),e)*(mob?.47:1);let X=Math.cos(th)*R,Z=Math.sin(th),Y=-.02-.30*Z*(mob?.8:1)+.10*(p.w%2?1:-1)+.02*Math.sin(time*.6+p.w);let s=(mix(.15,.20,mid))*(1+.30*Z)*(mob?.58:1);
X*=mob?1:Math.min(1,innerWidth/innerHeight/1.66);if(!mob&&innerWidth<1120){X*=mix(1,.68,mid);s*=mix(1,.8,mid);}// while blending, each ingredient waits beside the bottle, rises over the funnel, drops in and turns to liquid
const j=plan.findIndex(o=>o.n===n);let gone=0,fn=false,z0=Z;s*=mix(1,.70,str);X*=mix(1,mob?.92:.82,str);Y+=str*(mob?.06:.02);
if(q>0&&j>=0){const o=plan[j],sd=j%2?1:-1,row=Math.floor(j/2),rows=Math.ceil(plan.length/2),u=cl((f-o.a+.11)/.12),up=ss(0,.62,u),dn=cl((u-.62)/.38),mel=cl((f-o.a-.005)/((o.b-o.a)*.5));
let hx=sd*sX,hy=(mob?.13:.10)+((rows-1)/2-row)*(mob?.25:.36)-(j%2)*.07+.016*Math.sin(time*.7+j*1.9)*(1-up);const top=F.tip-sy+F.fk*.54,inn_=F.tip-sy+F.fk*(F.lv+.01);
hx=mix(hx,0,ss(.12,.62,u));hy=mix(mix(hy,top,ss(0,.55,u)),inn_,dn*dn)-mel*F.fk*.02;const hs=mix(sS,F.fk*mix(.125,.088,dn),ss(.2,.7,u))*(1-.5*mel);
X=mix(X,hx,q);Y=mix(Y,hy,q);s=mix(s,hs,q);gone=ss(.15,1,mel);fn=u>.35;z0=fn?-.1:mix(Z,.3,q);Z=mix(Z,.3,q);}
const away=mix(1-inn,0,e);X*=1+away;
out.push({n,x:X,y:Y,z:z0,fn,s,r:.25*Math.sin(time*.22+p.w*2)+x*.35*(p.w%2?-1:1),a:e*(1-gone),b:(Z>0?Math.max(0,Z-.55)*4.2:-Z*2.6)+gone*3,br:mix(.62,1.12,Z*.5+.5)});}
return out.sort((a,b)=>a.z-b.z);}
function state(x,time){const mob=innerWidth<821,gold=ss(8.7,9.6,x),A=innerWidth/innerHeight;const lit0=lerpC([1,.91,.82],cur.tint.map(v=>v*.6+.40),ss(1.1,1.8,x)*(1-gold)*.6),lit=lerpC(lit0,[1,.80,.58],gold);
const pushed=K([[0,.90],[1.0,.90],[1.75,.76],[2.75,.76],[3.4,.76],[4.8,.76],[5.15,.74],[7.65,.74],[8.2,.90],[9.0,.92],[9.8,1.04]],x);
const sv=ss(SR+.12,SR+.4,sr)*(1-ss(SR+HOLD_-.25,SR+HOLD_,sr)),w=x<1.1?'Your Scent.|Your Story.':x<5.05?S.fam:x<7.9?'':(S.name.trim()||'My Creation');if(w!==wordNow){wordNow=w;if(w)Stage.word(w);}
const o={zm:still?1.06:1.04+.034*x,t:time,sc:x,frame:Kl([[0,0],[.95,19],[1.6,29],[3,38],[5,47],[5.53,47.4],[5.54,48],[7.1,102],[7.2,103],[7.62,137],[7.655,138],[7.675,138],[7.69,141],[8.0,169]],x),x:mob?0:K([[2.8,0],[3.3,-.17],[4.5,-.17],[4.72,-.09],[4.85,-.08],[5.15,0]],x),y:mob?K([[0,.13],[1.2,.14],[2.8,.16],[3.3,.34],[4.8,.34],[5.15,-.03],[7.65,-.03],[8.2,.14],[9.1,.19],[9.6,.24]],x):K([[0,-.005],[1.0,-.05],[1.75,.07],[2.75,.07],[3.4,-.12],[4.8,-.12],[5.15,-.25],[7.65,-.25],[8.2,-.04]],x),scale:pushed*(mob?Math.min(.74,A*1.45,innerHeight/1260)*K([[0,.90],[1.2,1],[1.8,1.22],[2.8,1.22],[3.3,.84],[4.9,.84],[5.15,.94],[7.65,.94],[8.15,.80],[9.1,.80],[9.6,.80]],x):1),
burst:ss(.2,4.2,intro)*K([[0,.92],[.35,.92],[1.15,.45],[1.9,.9],[2.6,.9],[3.05,.5],[3.7,.85],[4.6,.85],[5.0,.5],[5.7,.85],[7.1,.85],[7.6,.45],[8.4,.85],[9.0,.85],[9.25,.55],[9.8,.95]],x),sv,amt:(mob?.62:.8)*mix(1,dens,ss(SR,SR+.4,sr)*(1-ss(7.3,8.2,x)))*K([[0,.36],[1.0,.40],[2,.30],[3.4,.22],[5,.28],[6.5,.32],[8.2,.22],[9.7,.34]],x),fr:K([[0,.9],[3,.5],[8,.35],[9.6,.9]],x),glow:K([[0,1],[1.8,.85],[3.3,1.0],[6,1.3],[8.4,1.0],[9.7,1.05]],x),
tint:lerpC(cur.tint,[.70,.56,.42],gold*.7),lit,solid:x<1.1?1:0,bg:window.__bg??K([[4.55,0],[5.2,1],[8.75,1],[9.55,2]],x),word:w?(x<1.1?0:x<5?ss(1.25,1.8,x)*(1-ss(4.4,4.9,x))*(1-ss(2.7,3.1,x)):0)*.7:0,wordW:mob?.84:x<1.1?.455:.6,wordY:mob?.0:x<1.1?.17:.09,
c:cur.c,pap:PAPERS[S.paper][2],tx:S.paper===2?1:0,mix:ss(7.02,7.6,x),swirl:ss(5.4,6.1,x)*(.30+.80*ss(6.9,7.3,x))*(1-.72*ss(7.0,8.0,x)),lab:ss(8.02,8.3,x),dim:ss(.1,1.5,intro),warm:gold,sweep:still?-9:mix(-.4,2.2,(time*.11)%1),
ember:K([[0,.35],[3,.22],[6.5,.6],[8.2,.25],[9.7,1]],x),};
{const d=x>7.63&&x<7.685?Math.round(prs*6):0;if(d)o.frame=169+d;o.sprays=puffs.map(p=>({...p,a:p.a/Math.sqrt(Math.max(1,puffs.length-1)),ny:.6162-.0025*d,rc:mob?A*1.12:Math.min(1.12,A*.62),c:cur.c[3]}));}
const nk=o.y+o.scale*.5,f=fill(x);o.items=0;o.level=mix(.02,1,cl((o.frame-48)/54));o.pc=plan[0].c;o.imp=0;if(mob){o.y-=.07*sv;o.scale*=1-.18*sv;}o.refl=ss(7.4,8.2,x);o.hide=ss(4.75,5.15,x)*(1-ss(7.21,7.33,x));
// the funnel comes down and sits in the neck, its stem inside the bottle. Each ingredient lifts its level, then the liquid runs down into the bottle
const bh=o.scale,in_=ss(4.86,5.12,x)*(1-ss(7.1,7.27,x)),fk=bh*1.36,tip=nk-fk*.112+(1-in_)*.5,i0=Math.max(0,plan.findLastIndex(p=>f>=p.a)),now=plan[i0],pv=plan[i0-1],k0=cl((f-now.a)/(now.b-now.a)),lo=.215,end=i0===plan.length-1;
o.hits=[];o.pip={k:fk,y:tip,a:in_,c:pv?lerpC(pv.c,now.c,ss(.02,.45,k0)):now.c,lv:mix(pv?lo:.0,.33,ss(.0,.34,k0))-ss(.36,1,k0)*(end?.33:.33-lo),stir:(1-ss(.3,.9,k0))*ss(0,.05,f+.02),hit:f>now.a&&f<now.a+.05?{ph:(f-now.a)/.05,k:i0+3}:null};
o.items=items(x,time,mob,nk,bh,o.y,{tip,fk,lv:Math.max(.275,o.pip.lv)});
o.flow=null;if(f>.005&&f<1.06){const head=ss(.005,.05,f)*1.02,tail=ss(.97,1.05,f)*1.17,imp=ss(.98,1,head)*(1-ss(.7,1,tail));o.flow={head,tail,w:mix(.68,1,ss(.05,.35,k0))*(end?1:mix(1,.68,ss(.85,1,k0)))};o.imp=imp*.8;o.pc=o.pip.c;
if(imp>.05)for(const h of[0,.33,.66]){const c=time*1.5+h;o.hits.push({ph:c%1,k:Math.floor(c)%97+h*40,amt:.26*imp,c:o.pip.c});}}
return o;}
const LT=[...document.querySelectorAll('.lt')];let intro=0,pt=0,slow=16,prev=0,bad=0;
function tick(ms){requestAnimationFrame(tick);if(document.hidden||!cur)return;const dt=Math.min(.05,(ms-pt)/1000||0);pt=ms;const x=raw();
$('hd').className=(made||App.shop)&&LT.some(e=>{const r=e.getBoundingClientRect();return r.top<44&&r.bottom>44;})?'day solid':scrollY>J.offsetTop+J.offsetHeight-60&&(made||App.shop)?'solid':'';const gone=scrollY>J.offsetTop+J.offsetHeight-innerHeight*.35;if(gone!==away){away=gone;if(sndOn)Snd?.volume(gone?0:.9,.5);}if(App.shop||scrollY>J.offsetTop+J.offsetHeight+80)return;const was=sm;
sr=still?[0,1.75,A0+HA*.5,unwarp(3.7),SR+HOLD_*.5,...[6.6,7.665,8.45,9.75].map(unwarp)].reduce((p,q)=>Math.abs(q-x)<Math.abs(p-x)?q:p):mix(sr,x,1-Math.exp(-dt*7));if(!still&&Math.abs(sr-x)<.0004)sr=x;sm=warp(sr);dens=still?STR[S.str][5]:mix(dens,STR[S.str][5],1-Math.exp(-dt*3));{const f=fill(sm),p=plan.findLast(p=>f>=p.a&&f<p.b),n=p&&f<1?p.n:'';if(n!==pourOf){pourOf=n;if(n){play(NOTE_SOUND[n],.55);play('drip',.9,.05);}}}hear(sm,dt?(sm-was)/dt:0,dt);air(sm,dt);if(was<9.6&&sm>=9.6)App.onsync?.();if(!still&&was<X0+.002&&sm>=X0+.002&&sm<7.9){puff(0);setTimeout(()=>play('petal',.35),650);}if(Stage?.ready())intro=still?9:intro+dt;t0+=still?0:dt;
for(const k of['c','tint'])cur[k]=lerpC(cur[k],col[k],still?1:1-Math.exp(-dt*4));panels(sm,sr);const st=state(sm,t0+12);seat(st,sm);if(Stage)Stage.draw(st);slow=slow*.95+(ms-prev)*.05;prev=ms;if(slow>30&&slow<400&&++bad>50){Stage?.slower();bad=-60;}else if(slow<24)bad=0;}
const fillIn=App.fill=()=>{$('nm').value=S.name;$('ms').value=S.msg;};App.sync=sync;App.sizes=()=>SIZES;App.names=()=>[0,1,2].map(i=>names(by(i)));App.still=still;
sync();cur=structuredClone(col);
// test hook: draw one exact moment
window.__at=async(x,time=20,rw,n=60,sp=99)=>{puffs=[].concat(sp).filter(t=>t<4.6).map((t,i)=>({t,s:i,a:1}));prs=puffs.some(p=>p.t<.15)?1:0;sm=x;sr=rw===undefined?unwarp(x):SR+rw;dens=STR[S.str][5];intro=9;for(let i=0;i<n;i++)state(x,time);cur=structuredClone(col);panels(x,sr);let s=state(x,time);seat(s,x);for(let i=0;i<60;i++){Stage.draw(s);if(Stage.cur()===Stage.want())break;await new Promise(r=>setTimeout(r,30));}Stage.draw(s);return Stage.cur();};
if(Stage){Promise.all(['400 60px "Bon Vivant Serif"','700 60px "Bon Vivant Serif"','60px "Bon Vivant Script"'].map(f=>document.fonts.load(f))).then(()=>document.fonts.ready).then(()=>{wordNow='';sync();});
Stage.load(p=>{pct=p;$('load').textContent=`Preparing the bottle, ${Math.round(p*100)}%`;if(p>=1)$('load').style.opacity=0;});}
else{document.documentElement.classList.add('nogl');$('gl').hidden=true;const im=$('still');im.style.display='block';im.src='i/still.jpg';$('load').hidden=true;}
if(!window.HOLD)requestAnimationFrame(tick);else panels(0);}
