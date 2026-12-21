{
const WA='918667756452', N={"nonwoven": {"name": "Non-woven", "models": {"dcut": "D-cut", "wcut": "W-cut", "loop": "Loop handle", "box": "Box bag", "nwzip": "Zipper bag"}, "sizes": ["10 x 12 in", "12 x 14 in", "13 x 16 in", "14 x 18 in", "16 x 20 in"], "gsm": ["60", "70", "80", "90", "100", "110", "120"]}, "jute": {"name": "Jute", "models": {"jshop": "Jute shopping bag", "pouch": "Drawstring pouch", "zip": "Jute zipper bag"}, "sizes": ["8 x 6 x 3 in", "10 x 8 x 4 in", "12 x 10 x 4 in", "14 x 12 x 5 in", "16 x 14 x 6 in"], "gsm": ["260", "300", "340", "380"]}}, TV={"Jute shopping bag": "ஜூட் ஷாப்பிங் பை", "Purple": "ஊதா", "Vethalai paaku": "வெற்றிலை பாக்கு", "Pant & shirt (folded)": "பேண்ட் & ஷர்ட் (மடித்தது)", "Pink": "இளஞ்சிவப்பு", "Loop handle": "லூப் ஹேண்டில்", "Non-woven": "நான்-வோவன்", "Zipper bag": "ஜிப்பர் பை", "Sweet box (½ kg)": "ஸ்வீட் பாக்ஸ் (½ கிலோ)", "Coconut": "தேங்காய்", "Jute zipper bag": "ஜூட் ஜிப்பர் பை", "Red": "சிவப்பு", "Yellow": "மஞ்சள்", "Box bag": "பாக்ஸ் பை", "Green": "பச்சை", "W-cut": "W-cut", "Jute": "ஜூட்", "White": "வெள்ளை", "Navy": "நேவி", "Notebook (A4, long)": "நோட்டுப் புத்தகம் (A4, லாங்)", "Natural": "இயற்கை நிறம்", "Cream": "க்ரீம்", "Ring box": "மோதிரப் பெட்டி", "Drawstring pouch": "நாடா பவுச்", "Bottle green": "பாட்டில் பச்சை", "Banana (2)": "வாழைப்பழம் (2)", "Necklace box": "நெக்லஸ் பெட்டி", "D-cut": "D-cut", "Maroon": "மெரூன்", "Screen printing": "ஸ்கிரீன் பிரிண்டிங்", "Digital printing": "டிஜிட்டல் பிரிண்டிங்", "No print": "பிரிண்ட் வேண்டாம்"}, ITEMS={"coconut": {"w": 4.0, "h": 5.2, "d": [4.0, 4.0, 4.7], "kg": 0.5, "n": "Coconut"}, "banana": {"w": 4.8, "h": 2.0, "d": [4.8, 2.4, 1.4], "kg": 0.18, "n": "Banana (2)"}, "vethalai": {"w": 3.6, "h": 5.4, "d": [3.6, 1.0, 5.4], "kg": 0.06, "n": "Vethalai paaku"}, "sweetbox": {"w": 5.0, "h": 7.0, "d": [7.0, 5.0, 2.5], "kg": 0.55, "n": "Sweet box (\u00bd kg)"}, "necklace": {"w": 6.0, "h": 8.0, "d": [8.0, 6.0, 1.75], "kg": 0.3, "n": "Necklace box"}, "ring": {"w": 2.25, "h": 1.75, "d": [2.25, 2.25, 1.75], "kg": 0.06, "n": "Ring box"}, "notebook": {"w": 8.27, "h": 11.69, "d": [8.27, 11.69, 0.45], "kg": 0.34, "n": "Notebook (A4, long)"}, "clothes": {"w": 10.0, "h": 13.0, "d": [13.0, 10.0, 2.5], "kg": 0.7, "n": "Pant & shirt (folded)"}};
// Tamil pages (<html lang="ta">) show planner text in Tamil; tv() translates names and values.
const TA=document.documentElement.lang==='ta', T=(en,ta)=>TA?ta:en, tv=s=>TA&&TV[s]||s;
// fit printed text inside each bag's print area
const fit=t=>{const w=(+t.dataset.w||150)*(document.documentElement.lang==='ta'?.9:1),base=+t.getAttribute('font-size')||22;t.removeAttribute('textLength');
 t.style.fontSize=base+'px';try{const bw=t.getBBox().width;if(bw>w)t.style.fontSize=Math.max(9,base*w/bw)+'px'}catch(_){}};
const fitAll=()=>document.querySelectorAll('.bag:not(.pv) .pt').forEach(fit);
fitAll();
// refit once web fonts (Tamil especially) finish loading, since they change the text width
if(document.fonts){document.fonts.ready.then(fitAll);if(!window.__drsFit){window.__drsFit=1;document.fonts.addEventListener&&document.fonts.addEventListener('loadingdone',()=>document.querySelectorAll('.bag:not(.pv) .pt,.bag.pv.on .pt').forEach(fit))}}
// small-screen menu
const mb=document.querySelector('.menu-btn'), nav=document.getElementById('site-nav');
if(mb&&nav){
 const set=o=>{mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?T('Close menu','மெனுவை மூடு'):T('Menu','மெனு'));document.body.classList.toggle('menu-open',o)};
 mb.addEventListener('click',()=>set(mb.getAttribute('aria-expanded')!=='true'));
 nav.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mb.getAttribute('aria-expanded')==='true'){set(false);mb.focus()}});
 document.addEventListener('click',e=>{if(!e.target.closest('.top'))set(false)});
 matchMedia('(min-width:821px)').addEventListener('change',e=>{if(e.matches)set(false)});
}
// carousels (occasions on Home, models on Bags): each has its own arrows; arrows hide when everything already fits
document.querySelectorAll('.gal-wrap').forEach(w=>{
 const gal=w.querySelector('.gallery'); if(!gal)return;
 const go=d=>{const it=gal.querySelector('.gal-item');const step=it?it.getBoundingClientRect().width+20:300;gal.scrollBy({left:d*step,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})};
 const btns=w.querySelectorAll('.gal-btn');
 btns.forEach(b=>b.addEventListener('click',()=>go(+b.dataset.dir)));
 gal.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(1)}if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}});
 const sync=()=>{const fits=gal.scrollWidth<=gal.clientWidth+2;w.classList.toggle('gal-fits',fits);
  btns.forEach(b=>{const d=+b.dataset.dir;b.disabled=fits||(d<0?gal.scrollLeft<=2:gal.scrollLeft+gal.clientWidth>=gal.scrollWidth-2)})};
 gal.addEventListener('scroll',sync,{passive:true}); addEventListener('resize',sync); sync();
});

