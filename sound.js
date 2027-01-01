// Every sound is made in the browser, no audio files. It stays silent until the visitor turns it on.
function makeSound(ac){
const R=Math.random,sr=ac.sampleRate,now=()=>ac.currentTime+.005;
const out=ac.createGain(),lim=ac.createDynamicsCompressor();lim.threshold.value=-10;lim.ratio.value=8;lim.attack.value=.004;out.gain.value=0;out.connect(lim).connect(ac.destination);
const dry=ac.createGain(),wet=ac.createGain(),rev=ac.createConvolver();dry.connect(out);wet.gain.value=.55;wet.connect(rev).connect(out);
{const n=sr*2.8|0,b=ac.createBuffer(2,n,sr);for(let c=0;c<2;c++){const d=b.getChannelData(c);let l=0;for(let i=0;i<n;i++){const t=i/n;l+=((R()*2-1)-l)*(.75-.6*t);d[i]=l*Math.pow(1-t,3.2)*(i<sr*.012?i/(sr*.012):1);}}rev.buffer=b;}
const NB=(()=>{const b=ac.createBuffer(1,sr*2,sr),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;return b;})();
const env=(g,t,a,p,d)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(p,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);};
const to=(n,w,pan)=>{let e=n;if(pan){const p=ac.createStereoPanner();p.pan.value=pan;n.connect(p);e=p;}e.connect(dry);if(w){const s=ac.createGain();s.gain.value=w;e.connect(s).connect(wet);}};
function tone(f,t,a,p,d,w=.5,type='sine',f2,pan){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+a+d*.6);env(g,t,a,p,d);o.connect(g);to(g,w,pan);o.start(t);o.stop(t+a+d+.05);}
function noise(t,a,p,d,type,f,q=.8,w=.3,f2,pan){const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=NB;s.loop=true;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+a+d*.8);env(g,t,a,p,d);s.connect(b).connect(g);to(g,w,pan);s.start(t,R()*1.5);s.stop(t+a+d+.05);}
// struck glass: a few partials that do not line up, as in a real bottle
function glass(t,f,p,d=.5,pan=0,w=.7){[[1,1,1],[2.71,.5,.6],[5.15,.28,.35],[8.2,.12,.2]].forEach(([m,g,k])=>f*m<16000&&tone(f*m*(1+(R()-.5)*.006),t,.0015,p*g,d*k,w,'sine',0,pan));noise(t,.0008,p*.5,.012,'highpass',6000,.7,.2,0,pan);}
const S={
// one soft sweep of air, left to right, for any change of choice, step or page
swap(t=now(),v=1){noise(t,.05,.13*v,.17,'bandpass',900,.7,.25,3400,-.25);noise(t+.05,.05,.07*v,.16,'bandpass',2400,.8,.3,1300,.3);tone(210,t+.01,.02,.035*v,.14,.2,'sine',330);},
petal(t=now(),v=1){for(let i=0;i<4;i++)noise(t+i*.085+R()*.03,.045,.17*v*(1-i*.16),.13,'bandpass',2300+R()*2600,.6,.35,1500,(R()-.5)*.8);},
snap(t=now(),v=1){noise(t,.0006,.75*v,.022,'bandpass',2600,.7,.3);noise(t+.006,.001,.3*v,.05,'highpass',5200,.7,.3);tone(190,t,.001,.32*v,.055,.2,'triangle',70);for(let i=0;i<5;i++)noise(t+.05+R()*.2,.0006,.07*v*R(),.012,'bandpass',3500+R()*3500,1.2,.3,0,R()-.5);},
squeeze(t=now(),v=1){noise(t,.02,.24*v,.16,'bandpass',3300,.5,.3,6500);noise(t+.05,.05,.15*v,.55,'highpass',5200,.6,.4);for(let i=0;i<9;i++)tone(700+R()*1500,t+.02+R()*.4,.002,.024*v,.03,.3,'sine',1500+R()*1600,R()-.5);},
pepper(t=now(),v=1){for(let i=0;i<8;i++){const q=t+Math.pow(R(),1.4)*.42;tone(1500+R()*1800,q,.001,.11*v,.022,.35,'triangle',900,R()-.5);noise(q,.0006,.2*v,.01,'bandpass',4600,1,.3);}},
clink(t=now(),v=1){glass(t,2110,.11*v,.7);glass(t+.075,2510,.06*v,.55,.3);},
capUp(t=now(),v=1){noise(t,.05,.045*v,.16,'bandpass',2600,2.5,.4,5200);tone(230,t+.13,.002,.22*v,.09,.3,'sine',420);glass(t+.14,1180,.09*v,1.1,.1,.9);glass(t+.17,2960,.035*v,.9,-.2,.9);},
capDown(t=now(),v=1){glass(t,1180,.055*v,.45);noise(t+.07,.0008,.5*v,.018,'bandpass',1900,.8,.25);tone(150,t+.07,.001,.5*v,.12,.2,'sine',62);tone(880,t+.072,.001,.1*v,.05,.4,'triangle',640);glass(t+.15,1580,.03*v,.6);},
paper(t=now(),v=1){noise(t,.12,.17*v,.3,'bandpass',3100,.6,.25,5600,-.35);},
press(t=now(),v=1){noise(t,.002,.9*v,.045,'lowpass',900,.7,.2);noise(t+.02,.02,.14*v,.11,'bandpass',4200,.7,.2);},
pen(t=now(),v=1){noise(t,.004,.32*v*(.7+.5*R()),.04+R()*.03,'bandpass',2700+R()*1500,1.3,.2,3900);},
tick(t=now(),v=1){glass(t,1760,.035*v,.22);},
grain(t=now(),v=1){const a=[2110,2510,2820,3160,3760,4220,5640];glass(t,a[R()*a.length|0]*(1+(R()-.5)*.02),.05*v*(.35+R()*.65),.10+R()*.16,(R()-.5)*1.3,.6);},
drop(t=now(),v=1){const f=320+R()*620;tone(f,t,.004,.10*v*(.4+R()*.6),.055+R()*.05,.3,'sine',f*(1.5+R()*.7),(R()-.5)*.5);},
drip(t=now(),v=1,lv=.5){const f=420+lv*520+R()*90;tone(f,t,.002,.20*v,.10,.55,'sine',f*2.1,(R()-.5)*.2);tone(f*2.7,t+.018,.001,.05*v,.09,.7,'sine',f*3.6);noise(t,.0008,.10*v,.012,'bandpass',3800,.9,.4);tone(f*1.25,t+.09,.002,.07*v,.07,.6,'sine',f*2.3,.15);},
spray(t=now(),v=1){noise(t,.0008,.14*v,.02,'bandpass',1500,1,.2);noise(t+.035,.03,.26*v,.95,'highpass',3000,.5,.5,5200);noise(t+.035,.05,.10*v,.6,'bandpass',1500,.5,.4,2600);},
reveal(t=now(),v=1){S.spray(t,v);[523.25,587.33,783.99,1174.66].forEach((f,i)=>{const q=t+.55+i*.19;tone(f,q,.004,.13*v,1.7,.9);tone(f*2,q,.003,.045*v,1.1,.9);tone(f*3.01,q,.002,.016*v,.6,.9);});for(let i=0;i<26;i++)tone(3200+R()*6500,t+.6+R()*1.9,.01,.008*v,.35,.9,'sine',0,R()*2-1);},
bag(t=now(),v=1){[783.99,1174.66].forEach((f,i)=>{tone(f,t+i*.13,.003,.13*v,1.1,.8);tone(f*2,t+i*.13,.003,.04*v,.7,.8);});}};
// beds: a warm held chord, air that follows the scroll, and liquid that follows the filling
const bed=(type,f,q)=>{const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=NB;s.loop=true;b.type=type;b.frequency.value=f;b.Q.value=q;g.gain.value=0;s.connect(b).connect(g);to(g,.3);s.start();return{b,g:g.gain};};
const air=bed('bandpass',500,.5),liq=bed('bandpass',620,1.1);
const pg=ac.createGain(),pf=ac.createBiquadFilter();pg.gain.value=0;pf.type='lowpass';pf.frequency.value=700;pf.connect(pg);to(pg,.5);
const V=[[1,-4],[1,5],[1.5,-3],[1.5,4],[2,3],[2.25,-4]].map(([m,c],i)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=i<4?'triangle':'sine';o.detune.value=c;g.gain.value=[.3,.3,.2,.2,.10,.07][i];o.frequency.value=130.8*m;o.connect(g).connect(pf);o.start();return{o,m};});
const ROOT={Floral:130.81,Woody:110,Citrus:146.83,Fresh:123.47,Spicy:98,Amber:116.54,Musky:103.83};
const g=(p,v,k=.12)=>p.setTargetAtTime(v,ac.currentTime,k);let dc=0;
return{S,ac,volume:(v,k=.25)=>g(out.gain,v,k),root:f=>V.forEach(o=>g(o.o.frequency,(ROOT[f]||130.8)*o.m,.5)),
// x = scroll position in screens, v = how fast it moves, dt = seconds since last call
bed(x,v,dt,warm){const s=Math.min(1,Math.abs(v)*.55);g(air.g,s*.055);g(air.b.frequency,360+s*1300);
const fill=x>5.42&&x<7.12?.45+.55*Math.min(1,Math.abs(v)*1.6):0;g(liq.g,fill*.11,.09);g(liq.b.frequency,520+(x-5.3)*330);
g(pg.gain,x<.05?.035:.05+.045*warm,.8);g(pf.frequency,520+warm*900+(x>1&&x<5?160:0),.8);
dc+=fill*17*dt;while(dc>1){dc--;S.drop(now()+R()*.06,fill);}}};}
const NOTE_SOUND={bergamot:'squeeze',lemon:'squeeze',mandarin:'squeeze',neroli:'petal',pepper:'pepper',rose:'petal',jasmine:'petal',geranium:'petal',lavender:'petal',ylang:'petal',sandalwood:'snap',cedarwood:'snap',vetiver:'snap',vanilla:'snap'};
let Snd=null,sndOn=false;
const play=(n,v,x)=>{if(sndOn&&Snd&&Snd.ac.state==='running')Snd.S[n](undefined,v,x);};
// moments on the way down (and back up): [position, sound going down, sound going up]
const CUES=[[.72,'capUp','capDown'],[1.5,'petal','petal'],[2.05,'clink',null],[7.56,'clink','clink'],[7.62,'snap','tick'],[7.92,'capDown','capUp'],[8.05,'paper','paper'],[8.33,'press','paper'],[9.3,'reveal',null]];
