// Opened by double-click, pictures come from offline.js, because browsers block them for local files.
const U=p=>(window.OFFLINE&&OFFLINE[p])||p;
// The stage: smoke, light, the turning bottle (pre-rendered frames), grains and floating ingredients.
let Stage=null;try{Stage=(()=>{
const LAST=169,PR0=170,PRN=6,FR=176,TALL=103,KZ=50/70,FW=760,FH=1160,AW=1010; // frames from TALL on show more room above the bottle, for the sprayer and the cap
 // colour frame, plus a small mask beside it (red = liquid, green = metal and label, blue = whole bottle)
const cv=document.getElementById('gl'),gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:!!window.KEEP});
if(!gl)return null;
const N3=`
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}`;
const QV=`#version 300 es
in vec2 p;out vec2 v;uniform vec4 box;void main(){v=p*.5+.5;gl_Position=vec4(box.xy+p*box.zw,0,1);}`;
const H=`#version 300 es
precision highp float;in vec2 v;out vec4 o;`;
function prog(vs,fs){const P=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const S=gl.createShader(t);gl.shaderSource(S,s);gl.compileShader(S);if(!gl.getShaderParameter(S,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(S));gl.attachShader(P,S);}gl.bindAttribLocation(P,0,vs.includes(' p0;')?'p0':'p');gl.linkProgram(P);const c={};return{P,u:k=>c[k]??=gl.getUniformLocation(P,k)};}
// smoke is drawn small, then enlarged. r = smoke, g = nearer wisps
const smoke=prog(QV,H+N3+`uniform float t,burst,asp,sc;uniform vec2 c;
void main(){vec2 q=(v-c)*vec2(asp,1.);float r=length(q*vec2(1.,.8));
float dr=q.x<0.?-1.:1.,ex=max(0.,asp*.5-abs(q.x)); // rolls in from the left and right edges towards the bottle
vec2 p=q*2.1+vec2(dr*(t*.075+burst*.55)+(q.x<0.?-4.1:7.3),-t*.018-sc*.25);
vec2 a=vec2(fb(p*1.1+vec2(0.,t*.03)),fb(p*1.1+vec2(5.2,1.3-t*.025)));
vec2 b=vec2(fb(p+3.2*a+vec2(1.7,9.2)),fb(p+3.2*a+vec2(8.3,2.8)));
float f=fb(p+2.7*b);float w=1.-abs(2.*fb(p*1.5+3.6*b+4.)-1.);
float edge=burst*asp*.5+.22*(b.x-.5)*smoothstep(0.,.3,burst);float m=smoothstep(edge*1.12,edge*.22-.05,ex)*smoothstep(.02,.20,abs(q.x));
float d=smoothstep(.38,.86,f*.75+b.y*.42)*m;float k=pow(w,7.)*smoothstep(.3,.75,b.x+.1)*m;
o=vec4(d*.8+k*.42,pow(w,12.)*smoothstep(.45,.8,a.y)*m,b.x,1.);}`);
const back=prog(QV,H+`uniform sampler2D S,W,C,D;uniform vec3 tint,lit;uniform float amt,glow,asp,word,solid,bm,zm,warm;uniform vec2 c;uniform vec4 wb;
void main(){vec4 s=texture(S,v);vec2 q=(v-c)*vec2(asp,1.);float r=length(q*vec2(.8,1.));
float hl=exp(-r*r*3.2),core=exp(-r*r*11.);
// a round brass-rimmed stage in low mist, its light changing from emerald to slate to dusk; it slowly comes closer as the page scrolls
vec2 cu=(v-.5)*(asp>1.6?vec2(1.,1.6/asp):vec2(asp/1.6,1.));cu=(cu-vec2(0.,-.035))/zm+vec2(.5,.465);cu.y=1.-cu.y;
vec3 K=mix(textureLod(C,cu,.4).rgb,textureLod(D,cu,.4).rgb,bm);float sd=mix(1.,.60,smoothstep(.40,1.1,abs(q.x)));if(asp<1.)sd=mix(.55,.85,smoothstep(.22,.5,v.y));
K=pow(K,vec3(1.18));vec3 base=K*sd+lit*(hl*.012+core*.035)*glow;
vec2 wq=(v-wb.xy)/wb.zw*.5+.5;float wa=0.;if(wq.x>0.&&wq.x<1.&&wq.y>0.&&wq.y<1.)wa=texture(W,vec2(wq.x,1.-wq.y)).a;
vec4 wt=texture(W,vec2(wq.x,1.-wq.y));base=mix(base,mix(base*1.7+lit*.16+.02,wt.rgb/max(wt.a,.01)*1.55,solid),wa*word);
float side=.35+.65*smoothstep(-.9,.7,q.x*.55+q.y);
vec3 sm=mix(tint*.55,lit*1.15,clamp(core*1.2+s.r*.35,0.,1.));
vec3 col=base+sm*s.r*amt*(.62+.62*smoothstep(.10,.70,abs(q.x)/(asp*.5)))*mix(side,1.,.5)*1.25;
float fy=smoothstep(.0,.26,v.y);col*=mix(.80,1.,fy);
col*=1.-.55*smoothstep(.55,1.25,length(q*vec2(.75,1.)));
float pk=max(col.r,max(col.g,col.b))+1e-4;col*=(1.-exp(-pk*1.35))/pk;col+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5)-.5)/170.;o=vec4(col,1.);}`);
const bottle=prog(QV,H+N3+`uniform sampler2D F,L;uniform vec3 c0,c1,c2,cm,lit,ppr;uniform vec3 pc;uniform float kz,imp,lev,hide,rf;uniform float tx,mixp,swirl,t,lab,dim,warm,sweep;
void main(){vec2 tv=v;vec2 v=(tv-vec2(.5,.395))/kz+vec2(.5,.395);vec2 u=vec2(tv.x*${(FW/AW).toFixed(5)},1.-tv.y);vec3 C=texture(F,u).rgb;C*=C;
vec3 M=texture(F,vec2(${(FW/AW).toFixed(5)}+tv.x*${((AW-FW)/AW).toFixed(5)},(1.-tv.y)*.3293)).rgb;
float op=smoothstep(.35,.65,M.g),liq=smoothstep(.3,.7,M.r),sil=smoothstep(.3,.7,M.b);
float mx=max(C.r,max(C.g,C.b)),mn=min(C.r,min(C.g,C.b));float sat=(mx-mn)/(mx+.004);
float w=smoothstep(.62,.86,sat)*(1.-op)*smoothstep(.006,.03,mx);w=max(w,liq*smoothstep(.45,.7,sat));
float y=(.848-(1.-v.y))/.3286;vec2 q=vec2(v.x*2.2,y*2.2);
vec2 a=vec2(n(q*1.7+t*.12),n(q*1.7+7.-t*.1));vec2 b=vec2(n(q*2.3+3.*a+t*.07),n(q*2.3+3.*a+11.));
float yy=y+(b.x-.5)*swirl*.9+(a.y-.5)*swirl*.5;
vec3 lay=mix(c0,c1,smoothstep(.31,.39,yy));lay=mix(lay,c2,smoothstep(.71,.79,yy));
float fil=pow(1.-abs(2.*b.y-1.),5.)*swirl;lay=mix(lay,cm*(.86+.32*b.x),mixp);
float dn=max(0.,lev-y),px=(v.x-.5)*2.+(b.x-.5)*.5*smoothstep(0.,.4,dn);float pl=imp*exp(-pow(px/(.07+dn*.85),2.))*exp(-dn*3.2)*smoothstep(.25,.7,b.y+.25*exp(-dn*8.));lay=mix(lay,pc*1.08,clamp(pl*1.3,0.,1.));
float rip=imp*exp(-dn*26.)*(.5+.5*sin(abs(v.x-.5)*70.-t*9.))*exp(-abs(v.x-.5)*4.);
float lum=dot(C,vec3(.35,.5,.15));vec2 g=(v-vec2(.5,.36))*vec2(1.9,2.5);float glo=exp(-dot(g,g)*2.2);
float Lu=lum/(1.+lum*1.9);vec3 deep=lay*lay*lay;vec3 liqc=mix(deep,lay*lay,smoothstep(.05,.42,Lu))*(Lu*2.7+.012)+(deep*.8+lay*lay*.2)*(lit*.6+.4)*(.04+glo*(.33+.05*warm))*(.5+.9*smoothstep(-.05,.9,y))*liq+lay*lay*fil*.22*liq+lay*(rip*.5+pl*.10)*liq+vec3(1.,.9,.75)*smoothstep(.35,.9,mn)*.7;
C=mix(C,pow(C,vec3(.74))*1.2,op);C=C/(1.+C*.55);liqc*=mix(.24,1.18,smoothstep(-.04,.80,y))*mix(.62,1.,smoothstep(.60,.18,abs(v.x-.53)*1.6));liqc=mix(vec3(dot(liqc,vec3(.35,.5,.15))),liqc,1.12)*vec3(.92,.86,.80);
{float gs=pow(n(vec2(v.x*300.+b.x*9.,v.y*430.-t*.9+a.y*9.)),21.)*(.35+.65*sin(t*2.+v.x*90.+v.y*60.));liqc+=vec3(1.,.80,.48)*max(gs,0.)*1.5*liq*b.y*b.y*1.6;}vec3 col=mix(C*mix(vec3(1.),lit*1.25+.12,.35),liqc,w);
if(lab>0.){vec2 l=(v-vec2(.538,.352+.014*(1.-lab)+.017*(v.x-.538)))/vec2(.285,.117)+.5,b=(abs(l-.5)-.5)*vec2(.285*.655,.117);float sd=max(b.x,b.y);
col*=1.-lab*.55*smoothstep(.022,-.004,max(b.x,b.y+.004));if(sd<0.){vec4 T=texture(L,vec2(l.x,1.-l.y));vec3 pap=ppr*(1.-tx*.30*(.5*n(l*vec2(26.,300.))+.5*n(l*vec2(300.,40.))))*(.75+.45*warm)*(.84+.3*l.y);
float gld=.55+.9*pow(.5+.5*sin(l.x*5.+l.y*3.+.4),3.);vec3 k=mix(pap,pow(T.rgb/max(T.a,.01),vec3(2.))*mix(1.,gld,step(.3,T.r/max(T.a,.01))),T.a);k=mix(k,vec3(.86,.58,.26)*gld,smoothstep(-.0032,-.0022,sd));col=mix(col,k,lab);}}
float sw=exp(-pow((v.x+v.y*.35-sweep)*9.,2.));col+=lit*sw*sil*(.10+op*.25);
float al=max(op,sil*mix(.34,.80,liq))*smoothstep(0.,.2,dim)*smoothstep(.0,.03,tv.x)*smoothstep(1.,.97,tv.x);{float kp=1.-hide*smoothstep(-.004,.006,v.y-mix(.656,.633,step(.13,abs(v.x-.5))));col*=kp;al*=kp;}col*=smoothstep(.0,.03,tv.x);if(kz<1.){float tf=smoothstep(.995,.86,tv.y);col*=tf;al*=tf;}float m=rf>0.?rf*smoothstep(.36,.03,v.y):1.;o=vec4(sqrt(max(col,0.))*dim,al*min(1.,dim*1.2))*m;}`);
const quad=prog(`#version 300 es
in vec2 p;out vec2 v;uniform vec4 box;uniform vec2 rot;uniform float asp;void main(){v=p*.5+.5;vec2 q=mat2(rot.x,rot.y,-rot.y,rot.x)*p*box.w;gl_Position=vec4(box.xy+q/vec2(asp,1.),0,1);}`,H+`uniform sampler2D T;uniform float a,b,br;uniform vec3 lit;uniform vec2 rot;
void main(){vec2 u=vec2(v.x,1.-v.y);vec4 c=textureLod(T,u,b);vec2 ld=mat2(rot.x,-rot.y,rot.y,rot.x)*vec2(.5,.7);float e=c.a-textureLod(T,u+vec2(ld.x,-ld.y)*.05,b+1.5).a;
vec3 k=c.rgb/max(c.a,.01);k=pow(k,vec3(1.35))*br*(lit*.55+.5)+lit*max(e,0.)*.75*br;o=vec4(k*c.a,c.a)*a;}`);
// liquid: one steady stream that leaves the funnel stem inside the bottle and lands on the surface
const SEG=150,stream=prog(`#version 300 es
in vec2 p;uniform vec2 p0,p2;uniform float wk, asp,bh,t,head,tail,seed;out vec2 q;out float al,wd;
vec2 path(float u){return mix(p0,p2,u);}
void main(){float u=p.x;vec2 a=path(u),d=path(min(1.,u+.004))-path(max(0.,u-.004));d=normalize(d+vec2(0.,-1e-5));
float w=wk*mix(.0205,.0125,smoothstep(0.,.45,u));w*=1.+.09*sin(u*17.-t*11.+seed)+.06*sin(u*39.-t*19.+seed*3.);w*=mix(1.,2.1,smoothstep(.955,1.,u));
float e=min((head-u)/.05,1.);w*=e<=0.?0.:sqrt(max(0.,1.-(1.-e)*(1.-e)))*(1.+.5*exp(-pow((head-u-.03)/.02,2.))*step(head,.99));
float f=(u-tail)/.16;w*=tail<=0.?1.:clamp(f,0.,1.);a.x+=.0035*sin(u*7.-t*4.+seed)*u*bh;
wd=w*bh;al=w>0.0008?1.:0.;q=vec2(p.y,u);vec2 n=vec2(-d.y,d.x);a+=n*p.y*w*bh;gl_Position=vec4(a.x/asp+0.,a.y,0.,1.);}`,`#version 300 es
precision highp float;in vec2 q;in float al,wd;out vec4 o;uniform vec3 c,lit;uniform float t,ox,seed;${N3}
void main(){if(al<.5)discard;float x=q.x,z=sqrt(max(0.,1.-x*x));float w1=n(vec2(x*1.4+seed,q.y*16.-t*5.)),w2=n(vec2(x*2.6+seed,q.y*44.-t*9.));
float nx=x+(w1-.5)*.9*z+(w2-.5)*.35*z;float fr=pow(1.-z,2.2);
vec3 deep=c*c*c,cc=c*c;vec3 k=mix(deep*.5,cc*1.05,smoothstep(-.9,.75,-nx*.6+z*.55+(w1-.5)));
k+=(deep*.6+cc*.4)*lit*1.1*exp(-pow((nx-.28)*3.2,2.));
float sp=exp(-pow((nx+.52)*9.,2.))+.65*exp(-pow((nx-.70)*13.,2.))+.5*smoothstep(.80,.94,w2+.16*w1);
k+=mix(lit,vec3(1.,.95,.86),.6)*sp*.85+lit*cc*fr*.8;float a=smoothstep(1.,.86,abs(x));k=k/(1.+k*.28);o=vec4(sqrt(k)*a,a*.94);}`);
const splash=prog(`#version 300 es
in vec4 p;uniform vec2 hit;uniform float asp,bh,ph,k,amt,px;out float al;void main(){float a=(fract(p.z*17.+k*.37)-.5)*2.;vec2 q=vec2(a*(.02+.17*ph),(.05+.15*fract(p.w*9.+k*.61))*4.*ph*(1.-ph)*(1.-.5*abs(a)));
gl_Position=vec4((hit.x+q.x*bh)/asp,hit.y+q.y*bh,0.,1.);al=p.w<amt?1.-ph*.5:0.;gl_PointSize=al>0.?(1.6+4.6*p.z*p.z)*px:0.;}`,`#version 300 es
precision mediump float;in float al;out vec4 o;uniform vec3 c,lit;void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q);if(d>1.||al<=0.)discard;vec3 k=c*c*(.5+.6*sqrt(1.-d))+lit*exp(-dot(q+vec2(.35,.4),q+vec2(.35,.4))*9.);float a=al*smoothstep(1.,.6,d);o=vec4(sqrt(k)*a,a);}`);
// the glass mixing funnel. It is drawn in two passes, so an ingredient can sit inside it: side 0 = back wall and back rim, side 1 = liquid, front wall and front rim
const funnel=prog(`#version 300 es
in vec2 p;out vec2 v;uniform vec2 tip;uniform float asp,bh;void main(){v=vec2(p.x*.29,p.y*.25+.23);gl_Position=vec4((tip.x+v.x*bh)/asp,tip.y+v.y*bh,0.,1.);}`,`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform vec3 c,lit;uniform float lv,a,px,t,side,stir;${N3}
const float R=.42,RX=.235,RY=.030;
float wd(float y){float k=clamp((y-.145)/.215,0.,1.),b=(sqrt(k*k+.006)-.0775)/.9255;b-=.10*smoothstep(.72,1.,k)*(1.-k)*2.;return mix(.0165,.0245,smoothstep(0.,.10,y))+(RX-.0245)*b;}
float z_(float x){return sqrt(max(0.,1.-x*x));}
void add(inout vec4 d,vec3 k,float al){d=vec4(k*al,al)+d*(1.-al);}
float ring(vec2 q,vec2 r,float th){float l=length(q/r);float gr=length(q/(r*r))/max(l,.001);return smoothstep(th+px,th-px,abs(l-1.)/max(gr,.001));}
void main(){vec2 q=v-vec2(0.,R);float el=length(q/vec2(RX,RY)),y=v.y,w=wd(min(y,R)),e=abs(v.x)/w,x=v.x/w;
float body=smoothstep(w+px,w-px,abs(v.x))*step(0.,y)*step(y,R),mouth=smoothstep(1.02,.98,el);vec4 d=vec4(0.);vec3 cc=c*c,gold=vec3(.80,.53,.24);
float gz=.35+.65*pow(.5+.5*cos(q.x*13.+1.2),2.);vec3 au=gold*(.10+.55*gz)+vec3(1.,.84,.58)*pow(gz,6.)*.9;
if(side<.5){add(d,lit*.10,.20*max(body,mouth));add(d,lit*(.25+.4*smoothstep(-.2,1.,q.x/RX)),.22*mouth*smoothstep(-.6,1.,q.y/RY));
if(q.y>-.002)add(d,au*.75,ring(q,vec2(RX,RY),.0042));}
else{float wi=max(w-.0075,.003),rx=max(wd(lv)-.0075,.003);vec2 s=vec2(v.x,y-lv);float ry=rx*.125,sl=length(s/vec2(rx,ry));
float surf=smoothstep(1.03,.97,sl)*step(.13,lv),liq=smoothstep(wi+px,wi-px,abs(v.x))*step(.004,y)*max(step(y,lv),0.);
float xi=v.x/wi,z=sqrt(max(0.,1.-min(1.,xi*xi)));
if(liq>0.){float an=asin(clamp(xi,-1.,1.));float f=n(vec2(an*1.6-t*1.1,y*17.+an*1.5+t*.35)),f2=n(vec2(an*3.4-t*1.9+f*2.,y*38.+t*.6));
vec3 k=mix(cc*c*.45,cc*1.55,smoothstep(-.75,.8,xi*.55+z*.45+(f-.5)*1.1));k+=cc*.65*pow(1.-abs(2.*f2-1.),6.)*(.35+stir);k*=.72+.5*smoothstep(lv-.16,lv,y);k*=mix(.45,1.,smoothstep(0.,.45,z));add(d,k,liq*mix(.80,.92,smoothstep(.12,.05,y)));}
if(surf>0.){vec2 u=s/vec2(rx,ry);float ag=atan(u.y,u.x),r=length(u);float sp=.5+.5*sin(ag*2.+r*7.-t*3.2);
vec3 k=mix(cc*.75,cc*1.7+.05,sp*.6*smoothstep(0.,.5,r)+.25)+vec3(1.,.95,.86)*pow(sp,9.)*.22*(.3+stir)*r;k+=lit*.35*smoothstep(.90,.985,r)*smoothstep(1.02,.99,r);add(d,k,surf*.93);}
float s1=exp(-pow((x+.60)*9.,2.))*smoothstep(.10,.2,y),s2=exp(-pow((x-.74)*13.,2.)),s3=exp(-pow((x+.36)*22.,2.))*smoothstep(.2,.3,y);
float fr=pow(min(e,1.),9.);add(d,mix(lit,vec3(1.),.5),body*clamp(fr*.62+s1*.42+s2*.30+s3*.18,0.,.9));
if(y<.145){add(d,vec3(1.,.97,.92),body*(.55*exp(-pow((x+.42)*4.5,2.))+.30*exp(-pow((x-.62)*6.,2.))+.10));}
add(d,mix(lit,vec3(1.),.5),body*.30*exp(-pow((y-.362)/.004,2.))*(.4+.6*z_(x)));
{float gw=mix(.056,.0335,smoothstep(.129,.133,y)),b=smoothstep(gw+px,gw-px,abs(v.x))*smoothstep(.116-px,.116+px,y)*smoothstep(.150+px,.150-px,y);float gx=v.x/gw;add(d,gold*(.10+.4*sqrt(max(0.,1.-gx*gx)))+vec3(1.,.82,.52)*(exp(-pow((gx+.5)*6.,2.))+.5*exp(-pow((gx-.62)*8.,2.))),b);}
if(q.y<.002)add(d,au,ring(q,vec2(RX,RY),.0058));}
vec3 k=d.rgb/max(d.a,.001);k=k/(1.+k*.22);o=vec4(sqrt(max(k,0.))*d.a,d.a)*a;}`);
const ember=prog(`#version 300 es
in vec4 p;uniform float t,sc,amt,px;uniform vec3 lit;out vec3 k;out float bl;void main(){float d=.3+p.z*1.5;vec2 q=vec2(p.x+.03*sin(t*.4+p.w*30.),fract(p.y+t*.012*d+sc*.10*d));bl=p.z*p.z;gl_Position=vec4(q*2.4-1.2,0,1);gl_PointSize=(1.4+bl*bl*15.)*px*(.6+.8*p.w);
float tw=.45+.55*sin(t*(.8+p.w)+p.x*60.);k=lit*tw*(p.w<amt?1.:0.)*mix(.95,.10,bl);}`,`#version 300 es
precision mediump float;in vec3 k;in float bl;out vec4 o;void main(){float d=length(gl_PointCoord*2.-1.);o=vec4(k*mix(exp(-d*d*4.),smoothstep(1.,.8,d),bl),0.);}`);
const front=prog(QV,H+`uniform sampler2D S;uniform vec3 lit;uniform float amt,asp;uniform vec2 c;void main(){vec4 s=texture(S,v);vec2 q=(v-c)*vec2(asp,1.);float m=smoothstep(-.02,-.42,q.y)*.9+.12;o=vec4(lit*(s.g*.45+s.r*m*.40)*amt*exp(-dot(q,q)*2.2),0.);}`);
// one push of the sprayer: a soft cone of mist that opens, drifts and thins, with fine lit droplets in it. t = seconds since the push
const mist=prog(`#version 300 es
in vec2 p;out vec2 v;uniform vec2 at,dir;uniform float asp,rc;void main(){v=vec2(p.x*.95+.75,p.y*.95);vec2 q=at+mat2(dir.x,dir.y,-dir.y,dir.x)*v*rc;gl_Position=vec4(q.x/asp,q.y,0.,1.);}`,`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform float t,sd,am;uniform vec3 c,lit;${N3}
void main(){float a=v.x,on=smoothstep(.0,.05,t);vec2 w=v*3.1-vec2(t*.34,t*.05)+sd*vec2(3.7,5.3);vec2 f=vec2(fb(w+vec2(0.,t*.11)),fb(w+vec2(5.2,1.3)));float n1=fb(w*1.25+2.4*f),n2=fb(w*2.6+3.*f+7.);
float fr=1.02*(1.-exp(-t*4.2)),b=v.y+(f.y-.5)*.16*smoothstep(.1,.8,a)-.05*a*a;
float cw=.012+a*.235,cone=exp(-pow(b/cw,2.)*1.25)*step(0.,a)*smoothstep(fr+.03,fr-.22,a);
float jet=cone*on*smoothstep(.62,.34,t-a*.24)*(.42+.58*exp(-a*3.))*(.55+.9*n(vec2(atan(v.y,max(a,.001))*46.,a*7.-t*16.)));
float g=1.-exp(-t*2.1);vec2 m=vec2(mix(.14,.70,g)+t*.028,.045*g+t*.014);vec2 r=vec2(mix(.10,.52,g)+t*.03,mix(.05,.33,g)+t*.03);
vec2 e=(v+(f-.5)*.34*g-m)/r;float cl=exp(-dot(e,e)*1.35)*smoothstep(.08,.5,t)*exp(-max(t-.6,0.)*.40);cl*=.20+1.25*smoothstep(.34,.72,n1)+.5*pow(1.-abs(2.*n2-1.),5.);
float d=jet*.95+cl*.80;d*=smoothstep(1.68,1.35,a)*smoothstep(.94,.7,abs(v.y))*smoothstep(4.6,3.2,t);float al=1.-exp(-d*1.15);
vec3 k=mix(mix(vec3(1.,.955,.88),lit,.45),c*1.1+.08,.20+.25*n2)*(.80+.45*n1);k+=vec3(1.,.9,.7)*exp(-dot(v,v)*140.)*on*smoothstep(.6,.2,t);k=k/(1.+k*.22);o=vec4(k*al,al*.94)*am;}`);
const drops=prog(`#version 300 es
in vec4 p0;uniform vec2 at,dir;uniform float asp,rc,t,px,sd,am;out vec3 k;out float st;
float h(float x){return fract(sin(x*91.7)*4371.3);}
void main(){vec4 p=fract(p0+sd*vec4(.137,.271,.389,.457));float r=h(p.x*7.+p.w),g=t-.05-p.x*.38,life=1.4+2.8*p.w;float sp=.22+.95*p.y,an=(p.z-.5)*(.44+.5*r*r);float s=sp*(1.-exp(-max(g,0.)*3.1));
vec2 q=vec2(s*cos(an),s*sin(an));q+=vec2(sin(g*1.3+p.z*40.),cos(g*1.1+p.y*50.))*.022*g;q+=vec2(.03,.022-.055*r)*g*sqrt(max(g,0.));
vec2 w=at+mat2(dir.x,dir.y,-dir.y,dir.x)*q*rc;gl_Position=vec4(w.x/asp,w.y,0.,1.);float big=step(.90,r);
float vis=step(0.,g)*smoothstep(life,life*.45,g)*smoothstep(0.,.05,g);float tw=.25+.95*pow(.5+.5*sin(t*(3.+7.*r)+p.z*60.),3.);
gl_PointSize=vis>.001?(1.5+2.2*p.w*p.w+big*15.)*px:0.;st=big;k=mix(vec3(1.,.93,.78),vec3(1.,.74,.36),p.y*.8)*vis*tw*.93*am;}`,`#version 300 es
precision mediump float;in vec3 k;in float st;out vec4 o;void main(){vec2 q=abs(gl_PointCoord*2.-1.);float d=length(q);float a=exp(-d*d*4.);a=mix(a,(exp(-d*d*60.)+.75*exp(-q.x*22.)*exp(-q.y*3.6)+.75*exp(-q.y*22.)*exp(-q.x*3.6))*smoothstep(1.,.7,d),st);o=vec4(k*a,0.);}`);
const buf=(d)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return b;};
let sd=7;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,rnd=n=>Float32Array.from({length:n*4},R);
const bq=buf(new Float32Array([-1,-1,1,-1,-1,1,1,1])),bg=buf(rnd(70)),be=buf(rnd(420)),bd=buf(rnd(760)),bs=buf(Float32Array.from({length:(SEG+1)*4},(_,i)=>i%2?(i%4===1?-1:1):(i>>2)/SEG));
const use=(b,n)=>{gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,n,gl.FLOAT,false,0,0);};
function tex(src,mip){const T=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,T);for(const[k,x]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,x);if(src)put(T,src,mip);return T;}
function put(T,src,mip){gl.bindTexture(gl.TEXTURE_2D,T);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!mip);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);if(mip)gl.generateMipmap(gl.TEXTURE_2D);}
const one=new ImageData(1,1),tF=tex(one),tL=tex(one,true),tW=tex(one,true),tS=tex(null);const fbo=gl.createFramebuffer();
const tB=['emerald','slate','dusk'].map(n=>{const T=tex(one,true),m=new Image();m.onload=()=>put(T,m,true);m.src=U(`i/bg_${n}.jpg`);return T;});let wA=.25;
let W=0,Ht=0,sw=0,shh=0,dpr=1,q=1;
function size(){dpr=Math.min(devicePixelRatio||1,cv.clientWidth>1500?1.25:1.6)*q;const w=Math.round(cv.clientWidth*dpr),h=Math.round(cv.clientHeight*dpr);if(w===W&&h===Ht)return;W=cv.width=w;Ht=cv.height=h;sw=Math.max(2,Math.round(Math.min(w*.42,680)));shh=Math.round(sw*h/w);gl.bindTexture(gl.TEXTURE_2D,tS);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,sw,shh,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tS,0);}
// frames: files are fetched once, only those near the current one stay decoded
const blobs=[],maps=new Map(),busy=new Set(),KEEPN=innerWidth<821?22:36;let shown=-1;
const src=i=>U(`f/${String(i).padStart(3,'0')}.webp`);
async function load(done){const ord=[];for(const s of[8,4,2,1])for(let i=0;i<FR;i+=s)if(!ord.includes(i))ord.push(i);let k=0,n=0;const run=async()=>{while(k<ord.length){const i=ord[k++];try{const r=await fetch(src(i));if(r.ok)blobs[i]=await r.blob();}catch{}done(++n/FR);}};await Promise.all([1,2,3,4,5,6].map(run));}
async function dec(i){if(maps.has(i)||busy.has(i)||!blobs[i])return;busy.add(i);try{const m=await createImageBitmap(blobs[i]);maps.set(i,m);if(maps.size>KEEPN){let f=-1,d=0;for(const j of maps.keys()){const e=Math.abs((j>LAST?138:j)-want);if(e>d){d=e;f=j;}}maps.get(f).close?.();maps.delete(f);}}catch{}busy.delete(i);}
let want=0,goal=0;function frame(x){goal=Math.round(x);want=goal>LAST?138:Math.max(0,goal);if(want>112&&want<150)for(let k=0;k<PRN;k++)dec(PR0+k); // frames 170 on: the sprayer button going down
if(goal>LAST&&maps.has(goal)){if(shown!==goal){put(tF,maps.get(goal));shown=goal;}return shown;}for(let k=0;k<6;k++){dec(want+k);dec(want-k);}if(maps.size&&blobs.length){let b=-1,d=1e9;for(const j of maps.keys()){if(j>LAST)continue;const e=Math.abs(j-want);if(e<d){d=e;b=j;}}if(b!==shown&&b>=0){put(tF,maps.get(b));shown=b;}if(d>6)for(let e=0;e<FR;e++){if(blobs[want-e]){dec(want-e);break;}if(blobs[want+e]){dec(want+e);break;}}}else for(let e=0;e<FR;e++)if(blobs[e]){dec(e);break;}return shown;}
const ing={};function ingTex(n){if(ing[n])return ing[n];const o=ing[n]={T:null};const m=new Image();m.onload=()=>{o.T=tex(m,true);};m.src=U(`i/${n}.webp`);return o;}
const bind=(P,k,T,u)=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,T);gl.uniform1i(P.u(k),u);};
const f1=(P,o)=>{for(const k in o){const x=o[k],l=P.u(k);x.length===4?gl.uniform4fv(l,x):x.length===3?gl.uniform3fv(l,x):x.length===2?gl.uniform2fv(l,x):gl.uniform1f(l,x);}};
const full=[0,0,1,1];
function draw(s){size();const asp=W/Ht,c=[s.x*.5+.5,s.y*.5+.5];frame(s.frame);
gl.disable(gl.BLEND);gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.viewport(0,0,sw,shh);gl.useProgram(smoke.P);use(bq,2);f1(smoke,{box:full,t:s.t,burst:s.burst,asp,sc:s.sc,c});gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,Ht);
gl.useProgram(back.P);bind(back,'S',tS,0);bind(back,'W',tW,1);const bi=Math.min(1,Math.floor(s.bg));bind(back,'C',tB[bi],2);bind(back,'D',tB[bi+1],3);const wh=s.wordW*wA*asp;f1(back,{zm:s.zm,bm:s.bg-bi,solid:s.solid,warm:s.warm,box:full,tint:s.tint,lit:s.lit,amt:s.amt,glow:s.glow,asp,word:s.word,c,wb:[c[0],c[1]+s.wordY,s.wordW,wh]});gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
const bh=s.scale,bw=bh*FW/FH/asp,by=s.y+.21*bh;
const items=(sg,fn=false)=>{gl.useProgram(quad.P);use(bq,2);for(const q of s.items){if((q.z<0)!==(sg<0)||q.a<.01||!!q.fn!==fn)continue;const o=ingTex(q.n);if(!o.T)continue;bind(quad,'T',o.T,0);f1(quad,{box:[s.x+q.x/asp,s.y+q.y,0,q.s],rot:[Math.cos(q.r),Math.sin(q.r)],asp,a:q.a,b:q.b,br:q.br,lit:s.lit});gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}};
const hy=by+bh*(-.685+.651*s.level),hit=[s.x*asp,hy];
const w=s.flow;if(w&&s.pip.y>hy){gl.useProgram(stream.P);use(bs,2);f1(stream,{p0:[s.x*asp,s.pip.y+.012*bh],p2:hit,asp,bh,t:s.t,head:w.head,tail:w.tail,wk:w.w,seed:1.7,c:s.pip.c,lit:s.lit});gl.drawArrays(gl.TRIANGLE_STRIP,0,(SEG+1)*2);}
const P=s.pip,fu=sd=>{gl.useProgram(funnel.P);use(bq,2);f1(funnel,{tip:[s.x*asp,P.y],asp,bh:P.k,c:P.c,lit:s.lit,lv:P.lv,a:P.a,px:1.2/(Ht*P.k),t:s.t,side:sd,stir:P.stir});gl.drawArrays(gl.TRIANGLE_STRIP,0,4);};
if(P.a>.01){fu(0);items(-1,true);if(P.hit)  {gl.useProgram(splash.P);use(bg,4);f1(splash,{hit:[s.x*asp,P.y+Math.max(P.lv,.25)*P.k],asp,bh:P.k*.8,ph:P.hit.ph,k:P.hit.k,amt:.6,px:dpr*bh*1.2,c:P.c,lit:s.lit});gl.drawArrays(gl.POINTS,0,70);}fu(1);}
if(s.level<.93)for(const p of s.hits){gl.useProgram(splash.P);use(bg,4);f1(splash,{hit,asp,bh,ph:p.ph,k:p.k,amt:p.amt,px:dpr*bh*1.25,c:p.c,lit:s.lit});gl.drawArrays(gl.POINTS,0,70);}
items(-1);
if(shown>=0){const base=by-.904*bh,kz=shown>=TALL?KZ:1,cy=s.y+.21*bh/kz;for(const rf of s.refl>.01?[s.refl*.34,0]:[0]){gl.useProgram(bottle.P);use(bq,2);bind(bottle,'F',tF,0);bind(bottle,'L',tL,1);f1(bottle,{rf,kz,box:rf?[s.x,2*base-cy+.012*bh,bw/kz,-bh/kz]:[s.x,cy,bw/kz,bh/kz],c0:s.c[0],c1:s.c[1],c2:s.c[2],cm:s.c[3],lit:s.lit,ppr:s.pap,tx:s.tx,pc:s.pc,imp:s.imp,hide:s.hide,lev:s.level,mixp:s.mix,swirl:s.swirl,t:s.t,lab:s.lab,dim:s.dim,warm:s.warm,sweep:s.sweep});gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}}
items(1);
if(s.sprays)for(const sp of s.sprays){const kz=KZ,cy=s.y+.21*bh/kz,at=[(s.x+.0823*bw/kz)*asp,cy+(2*sp.ny-1)*bh/kz],an=.14+.10*Math.sin(sp.s*2.4),dir=[Math.cos(an),Math.sin(an)];
gl.useProgram(mist.P);use(bq,2);f1(mist,{at,dir,asp,rc:sp.rc,t:sp.t,sd:sp.s,am:sp.a,c:sp.c,lit:s.lit});gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
gl.useProgram(drops.P);use(bd,4);f1(drops,{at,dir,asp,rc:sp.rc,t:sp.t,sd:sp.s,am:sp.a,px:dpr});gl.drawArrays(gl.POINTS,0,760);}
gl.useProgram(front.P);use(bq,2);bind(front,'S',tS,0);f1(front,{box:full,lit:s.lit,amt:s.amt*s.fr,asp,c});gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
gl.useProgram(ember.P);use(be,4);f1(ember,{t:s.t,sc:s.sc,amt:s.ember,px:dpr,lit:s.lit});gl.drawArrays(gl.POINTS,0,420);}
const c2=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d');};
function word(tx){if(tx.includes('|')){const x=c2(2048,560),[a,b]=tx.split('|');x.textBaseline='alphabetic';x.fillStyle='#F8F0E2';x.font='400 168px "Bon Vivant Serif",Georgia,serif';x.fillText(a,14,160);x.font='196px "Bon Vivant Script",Georgia,serif';x.fillStyle=x.strokeStyle='#F2C678';x.lineWidth=1.6;x.textAlign='right';x.fillText(b,2034,330);x.strokeText(b,2034,330);wA=560/2048;put(tW,x.canvas,true);return;}wA=.25;const x=c2(2048,512);let z=460;const f=()=>x.font=`400 ${z}px "Bon Vivant Serif",Georgia,serif`;f();z=Math.min(430,z*1960/x.measureText(tx).width);f();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='alphabetic';x.fillText(tx,1024,256+z*.32);put(tW,x.canvas,true);}
// the small name tag
function label(nm,ml,dark,ghost){const x=c2(1024,642);x.fillStyle=dark?'rgb(240,206,146)':'rgb(41,34,30)';x.textAlign='center';let w=nm.trim().split(/\s+/),L=[w.join(' ')];if(w.length>1&&L[0].length>10){let b=1,d=99;for(let i=1;i<w.length;i++){const e=Math.abs(w.slice(0,i).join(' ').length-w.slice(i).join(' ').length);if(e<d){d=e;b=i;}}L=[w.slice(0,b).join(' '),w.slice(b).join(' ')];}
let z=212;const f=()=>x.font=`700 ${z}px "Bon Vivant Serif",Georgia,serif`;f();while(z>60&&Math.max(...L.map(q=>x.measureText(q).width))>880){z-=4;f();}x.globalAlpha=ghost?.55:1;L.forEach((q,i)=>x.fillText(q,512,268+z*.3+(i-(L.length-1)/2)*z*.86));x.globalAlpha=1;x.font='600 50px Manrope,Arial';x.fillText(ml,512,566);put(tL,x.canvas,true);}
// a small picture of the finished bottle for the bag
let lastS=null;const thumb=(tw=220,th=275,m=1.06)=>{if(!lastS)return'';draw(lastS);const w=cv.width,h=cv.height,bw=Math.min(w,Math.min(h,lastS.scale*h*m)*tw/th),bh=bw*th/tw,x=c2(tw,th),cl=(v,b)=>Math.max(0,Math.min(b,v));x.imageSmoothingQuality='high';x.drawImage(cv,cl((lastS.x*.5+.5)*w-bw/2,w-bw),cl((.5-lastS.y*.5)*h-bh*.53,h-bh),bw,bh,0,0,tw,th);return x.canvas.toDataURL('image/jpeg',.88);};
return{thumb,draw:s=>{lastS=s;draw(s);},slower:()=>{if(q>.55)q*=.8;},load,word,label,cv,ready:()=>shown>=0,cur:()=>shown,src,want:()=>goal};})();}catch(e){console.warn("Showing the still bottle:",e.message);}