const f=document.getElementById('planner');
if(f){
 const $=s=>f.querySelector(s), val=n=>{const e=f.elements[n];return e?(e.value||'').trim():''};
 const qs=new URLSearchParams(location.search);
 if(qs.get('mat')&&N[qs.get('mat')]){f.elements.mat.value=qs.get('mat');
  const m=qs.get('model'); if(m&&f.elements['model-'+qs.get('mat')])f.elements['model-'+qs.get('mat')].value=m;}
 const send=$('#send'), cap=$('#cap'), stage=$('.stage');
 f.querySelectorAll('.it-b').forEach(b=>b.addEventListener('click',()=>{const o=b.closest('.it').querySelector('.it-c');o.value=Math.max(0,Math.min(20,(+o.value||0)+(+b.dataset.d)));upd();}));
 const upd=()=>{
  const mat=f.elements.mat.value, mn=N[mat];
  f.querySelectorAll('.mat-group').forEach(g=>g.hidden=g.dataset.mat!==mat);
  const model=f.elements['model-'+mat].value;
  const c=f.querySelector(`input[name="color-${mat}"]:checked`);
  f.querySelector(`.sel-name[data-for="color-${mat}"]`).textContent=tv(c.value);
  stage.style.setProperty('--fab',c.dataset.fab); stage.style.setProperty('--ink',c.dataset.ink);
  const pr=f.elements.print.value, txt=val('ptext')||T('Your name','உங்கள் பெயர்');
  let shown;
  stage.querySelectorAll('.pv').forEach(s=>{const on=s.dataset.model===model;s.classList.toggle('on',on);if(on)shown=s});
  shown.querySelector('.print').style.display=pr==='No print'?'none':'';
  const t=shown.querySelector('.pt'); t.textContent=txt; fit(t);
  shown.classList.toggle('digital',pr==='Digital printing');
  const size=val('size-'+mat), gsm=val('gsm-'+mat), qty=val('qty'), who=val('who');
  // true-to-scale preview: 1 inch = the same number of pixels for the bag and the A4 sheet.
  // BODY = drawn bag body in the 240x320 drawing: left, right, top (bottom is always y=292)
  const nums=s=>(s.match(/[\d.]+/g)||[]).map(Number);
  const BODY={ucut:[24,216,22],nwpouch:[54,186,106],lam:[36,196,106],saree:[14,226,132],bottle:[76,164,92],jbamboo:[26,214,112],jlunch:[54,180,140],jbottle:[76,164,92],jfile:[14,226,132],dcut:[24,216,22],wcut:[24,216,30],loop:[24,216,104],box:[36,196,106],nwzip:[30,210,104],jshop:[30,210,100],pouch:[54,186,106],zip:[30,210,104]};
  const bm=BODY[model]||[24,216,40], bw=bm[1]-bm[0], bh=292-bm[2];
  const maxW=Math.max(...mn.sizes.map(x=>nums(x)[0]||1)), d=nums(size), W=d[0]||maxW, H=d[1]||W;
  const bmax=parseFloat(getComputedStyle(stage).getPropertyValue('--bmax'))||300;
  const cnt={}; f.querySelectorAll('.it').forEach(r=>cnt[r.dataset.item]=+r.querySelector('.it-c').value||0);
  let ppi=bmax*0.8/maxW;                         // pixels per inch, so the widest size fills 80% of the stage
  // when items are shown beside the bag, zoom out so everything fits the stage at the same scale
  const rowEl=stage.querySelector('.scale-row'), nIt=Object.keys(ITEMS).reduce((t,k)=>t+Math.min(cnt[k]||0,4),0);
  const itemsIn=Object.keys(ITEMS).reduce((t,k)=>t+Math.min(cnt[k]||0,4)*ITEMS[k].w,0);
  let shelfW=0;
  if(rowEl&&nIt){
   // items sit in a small pile beside the bag (rows stack upward); zoom out only as far as needed to fit the stage
   const list=[];Object.keys(ITEMS).forEach(k=>{for(let i=0;i<Math.min(cnt[k]||0,4);i++)list.push(ITEMS[k]);});
   const avail=rowEl.clientWidth-28, maxH=bmax*1.25;
   for(let p=ppi;p>ppi*.2;p*=.94){const S=avail-W*240/bw*p;if(S<Math.max(...list.map(it=>it.w))*p+2)continue;
    let rows=0,x=S,h=0,rh=0;list.forEach(it=>{const w=it.w*p+2;if(x+w>S){rows++;h+=rh;rh=0;x=0;}x+=w;rh=Math.max(rh,it.h*p);});h+=rh;
    if(h<=maxH){ppi=p;shelfW=S;break;}ppi=p;shelfW=S;}
  }
  const svgW=W*ppi*240/bw, svgH=svgW*320/240;    // drawing box that makes the body exactly W inches wide
  const sy=(H/W)/(bh/bw);                        // stretch the drawing so the body is exactly H inches tall
  shown.style.width=svgW.toFixed(1)+'px';
  shown.style.transformOrigin='50% '+(292/320*100).toFixed(2)+'%';
  shown.style.transform='scaleY('+sy.toFixed(3)+')';
  const pg=shown.querySelector('.print'); if(pg){pg.style.transformBox='fill-box';pg.style.transformOrigin='center';pg.style.transform='scaleY('+(1/sy).toFixed(3)+')';}
  // what goes in each bag: draw the chosen items at the same scale, then check space and weight
  const ro=stage.querySelector('.ref-obj'), src=stage.querySelector('.ro-src'); let refH=0;
  if(ro&&src){ro.textContent='';
   Object.keys(ITEMS).forEach(k=>{const n=Math.min(cnt[k]||0,4),it=ITEMS[k],t=src.querySelector(`.ro[data-item="${k}"]`);
    for(let i=0;i<n;i++){const c=t.cloneNode(true);c.style.width=(it.w*ppi).toFixed(1)+'px';c.style.height=(it.h*ppi).toFixed(1)+'px';ro.appendChild(c);refH=Math.max(refH,it.h*ppi);}});
   ro.style.marginBottom=(svgH*28/320).toFixed(1)+'px'; ro.style.maxWidth=shelfW?Math.floor(shelfW)+'px':'';}
  if(ro&&nIt)refH=Math.max(refH,ro.offsetHeight);
  const a4=stage.querySelector('.ref-a4');
  if(a4){a4.hidden=nIt>0; if(!nIt){a4.style.width=(8.27*ppi).toFixed(1)+'px'; a4.style.marginBottom=(svgH*28/320).toFixed(1)+'px'; refH=11.69*ppi;}}
  const fitEl=document.getElementById('fit');
  if(fitEl){
   // bag shape: D-cut, W-cut, loop and non-woven zipper bags are flat (two panels); box bags and jute bags have a gusset
   const flat=G=>!G, boxG=w=>Math.round(w*.3*2)/2;
   const gOf=(m,q)=>q[2]||(m==='box'?boxG(q[0]):0);
   const usableH=h=>model==='dcut'?h-2.5:model==='wcut'?h*.72:model==='pouch'?h-1.5:h;
   const cap=g=>{g=+g;let c;
    if(mat==='nonwoven'){c={60:2.5,70:3.5,80:4.5,90:5.5,100:6.5,110:7.2,120:8}[g]||g/14;c*={dcut:.8,wcut:.7,loop:1,box:1.1,nwzip:1}[model]||1;}
    else c=model==='pouch'?2:Math.max(6,(g-100)/20);
    return c;};
   const perms=x=>[[x[0],x[1],x[2]],[x[0],x[2],x[1]],[x[1],x[0],x[2]],[x[1],x[2],x[0]],[x[2],x[0],x[1]],[x[2],x[1],x[0]]];
   const check=(w,h,G)=>{const Hu=usableH(h); let vol=0,big=null,cap3;
    // flat bag: an item a wide and b thick needs a+b of the bag width, and loses b/2 of height to the bulge
    // boxed bag: the item must fit inside W x G x H
    if(flat(G)) cap3=w*w*w*(Hu/(Math.PI*w)-.142*(1-Math.pow(10,-Hu/w)))*.8; else cap3=w*G*Hu*.9;
    Object.keys(ITEMS).forEach(k=>{if(!cnt[k])return;const dm=ITEMS[k].d;vol+=cnt[k]*dm[0]*dm[1]*dm[2];
     const ok=perms(dm).some(([a,b,c])=>flat(G)?(a+b<=.95*w&&c+b/2<=Hu):(a<=w&&b<=G+.25&&c<=Hu));
     if(!ok&&!big)big=k;});
    return {big,fill:vol/Math.max(cap3,1)};};
   const G0=gOf(model,d);
   const kg=Object.keys(ITEMS).reduce((t,k)=>t+(cnt[k]||0)*ITEMS[k].kg,0);
   const any=nIt>0;
   const r=check(W,H,G0), cp=cap(gsm), kgs=x=>(Math.round(x*10)/10).toString();
   const nextSize=()=>mn.sizes.find(x=>{const q=nums(x),w=q[0],h=q[1]||w,g=gOf(model,q);const c=check(w,h,g);return !c.big&&c.fill<=1&&w*h>W*H;});
   const nextGsm=()=>mn.gsm.find(g=>+g>+gsm&&cap(g)>=kg);
   const shape=flat(G0)?T('flat bag','தட்டையான பை'):T(`boxed bag, ${G0} in gusset`,`பாக்ஸ் வடிவப் பை, ${G0} இஞ்ச் பக்க மடிப்பு`);
   let msg,ok=false;
   if(!any){msg=T('Add what goes in each bag to check it fits.','ஒவ்வொரு பையிலும் என்ன வைப்பீர்கள் என்று சேர்த்து, பொருந்துமா என்று பாருங்கள்.');}
   else if(r.big){const ns=nextSize(),nm=tv(ITEMS[r.big].n);
    msg=T(`${nm} won't fit a ${W} x ${H} in ${shape}.`,`${nm} ${W} x ${H} இஞ்ச் ${shape}-ல் பொருந்தாது.`)+(ns?T(` Try ${ns}.`,` ${ns} முயற்சி செய்யுங்கள்.`):T(' Try a box bag, or call us for a bigger size.',' பாக்ஸ் பை முயற்சி செய்யுங்கள், அல்லது பெரிய அளவுக்கு அழையுங்கள்.'));}
   else if(r.fill>1){const ns=nextSize();
    msg=T(`Too full for a ${W} x ${H} in ${shape}.`,`${W} x ${H} இஞ்ச் ${shape}-க்கு அதிகம்.`)+(ns?T(` Try ${ns}.`,` ${ns} முயற்சி செய்யுங்கள்.`):T(' Call us for a bigger size.',' பெரிய அளவுக்கு அழையுங்கள்.'));}
   else if(kg>cp){const ng=nextGsm();
    msg=T(`About ${kgs(kg)} kg is too heavy for ${gsm} GSM.`,`சுமார் ${kgs(kg)} கிலோ, ${gsm} GSM-க்கு அதிக எடை.`)+(ng?T(` Choose ${ng} GSM or more.`,` ${ng} GSM அல்லது அதற்கு மேல் தேர்வு செய்யுங்கள்.`):T(' Call us and we\'ll suggest a stronger bag.',' அழையுங்கள், உறுதியான பையைப் பரிந்துரைக்கிறோம்.'));}
   else{ok=true;const pct=Math.max(5,Math.round(r.fill*100/5)*5);
    msg=T(`Fits in this ${shape}. About ${pct}% full and ${kgs(kg)} kg; it carries about ${kgs(cp)} kg.`,`இந்த ${shape}-ல் பொருந்தும். சுமார் ${pct}% நிரம்பும், எடை ${kgs(kg)} கிலோ; இது சுமார் ${kgs(cp)} கிலோ தாங்கும்.`);}
   fitEl.textContent=msg; fitEl.className='fit'+(any?(ok?' ok':' no'):'');
   const f2=f.querySelector('.fit2'); if(f2){f2.textContent=msg; f2.className='fit fit2'+(any?(ok?' ok':' no'):'');}
  }
  // keep the row tall enough for the tallest size of this model, so the layout doesn't jump
  const row=stage.querySelector('.scale-row');
  if(row){const tall=Math.max(refH+svgH*28/320, ...mn.sizes.map(x=>{const q=nums(x),w=q[0]||maxW,h=q[1]||w,gw=w*ppi*240/bw,gh=gw*320/240;
     return gh*28/320 + h*ppi + (bm[2]*gh/320)*((h/w)/(bh/bw));}));
   row.style.minHeight=Math.ceil(tall+8)+'px';}
  const cm=x=>Math.round(x*2.54);
  const dims=document.getElementById('dims');
  const dG=d[2]||(model==='box'?Math.round(W*.3*2)/2:0);
  if(dims)dims.textContent=(TA?`அகலம் ${W} இஞ்ச், உயரம் ${H} இஞ்ச்`+(dG?`, பக்க மடிப்பு ${dG} இஞ்ச்`:''):`${W} in wide, ${H} in tall`+(dG?`, ${dG} in gusset`:''))+` (${cm(W)} x ${cm(H)}`+(dG?` x ${cm(dG)}`:'')+' cm)';
  // GSM: a strength meter with plain-language use
  const gm=document.getElementById('gsmm');
  if(gm){const L=mn.gsm, gi=Math.max(0,L.indexOf(gsm)), bar=gm.querySelector('.gsm-bar');
   if(bar.children.length!==L.length)bar.innerHTML=L.map(()=>'<span></span>').join('');
   [...bar.children].forEach((b,i)=>b.classList.toggle('on',i<=gi));
   const g=+gsm, nw=mat==='nonwoven';
   const info=TA?(nw?(g<=60?['மெல்லியது','இலவசப் பைகள், ரிட்டர்ன் கிஃப்ட், எடை குறைந்த பொருட்களுக்கு.']:g<=70?['தினசரி','கடை கேரி பைகளுக்கு: துணிகள், மருந்துகள், இனிப்புகள்.']:g<=90?['உறுதியானது','மளிகை மற்றும் கனமான ஷாப்பிங்கிற்கு, மீண்டும் மீண்டும் பயன்படுத்த.']:['மிகவும் உறுதியானது','கனமான பொருட்களுக்கும் பல ஆண்டுகள் வைத்துக்கொள்ளும் பைகளுக்கும்.'])
            :(g<=300?['வழக்கமான ஜூட்','பரிசுகள், தாம்பூலம், தினசரி பயன்பாட்டிற்கு.']:['தடிமனான ஜூட்','கனமான பொருட்களுக்கும் உயர்தரப் பரிசுகளுக்கும்.']))
           :nw?(g<=60?['Light','for giveaways, return gifts and light items.']:g<=70?['Everyday','for shop carry bags: clothes, medicines and sweets.']:g<=90?['Sturdy','for groceries and heavier shopping, used again and again.']:['Heavy duty','for weighty items and bags people keep for years.'])
            :(g<=300?['Standard jute','for gifts, thamboolam and everyday use.']:['Thick jute','for heavier loads and premium gifts.']);
   const m2=x=>x*0.0254, G=d[2]||0;
   const area=2*m2(W)*m2(H)+(G?2*m2(G)*m2(H)+m2(G)*m2(W):0);   // front, back, and gusset sides + base if any
   const grams=Math.round(g*area*1.08);                          // +8% for handles and seams
   gm.querySelector('.gsm-l').textContent=`${gsm} GSM, ${info[0]}`; gm.querySelector('.gsm-d').textContent=info[1];
   const gw=gm.querySelector('.gsm-w'); if(gw)gw.textContent=T(`About ${grams} g of fabric per bag at this size.`,`இந்த அளவில் ஒரு பைக்கு சுமார் ${grams} கிராம் துணி.`);}
  const fd=val('fdate')?new Date(val('fdate')+'T00:00').toLocaleDateString(TA?'ta-IN':'en-IN',{day:'numeric',month:'long',year:'numeric'}):'';
  const mname=tv(mn.name), mmodel=tv(mn.models[model]);
  const inside=Object.keys(ITEMS).filter(k=>cnt[k]).map(k=>cnt[k]+' x '+tv(ITEMS[k].n)).join(', ');
  let lines;
  if(TA){
   cap.textContent=`${mname} பை, ${mmodel}, ${tv(c.value)}, ${size}, ${gsm} GSM`;
   lines=['இணையதளம் வழியாக மொத்த ஆர்டர் விசாரணை',
    `பை: ${mname}, ${mmodel}`,`நிறம்: ${tv(c.value)}`,`அளவு: ${size}`,`GSM: ${gsm}`,
    `பிரிண்டிங்: ${tv(pr)}`+(pr!=='No print'&&val('ptext')?` ("${val('ptext')}")`:''),
    'விசேஷம்: '+(val('occ')||'தேர்வு செய்யவில்லை'),
    'விசேஷ தேதி: '+(fd||'குறிப்பிடவில்லை'),
    'எண்ணிக்கை: '+(qty?qty+' பைகள்':'ஆலோசனை தேவை')];
   if(inside)lines.push('ஒவ்வொரு பையிலும்: '+inside);
   if(who)lines.push('அனுப்புபவர்: '+who);
  }else{
   cap.textContent=`${mn.name} bag, ${mn.models[model]}, ${c.value.toLowerCase()}, ${size}, ${gsm} GSM`;
   lines=['Wholesale enquiry from website',
    `Bag: ${mn.name}, ${mn.models[model]}`,`Colour: ${c.value}`,`Size: ${size}`,`GSM: ${gsm}`,
    `Printing: ${pr}`+(pr!=='No print'&&val('ptext')?` ("${val('ptext')}")`:''),
    'Occasion: '+(val('occ')||'not chosen'),
    'Event date: '+(fd||'not set'),
    'Quantity: '+(qty?qty+' pcs':'please advise')];
   if(inside)lines.push('Inside each bag: '+inside);
   if(who)lines.push('From: '+who);
  }
  send.href='https://wa.me/'+WA+'?text='+encodeURIComponent(lines.join('\n'));
 };
 f.addEventListener('input',upd); f.addEventListener('change',upd);
 f.addEventListener('submit',e=>e.preventDefault());
 upd();
}
}
// years in business and footer year stay current
document.querySelectorAll('[data-years-since]').forEach(e=>{e.textContent=new Date().getFullYear()-(+e.dataset.yearsSince)});
document.querySelectorAll('[data-year]').forEach(e=>{e.textContent=new Date().getFullYear()});
// click tracking hooks for calls and WhatsApp (works with Google Analytics or Tag Manager once added)
if(!window.__drsTrack){window.__drsTrack=1;document.addEventListener('click',e=>{const a=e.target.closest('a[href^="tel:"],a[href*="wa.me/"]');if(!a)return;
 const kind=a.dataset.track||(a.href.startsWith('tel:')?'call':'whatsapp'), where=location.pathname.split('/').pop()||'index.html';
 (window.dataLayer=window.dataLayer||[]).push({event:'contact_click',contact_type:kind,page:where});
 if(typeof window.gtag==='function')window.gtag('event','contact_click',{contact_type:kind,page:where});});}

