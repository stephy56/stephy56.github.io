/* 夢的圖層: adds the painted pieces. Nothing on the page moves or is replaced. */
{
const I='images/dream/',q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const add=(host,cls,file,style='',inner='')=>{if(!host)return;const d=document.createElement('div');d.className='dr '+cls;d.style.cssText=style;d.setAttribute('aria-hidden','true');d.innerHTML=`<img loading="lazy" class="${inner}" src="${I+file}.webp" alt="">`;host.append(d);return d};
const has=(el)=>{el&&el.classList.add('dr-has');return el};
const band=q('.sc-band');
if(band){ // home
  const w=document.createElement('div');w.className='dr-wave';w.setAttribute('aria-hidden','true');w.innerHTML=`<img src="${I}wave.webp" alt="">`;band.before(w);
  add(q('.home-hero-artwork'),'bf','bf1','left:-58px;top:-44px;width:104px;--r:-14deg');
  add(q('.home-hero-text'),'bf','bf2','left:min(430px,78%);top:118px;width:84px;--r:10deg');
  add(q('.workshop-feature-grid'),'bf','bf4','right:-26px;top:-38px;width:82px;--r:18deg');
  add(q('.featured-grid'),'bf','bf6','left:31%;top:-46px;width:84px;--r:-22deg');
  add(has(q('.workshop-feature-grid').closest('section')),'dr-crane','crane','','bob');
  const ws=q('.workshop-feature-grid').closest('section'),lv=has(q('.section-lavender'));
  add(lv,'dr-ink','ink');
  add(ws,'dr-leaf','leaf3','--t:78px','bob');add(ws,'dr-orb','orb1','--x:170px;--t:56px;width:30px','bob2');add(ws,'dr-orb','orb3','--x:204px;--t:100px;width:15px','bob');
  add(lv,'dr-leaf','mix2','--t:56px','bob2');add(lv,'dr-orb','orb2','--x:214px;--t:150px;width:20px','bob');
}
const book=q('.booking-section');
if(book){has(book);const c=book.querySelector('.container');const s=add(book,'dr-swan','swan');const put=()=>{s.style.left=(c.getBoundingClientRect().left+parseFloat(getComputedStyle(c).paddingLeft)-book.getBoundingClientRect().left)+'px'};put();addEventListener('resize',put);if(/workshops/.test(location.pathname)){s.remove();book.classList.add('no-swan')}add(book,'dr-lotus','lo2','','bob')}
// painted seams: one section grows out of the next
const fish=[ // koi, left %, top %, width %, flip, tilt, seconds, start. 'fly' leaps right out of the sea and dives back in
 [2,76,9,16,1,-16,9.6,-6],[3,8,2,12,0,196,10.4,-1],[1,38,-16,23,0,88,11,-4.6,'fly']];
const spl=[[1,80,27,5.5,1],[1,33,36,6.5,0],[2,66,42,5,1]];
const stage=()=>`<div class="sm-stage"><img loading="lazy" class="lay hl" src="${I}hills.webp" alt=""><div class="school">`+fish.map(f=>`<div class="leap ${f[8]||''}" style="left:${f[1]}%;top:${f[2]}%;width:${f[3]}%;--r:${f[5]}deg;--d:${f[6]}s;--w:${f[7]}s"><img src="${I}leap${f[0]}.webp" alt="" style="${f[4]?'transform:scaleX(-1)':''}"></div>`).join('')+'</div>'+spl.map(p=>`<img class="spl" src="${I}splash${p[0]}.webp" alt="" style="left:${p[1]}%;top:${p[2]}%;width:${p[3]}%;${p[4]?'transform:scaleX(-1)':''}">`).join('')+`<img loading="lazy" class="lay se" src="${I}sea.webp" alt=""></div>`;
const seam=(sec,file,cls)=>{if(!sec)return;const w=document.createElement('div');w.className='dr-seam '+cls;w.style.setProperty('--next',getComputedStyle(sec).backgroundColor);w.setAttribute('aria-hidden','true');w.innerHTML=cls==='sm-mtn'?stage():`<img loading="lazy" class="sm-img" src="${I+file}.webp" alt="">`;const p=sec.previousElementSibling;sec.before(w);sec.classList.add('sm-in');p&&p.classList.add('sm-pre')};
const page=(location.pathname.match(/([\w-]+?)(?:\.html)?$/)||[])[1],h=q('.page-hero');
if(band)seam(book,'mountains','sm-mtn');
if(page==='workshops')seam(book,'forest','sm-for');
if(page==='psychology')seam(q('.section-lavender'),'peaks','sm-peak');
if(page==='about')seam(q('.cta-section'),'pond1','sm-pond');
if(page==='artworks')seam(q('.section-lavender'),'city','sm-city');
if(h&&!band){
  if(page==='about')add(h,'','crane','right:3vw;top:104px;width:clamp(170px,calc(40vw - 260px),370px)','bob');
  if(page==='psychology')add(h,'','swan','right:5vw;bottom:8px;width:clamp(180px,26vw,360px)');
  if(page==='workshops'){add(h,'dr-fly','phoenix','right:2vw;top:96px;width:clamp(240px,37vw,580px)','bob')}
  if(page==='artworks')add(h,'bf','bf4','left:46%;top:150px;width:96px;--r:8deg');if(page==='contact')seam(q('.section-lavender'),'lotus','sm-lot');
  if(page==='contact'){add(h,'dr-float f1','lo5','');add(h,'dr-float f2','lo4','')}
}
// the three-ring tree on its own
const tree=(host,css,cls='',flip)=>{const d=add(host,'dr-tree '+cls,'tree',css);if(d&&flip)d.firstChild.style.transform='scaleX(-1)'};
if(page==='psychology'){const g=q('.approach-grid');g.style.position='relative';tree(g,'right:-10px;width:90px','on-card')}
// lotus, leaf, house and tree, stacked in different ways beside a heading
const mix=(n,file,css)=>{const e=all('.section-header')[n];if(!e)return;e.style.position='relative';add(e,'dr-mix',file,css,'bob2')};
if(page==='about')mix(0,'mix3','width:clamp(130px,14vw,200px);top:-172px');
if(page==='workshops')mix(1,'mix1','width:clamp(130px,14vw,200px);top:-122px');
if(page==='artworks')mix(0,'leap1','width:clamp(96px,10vw,146px);top:-150px;right:1%;transform:rotate(88deg)');
if(page==='psychology'){const w=q('.sm-peak');if(w)w.insertAdjacentHTML('afterbegin',`<img class="sun" src="${I}orb2.webp" alt="">`)}
if(page==='psychology'){const c=q('.cta-section');c.classList.add('has-tree');tree(c,'left:9vw;width:clamp(84px,11.5vw,170px)','ground');tree(c,'left:20vw;width:clamp(48px,6.2vw,92px)','ground t2',1);tree(c,'right:10vw;width:clamp(70px,9vw,132px)','ground',1)}
// butterflies fly off when the hand comes near, then come back
const B=all('.bf');let t=0;
addEventListener('pointermove',e=>{const n=performance.now();if(n-t<60)return;t=n;B.forEach(b=>{if(b.classList.contains('go'))return;const r=b.getBoundingClientRect(),x=r.left+r.width/2-e.clientX,y=r.top+r.height/2-e.clientY,l=Math.hypot(x,y);if(l<95){const k=170/(l||1);b.classList.add('go');b.style.transform=`translate(${x*k}px,${y*k-60}px) rotate(${x>0?14:-14}deg)`;setTimeout(()=>{b.style.transform='';setTimeout(()=>b.classList.remove('go'),1100)},1900)}})},{passive:true});
}
