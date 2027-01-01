// Ready-made perfumes, the bag, and the switch between creating and browsing.
{const $=i=>document.getElementById(i),B=document.body,{S,go}=App,esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const RM=[['10 ml',21],['30 ml',52],['50 ml',80],['100 ml',134]];
const PF={rain:['First Rain','Fresh','The first ten minutes of the monsoon.','Lemon, neroli','Geranium','Vetiver, musk accord','Soft','Lemon and neroli arrive like the first cold drops on a warm wall. Geranium turns green underneath, then vetiver, the smell of roots drinking.'],
ember:['Ember Letter','Amber','A letter kept near the fire.','Mandarin, pink pepper','Rose','Amber accord, vanilla, patchouli','Deep','Read so often that the folds have softened. Warm resin and dark vanilla, with one dry rose pressed between the pages.'],
jasmine:['Nine O’Clock Jasmine','Floral','A garland, late in the evening.','Mandarin','Jasmine, ylang-ylang','Sandalwood, musk accord','Balanced','Someone comes home with flowers in their hair. The petals have warmed all evening, and the sweetness has gone quiet and close to the skin.'],
lantern:['Paper Lantern','Citrus','Light through thin paper.','Bergamot, lemon','Geranium','Cedarwood, musk accord','Soft','A peel snaps and the air brightens. What follows is thin, dry and glowing, like a lamp behind paper in a room with the window open.'],
reading:['The Reading Room','Woody','Old shelves and polished wood.','Pink pepper','Lavender','Cedarwood, sandalwood, patchouli','Balanced','Dust in a bar of sun, a drawer that sticks, a table polished by elbows. Pink pepper opens the door and cedar holds it.'],
field:['Field Notes','Aromatic','Crushed leaves on a morning walk.','Bergamot','Lavender, geranium','Vetiver, cedarwood','Balanced','Boots wet to the ankle, lavender on both hands. Everything smells clean and slightly bitter, the way the day does before anyone speaks.']};
const pick={};for(const k in PF)pick[k]=2;
const sizes=(k,w)=>`<div class="szs" role="radiogroup" aria-label="Bottle size for ${PF[k][0]}">${RM.map((q,i)=>`<label><input type="radio" name="${w}-${k}" value="${i}" data-k="${k}"${i===pick[k]?' checked':''}>${q[0]}</label>`).join('')}</div>`;
$('grid').innerHTML=Object.entries(PF).map(([k,f])=>`<article class="it"><button type="button" class="ph" data-d="${k}" aria-label="Discover ${f[0]}"><img src="i/p_${k}.jpg" alt="${f[0]} perfume bottle" loading="lazy"></button><div class="hd"><h3>${f[0]}</h3><b data-p="${k}">$80</b></div><p>${f[2]}</p><p class="nt">${f[1]}. ${f[3]}, ${f[4].toLowerCase()}, ${f[5].split(',')[0].toLowerCase()}</p>${sizes(k,'g')}<div class="ac"><button type="button" class="btn" data-add="${k}">Add to Bag</button><button type="button" class="btn o" data-d="${k}" aria-label="Discover Fragrance, ${f[0]}">Discover Fragrance</button></div></article>`).join('');
document.addEventListener('change',e=>{const k=e.target.dataset.k;if(!k)return;pick[k]=+e.target.value;document.querySelectorAll(`[data-p="${k}"]`).forEach(b=>b.textContent='$'+RM[pick[k]][1]);document.querySelectorAll(`input[data-k="${k}"][value="${pick[k]}"]`).forEach(i=>i.checked=true);play('swap',.6);});
// the bag: every line keeps its full details, and the bag survives a reload
let bag=[];try{bag=JSON.parse(localStorage.getItem('lunera-bag'))||[];}catch{}
const KEYS=['fam','notes','size','gift','paper','str','msg','name','skip'],cfg=()=>structuredClone(Object.fromEntries(KEYS.map(k=>[k,S[k]]))),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const draw=()=>{try{localStorage.setItem('lunera-bag',JSON.stringify(bag));}catch{}
const n=bag.reduce((s,l)=>s+l.q,0),t=bag.reduce((s,l)=>s+l.q*l.price,0);$('bagt').textContent=n?`Bag, ${n}`:'Bag';$('bag').classList.toggle('n',!!n);
$('bagl').innerHTML=bag.length?bag.map(l=>`<article class="ln" data-l="${l.id}"><img src="${l.img}" alt=""><div><div class="hd"><h3>${esc(l.name)}</h3><b>${l.kit?'Free':'$'+l.price*l.q}</b></div><p class="k">${l.kit?'Test kit of your creation':l.cfg?'Your creation':'Signature scent'}</p><dl>${l.rows.map(r=>`<dt>${r[0]}</dt><dd>${esc(r[1])}</dd>`).join('')}</dl><div class="ft">${l.kit?'':`<span class="qt"><button type="button" data-q="-1" aria-label="One less ${esc(l.name)}">−</button><span>${l.q}</span><button type="button" data-q="1" aria-label="One more ${esc(l.name)}">+</button></span>`}${l.cfg?'<button type="button" class="lnk" data-edit>Edit or rename</button>':''}<button type="button" class="lnk" data-rm>Remove</button></div></div></article>`).join(''):`<div class="emp"><p>Your bag is empty. Create a perfume of your own, or choose one that is ready to wear.</p><button type="button" class="btn" data-close data-go="1.75">Create Your Signature Scent</button><button type="button" class="btn o" data-close data-view="shop">Explore Signature Scents</button></div>`;
$('bagf').hidden=!bag.length;$('bagf').innerHTML=bag.length?`${t?`<div class="tt"><span>Total</span><b>$${t}</b></div><p id="chk" role="status">Taxes included. Delivery is worked out at checkout.</p>`:''}<button type="button" class="btn" id="co">${t?'Continue to Checkout':'Order My Free Test Kit'}</button><button type="button" class="lnk" data-close>Keep browsing</button>`:'';label();};
const line=()=>bag.find(l=>l.id===S.line);
function label(){const b=$('buy'),l=line();if(b.getAttribute('aria-busy'))return;b.textContent=!l?'Add to Bag':same(l.cfg,cfg())?'View Bag':'Update My Bag';$('ok').textContent=!l?'A perfumer reads your formula before it is made.':same(l.cfg,cfg())?`${App.nm} is in your bag with all your choices.`:'Your changes are not in the bag yet.';}
// the small picture beside the test kit is the visitor's own bottle too
let kt=0;App.onsync=()=>{label();clearTimeout(kt);kt=setTimeout(()=>{if(App.sm()>9.5&&!App.shop)$('kitp').src=shot();},500);};
// the test kit is the same perfume, so its picture is the bottle they made, with the test size on the label
App.kitShot=()=>{let t='';try{Stage.label(App.nm,'Test kit',S.paper===0);t=Stage.thumb(960,940,1.12);}catch{}App.sync();return t||'i/still.jpg';};
const open=(d)=>{if(!d.open)d.showModal();};
const busy=(b,f)=>{if(b.getAttribute('aria-busy'))return;const t=b.textContent;b.setAttribute('aria-busy','true');setTimeout(()=>{b.removeAttribute('aria-busy');f();if(b.id==='buy')return label();b.classList.add('ok');b.textContent='Added';setTimeout(()=>{b.classList.remove('ok');b.textContent=t;},1800);},600);};
const added=n=>{play('swap');draw();$('pdd').close();open($('bagd'));$('bagl').scrollTop=0;$('bagm').textContent='';setTimeout(()=>{$('bagm').textContent=`${n} was added to your bag.`;},60);};
const shot=()=>{try{const t=Stage.thumb?.();if(t)return t;}catch{}return'i/still.jpg';};
const put=(img,n,c)=>{const l=line();const d={name:App.nm,price:App.total,img,cfg:c,rows:[['Size',SIZES[c.size][0]],['Strength',`${STR[c.str][0]}, ${STR[c.str][1].toLowerCase()}`],['Top',n[0]],['Heart',n[1]],['Base',n[2]],['Label',PAPERS[c.paper][0]+' paper'],['Gift',GIFTS[c.gift][0]],...(c.msg.trim()?[['Message',c.msg.trim()]]:[])]};
if(l)Object.assign(l,d);else{S.line='c'+Date.now();bag.unshift({id:S.line,q:1,...d});}return d;};
$('buy').addEventListener('click',e=>{const l=line(),c=cfg();if(l&&same(l.cfg,c))return open($('bagd'));const img=shot(),n=App.names();busy(e.currentTarget,()=>added(put(img,n,c).name));});
const addRM=(k,b)=>busy(b,()=>{const[s,p]=RM[pick[k]],id=k+pick[k],l=bag.find(q=>q.id===id);if(l)l.q++;else bag.unshift({id,q:1,name:PF[k][0],price:p,img:`i/p_${k}.jpg`,rows:[['Size',s],['Notes',`${PF[k][3]}, ${PF[k][4].toLowerCase()}, ${PF[k][5].toLowerCase()}`]]});added(PF[k][0]);});
const detail=k=>{const f=PF[k];$('pdd').innerHTML=`<div class="dg"><img src="i/p_${k}.jpg" alt="${f[0]} perfume bottle"><div><button type="button" class="x" data-close aria-label="Close"><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg></button><h2 id="pdh">${f[0]}</h2><p class="pp_" data-p="${k}">$${RM[pick[k]][1]}</p><p>${f[7]}</p><dl><dt>Top</dt><dd>${f[3]}</dd><dt>Heart</dt><dd>${f[4]}</dd><dt>Base</dt><dd>${f[5]}</dd><dt>Character</dt><dd>${f[1]}, ${f[6].toLowerCase()}</dd></dl>${sizes(k,'d')}<button type="button" class="btn" data-add="${k}">Add to Bag</button></div></div>`;open($('pdd'));play('swap');};
$('bag').addEventListener('click',()=>{draw();open($('bagd'));});
document.addEventListener('click',e=>{const t=e.target,c=q=>t.closest(q);if(t.tagName==='DIALOG'&&(e.detail||1)){const r=t.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)t.close();}
let b;if(b=c('[data-close]'))b.closest('dialog').close();if(b=c('[data-d]'))detail(b.dataset.d);if(b=c('[data-add]'))addRM(b.dataset.add,b);
if(b=c('[data-view]')){e.preventDefault();App.view(b.dataset.view);}
if(c('#co'))App.checkout('order');if(c('#kit')){const l=kitLine();if(bag.some(q=>!q.kit)){bag=bag.filter(q=>!q.kit);bag.push(l);added(l.name);}else App.checkout('kit',l);}
const l=c('.ln')&&bag.find(q=>q.id===c('.ln').dataset.l);if(!l)return;
if(b=c('[data-q]')){l.q=Math.max(1,l.q+ +b.dataset.q);const s=`[data-l="${l.id}"] [data-q="${b.dataset.q}"]`;draw();document.querySelector(s)?.focus();play('swap',.6);}
if(c('[data-rm]')){bag=bag.filter(q=>q!==l);if(S.line===l.id)S.line=null;draw();$('bagm').textContent=`${l.name} was removed.`;$('bagd').querySelector('[data-close]').focus();}
if(c('[data-edit]')){Object.assign(S,structuredClone(l.cfg),{line:l.id});App.fill();App.open();App.sync();$('bagd').close();go(8.5);}});
const kitLine=()=>{const n=App.names().filter(Boolean).join(', ').replace(/, (.)/g,(m,c)=>', '+c.toLowerCase());return{id:'kit',kit:1,q:1,price:0,of:App.nm,name:App.nm+', test kit',img:App.kitShot(),rows:[['Notes',n],['Strength',STR[S.str][0]+', '+STR[S.str][1].toLowerCase()]]};};
App.bag=()=>bag;App.shot=shot;App.empty=()=>{bag=[];S.line=null;draw();};App.addMine=()=>{const l=line(),c=cfg();if(!l||!same(l.cfg,c)){put(shot(),App.names(),c);draw();}};App.esc=esc;
// creating and browsing are two pages in one file. Going back returns to the same place
let from=0;const root=()=>$('mn').hidePopover?.();
App.view=(v,hist=true)=>{root();const shop=!!v;if(shop===!!App.shop){if(shop)spot(v);return false;}
if(shop)from=scrollY;App.shop=shop;B.classList.toggle('shop',shop);$('day').hidden=!shop&&!App.made();if(hist)try{history.pushState(null,'',shop?'#signature-scents':'#create');}catch{}
if(shop)spot(v);else scrollTo({top:from,behavior:'instant'});return true;};
const spot=v=>{scrollTo({top:v==='craft'?$('formula').offsetTop-60:0,behavior:'instant'});};
addEventListener('popstate',()=>App.view(location.hash==='#signature-scents'?'shop':'',false));
if(location.hash==='#signature-scents')App.view('shop',false);
draw();}