/* Nav: sliding pill between pages + prefetch pages for faster switching */
(function(){
  var nav=document.getElementById('site-nav'); if(!nav) return;
  var links=[].slice.call(nav.querySelectorAll('a'));
  var cur=nav.querySelector('a[aria-current=page]');
  var wide=window.matchMedia('(min-width: 821px)');
  var calm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pill=document.createElement('span'); pill.className='nav-pill'; pill.setAttribute('aria-hidden','true');
  nav.insertBefore(pill,nav.firstChild);
  function put(x,w,anim){pill.style.transition=anim&&!calm?'':'none';pill.style.transform='translateX('+x+'px)';pill.style.width=w+'px';}
  function place(a,anim){ if(!a) return; put(a.offsetLeft,a.offsetWidth,anim); }
  function init(){
    if(!cur||!wide.matches){nav.classList.remove('has-pill');return;}
    nav.classList.add('has-pill');
    var from=null; try{from=JSON.parse(sessionStorage.getItem('drsNavFrom')||'null');sessionStorage.removeItem('drsNavFrom');}catch(e){}
    if(from&&from.x!==cur.offsetLeft){put(from.x,from.w,false);void pill.offsetWidth;requestAnimationFrame(function(){place(cur,true);});}
    else place(cur,false);
  }
  links.forEach(function(a){
    a.addEventListener('click',function(){ if(cur){try{sessionStorage.setItem('drsNavFrom',JSON.stringify({x:cur.offsetLeft,w:cur.offsetWidth}));}catch(e){}}
      if(wide.matches&&a!==cur) place(a,true); });
    a.addEventListener('mouseenter',function(){prefetch(a.getAttribute('href'));});
    a.addEventListener('touchstart',function(){prefetch(a.getAttribute('href'));},{passive:true});
  });
  var done={};
  function prefetch(h){ if(!h||done[h]||h.indexOf('.html')<0) return; done[h]=1; var l=document.createElement('link'); l.rel='prefetch'; l.href=h; document.head.appendChild(l); }
  (window.requestIdleCallback||function(f){setTimeout(f,1200);})(function(){links.forEach(function(a){prefetch(a.getAttribute('href'));});});
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(function(){ if(nav.classList.contains('has-pill')&&!pill.style.transition) place(cur,false); });
  if(document.fonts&&document.fonts.addEventListener) document.fonts.addEventListener('loadingdone',function(){ if(nav.isConnected&&nav.classList.contains('has-pill')) place(cur,false); });
  window.addEventListener('resize',function(){ if(wide.matches&&cur){nav.classList.add('has-pill');place(cur,false);} else nav.classList.remove('has-pill'); });
  init();
})();

/* Instant page switching: keep the other pages in memory and swap them in without a full reload */
(function(){
  if(window.__drsSwap) return; window.__drsSwap=1;
  if(!window.fetch||!window.DOMParser||!history.pushState) return;
  var cache={}, pages=['index.html','products.html','about.html','contact.html','index-ta.html','products-ta.html','about-ta.html','contact-ta.html'];
  function file(u){ return (u.pathname.split('/').pop()||'index.html'); }
  function load(p){ if(!cache[p]) cache[p]=fetch('/'+p,{credentials:'same-origin'}).then(function(r){ if(!r.ok) throw 0; return r.text(); }); return cache[p]; }
  (window.requestIdleCallback||function(f){setTimeout(f,800);})(function(){ pages.forEach(function(p){ load(p).catch(function(){ delete cache[p]; }); }); });
  function show(p,html,hash,push){
    var d=new DOMParser().parseFromString(html,'text/html');
    document.title=d.title;
    document.documentElement.lang=d.documentElement.lang;
    var fl=d.querySelector('link[href*="fonts.googleapis.com/css2"]'), fo=document.querySelector('link[href*="fonts.googleapis.com/css2"]'); if(fl&&fo&&fl.href!==fo.href) fo.href=fl.href;
    var md=d.querySelector('meta[name=description]'), mo=document.querySelector('meta[name=description]'); if(md&&mo) mo.content=md.content;
    var nb=d.body; nb.querySelectorAll('script').forEach(function(s){ s.remove(); });
    document.body.className=nb.className; document.body.innerHTML=nb.innerHTML;
    if(push) history.pushState({p:p},'',(p==='index.html'?'/':'/'+p)+(hash||''));
    var t=hash&&document.getElementById(hash.slice(1)); if(t) t.scrollIntoView(); else window.scrollTo(0,0);
    var sc=document.createElement('script'); sc.src='/site.js'; document.body.appendChild(sc);
  }
  document.addEventListener('click',function(e){
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
    var a=e.target.closest('a[href]'); if(!a||a.target==='_blank'||a.hasAttribute('download')) return;
    var u; try{ u=new URL(a.getAttribute('href'),location.href); }catch(x){ return; }
    if(u.origin!==location.origin) return;
    var p=file(u); if(pages.indexOf(p)<0) return;
    if(p===file(location)&&u.hash) return;
    e.preventDefault();
    load(p).then(function(h){ show(p,h,u.hash,true); }).catch(function(){ location.href=a.href; });
  });
  window.addEventListener('popstate',function(){ var p=file(location); load(p).then(function(h){ show(p,h,location.hash,false); }).catch(function(){ location.reload(); }); });
})();
