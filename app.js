(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const R=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const top=$('.top'),menu=$('#menu'),bg=$('.burger');
// 選單
const setM=o=>{R.classList.toggle('mo',o);menu.inert=!o;bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'關閉選單':'開啟選單');document.body.style.overflow=o?'hidden':''};
bg.onclick=()=>setM(!R.classList.contains('mo'));
menu.addEventListener('click',e=>{if(e.target.closest('a'))setM(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')setM(false)});
addEventListener('pageshow',()=>setM(false));
// 進場
$$('.row,.fe,.vg>*,.cg .camp,.big,.st>div,.ni,.let,.yr').forEach(e=>{if(!e.closest('#list')&&e.getBoundingClientRect().top>innerHeight)e.classList.add('rv')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.05});
$$('.rv,.mc,.tl li,.st').forEach(e=>io.observe(e));
// 步驟路
const way=$('.way');let road=null;
function layRoad(){if(!way)return;const s=$('.road',way),b=way.getBoundingClientRect(),m=matchMedia('(max-width:700px)').matches;
 const pts=$$('.dot',way).map(d=>{const r=d.getBoundingClientRect();return[r.left+r.width/2-b.left,r.top+r.height/2-b.top]});
 let d='M'+pts[0];for(let i=1;i<pts.length;i++){const[a,y]=pts[i-1],[x,z]=pts[i],k=m?(i%2?26:-20):(i%2?170:-170),h=(z-y)/3;d+=`C${a+k} ${y+h} ${x+k} ${z-h} ${x} ${z}`}
 s.setAttribute('viewBox',`0 0 ${b.width} ${b.height}`);$$('path',s).forEach(p=>p.setAttribute('d',d));road=$('.r1',s);const L=road.getTotalLength();road.style.strokeDasharray=L;road._L=L}
// 兩百扇窗
const cv=$('#wins');let N=-1;
function wins(n){if(!cv||n===N&&!cv._d)return;N=n;cv._d=0;const W=cv.clientWidth,H=cv.clientHeight,q=Math.min(devicePixelRatio||1,2);
 if(cv.width!==W*q|0){cv.width=W*q|0;cv.height=H*q|0}const c=cv.getContext('2d');c.setTransform(q,0,0,q,0,0);c.clearRect(0,0,W,H);
 const cols=W<600?20:25,rows=200/cols,cw=W/cols,ch=H/rows,w=Math.min(cw*.66,ch*.56),h=Math.min(ch*.82,w*1.5);
 const mid=Math.floor(cols/2)-3,first=[];for(let i=0;i<7;i++)first.push(Math.floor(rows/2)*cols+mid+i);
 for(let k=0;k<200;k++){const id=ORD[cols]||(ORD[cols]=order(cols,rows,first));const i=id[k],x=(i%cols+.5)*cw-w/2,y=(Math.floor(i/cols)+.5)*ch-h/2,on=k<n;
  c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y+w/2);c.arc(x+w/2,y+w/2,w/2,Math.PI,0);c.lineTo(x+w,y+h);c.closePath();
  c.fillStyle=on?(k<7?'#fff':k%5===0?'#f3d79a':'#ffd98a'):'#2c3565';c.fill();
  c.fillStyle='#141d40';const t=Math.max(1.2,w*.09);c.fillRect(x+w/2-t/2,y,t,h);c.fillRect(x,y+h*.45,w,t)}}
const ORD={};function order(c,r,f){const a=[];for(let i=0;i<200;i++)if(!f.includes(i))a.push(i);const cx=(c-1)/2,cy=(r-1)/2;let s=7;const rnd=()=>(s=s*16807%2147483647)/2147483647;
 return f.concat(a.map(i=>[Math.hypot((i%c-cx)/c,(Math.floor(i/c)-cy)/r*.6)+rnd()*.22,i]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]))}
// 捲動
const hero=$('.hero'),pin=$('.pin'),lit=$$('.lit span'),say=$('.say'),hz=$('.hz'),track=$('.track'),fam=$('.fam');
const story0=$('.story');const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));let last=0,tick=0,prog;
if(document.body.classList.contains('read')){prog=document.createElement('div');prog.className='prog';document.body.append(prog)}
function frame(){tick=0;const y=scrollY,vh=innerHeight;
 top.classList.toggle('on',hero?y>hero.offsetHeight-80:y>60);
 top.classList.toggle('hide',y>last+2&&y>(story0?story0.offsetHeight:vh)&&!R.classList.contains('mo'));if(Math.abs(y-last)>2)last=y;
 if(hero&&!calm){const p=cl(y/(hero.offsetHeight-vh)/.82);if(p<1||hero._q!==1){const e=p*p*(3-2*p);pin.style.setProperty('--q',e.toFixed(4));hero._q=p}}
 if(say){const r=say.getBoundingClientRect(),p=cl((vh*.82-r.top)/(r.height*.85)),n=Math.ceil(p*lit.length);if(n!==say._n){say._n=n;lit.forEach((s,i)=>s.classList.toggle('o',calm||i<n))}}
 if(hz&&getComputedStyle($('.hpin')).position==='sticky'){const r=hz.getBoundingClientRect(),p=cl(-r.top/(r.height-vh));track.style.transform=`translate3d(${-p*(track.scrollWidth-innerWidth)}px,0,0)`}else if(track)track.style.transform='';
 if(fam&&cv){const r=cv.getBoundingClientRect(),p=calm?1:cl((vh*.85-r.top)/(vh*.5));wins(7+Math.round(p*193))}
 if(road){const r=way.getBoundingClientRect(),p=calm?1:cl((vh*.68-r.top)/r.height);road.style.strokeDashoffset=road._L*(1-p)}
 if(prog){const h=R.scrollHeight-vh;prog.style.transform=`scaleX(${h>0?y/h:0})`}
 }
const ask=()=>{if(!tick)tick=requestAnimationFrame(frame)};
addEventListener('scroll',ask,{passive:true});
new ResizeObserver(()=>{if(cv)cv._d=1;layRoad();ask()}).observe(document.body);
layRoad();frame();document.fonts&&document.fonts.ready.then(()=>{layRoad();ask()});
// 立體書章節
const story=$('.story'),chs=$$('.ch');if(story){const f=()=>{const r=story.getBoundingClientRect(),p=cl(-r.top/(r.height-innerHeight))*4;chs.forEach((c,i)=>c.classList.toggle('on',Math.abs(p-i)<(i===0?.3:.36)))};addEventListener('scroll',()=>requestAnimationFrame(f),{passive:true});f()}
// 旋轉環
const rr=$('.rr');if(rr){const cs=$$('.camp',rr),n=cs.length,st=360/n;let a=0,g=0,dn=null,mv=0,vis=0,raf=0;
 const lay=()=>{const w=cs[0].offsetWidth,rad=Math.round(w/2/Math.tan(Math.PI/n)*1.12)+20;cs.forEach((c,i)=>c.style.transform=`rotateY(${i*st}deg) translateZ(${rad}px)`);rr._r=rad};
 const step=()=>{raf=0;if(dn===null&&!calm&&mv===0&&!rr._h)g-=.06;a+=(g-a)*.12;rr.style.transform=`translateZ(${-rr._r}px) rotateX(-4deg) rotateY(${a}deg)`;if(vis)raf=requestAnimationFrame(step)};
 new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis&&!raf)step()}).observe(rr);
 const rs=rr.parentNode;let sx=0,sg=0;rs.addEventListener('pointerdown',e=>{dn=e.pointerId;sx=e.clientX;sg=g;mv=0});addEventListener('pointermove',e=>{if(dn!==e.pointerId)return;const d=e.clientX-sx;if(Math.abs(d)>6)mv=1;g=sg+d*.28});
 const up=()=>{if(dn===null)return;dn=null;if(mv){g=Math.round(g/st)*st;rr._h=1;setTimeout(()=>{mv=0},60);clearTimeout(rr._t);rr._t=setTimeout(()=>rr._h=0,4000)}};addEventListener('pointerup',up);addEventListener('pointercancel',up);
 rs.addEventListener('click',e=>{if(mv)e.preventDefault()},true);rs.addEventListener('dragstart',e=>e.preventDefault());
 const go=d=>{g=Math.round(g/st)*st+d*st;rr._h=1;clearTimeout(rr._t);rr._t=setTimeout(()=>rr._h=0,5000)};$('#rp').onclick=()=>go(1);$('#rn').onclick=()=>go(-1);
 rr.addEventListener('focusin',e=>{const i=cs.indexOf(e.target.closest('.camp'));if(i>=0&&e.target.matches(':focus-visible')){g=-i*st;rr._h=1}});
 lay();addEventListener('resize',lay)}
// 滑鼠傾斜
if(matchMedia('(hover:hover)').matches&&!calm)$$('.fe,.let,.cg .camp,.vid,.ys a').forEach(e=>{e.addEventListener('pointermove',v=>{const r=e.getBoundingClientRect(),x=(v.clientX-r.left)/r.width-.5,y=(v.clientY-r.top)/r.height-.5;e.style.transition='transform .12s';e.style.transform=`perspective(800px) rotateX(${-y*9}deg) rotateY(${x*11}deg) translateZ(12px)`});e.addEventListener('pointerleave',()=>{e.style.transition='transform .5s';e.style.transform=''})});
// 影片
document.addEventListener('click',e=>{const b=e.target.closest('.yt');if(!b||b.querySelector('iframe'))return;const f=document.createElement('iframe');f.src=`https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1`;f.allow='autoplay;encrypted-media;fullscreen';f.allowFullscreen=true;f.title=b.getAttribute('aria-label');b.append(f)});
// 相片
const gi=$$('.gal img');if(gi.length){const d=document.createElement('dialog');d.className='lb';d.innerHTML='<img alt=""><button class="x">關閉</button><button class="l">上一張</button><button class="n">下一張</button>';document.body.append(d);let k=0;const sh=i=>{k=(i+gi.length)%gi.length;$('img',d).src=gi[k].src};
 gi.forEach((g,i)=>{g.tabIndex=0;g.setAttribute('role','button');g.setAttribute('aria-label','放大照片');g.onclick=()=>{sh(i);d.showModal()};g.onkeydown=e=>{if(e.key==='Enter')g.onclick()}});
 $('.x',d).onclick=()=>d.close();$('.l',d).onclick=()=>sh(k-1);$('.n',d).onclick=()=>sh(k+1);d.onclick=e=>{if(e.target===d)d.close()};
 d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')sh(k-1);if(e.key==='ArrowRight')sh(k+1)});let sx;d.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});d.addEventListener('touchend',e=>{const m=e.changedTouches[0].clientX-sx;if(Math.abs(m)>50)sh(k+(m<0?1:-1))})}
// 文章搜尋
const list=$('#list');if(list)addEventListener('DOMContentLoaded',()=>{const A=window.ARTS,q=$('#q'),sub=$('#sub');let c='',n=24;
 const E=(t,x,k)=>{const e=document.createElement(t);e.textContent=x;if(k)e.className=k;return e};
 const go=()=>{const v=q.value.trim().toLowerCase(),r=A.filter(a=>(!c||(c==='camp'?CAMPC.includes(a[2]):a[2]==c))&&(!v||(a[0]+a[3]+CN[a[2]]).toLowerCase().includes(v)));
  list.replaceChildren(...r.slice(0,n).map(a=>{const e=E('a','','row');e.href=a[1];e.append(E('h3',a[0]),E('p',a[3]),E('small',CN[a[2]]));return e}));
  $('#cnt').textContent=r.length?`${r.length} 篇文章`:'找不到符合的文章，換個關鍵字試試。';$('#more').hidden=r.length<=n;$('#more').style.display=r.length<=n?'none':''};
 const pick=v=>{c=v;n=24;$$('.find .chips button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===c||(b.dataset.c==='camp'&&CAMPC.includes(+c)&&c!=='')));sub.hidden=!(c==='camp'||(c!==''&&CAMPC.includes(+c)));go()};
 $$('.find .chips button').forEach(b=>b.onclick=()=>pick(b.dataset.c));q.oninput=()=>{n=24;go()};$('#more').onclick=()=>{n+=36;go()};
 const hs=()=>pick(location.hash==='#camp'?'camp':'');addEventListener('hashchange',hs);hs()});
})();
;(()=>{const s=document.querySelector('.story');if(!s)return;const f=()=>document.body.classList.toggle('past',s.getBoundingClientRect().bottom<90);addEventListener('scroll',f,{passive:true});f()})();
/* 一段式：滑一下走一幕；上下箭頭 */
;(()=>{const st=document.querySelector('.story');if(!st)return;
const R=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,N=5;
const top0=()=>st.getBoundingClientRect().top+scrollY,stop=i=>i>=N?top0()+st.offsetHeight:top0()+(st.offsetHeight-innerHeight)*i/(N-1);
const near=()=>{let b=0,d=1e9;for(let i=0;i<=N;i++){const e=Math.abs(scrollY-stop(i));if(e<d){d=e;b=i}}return b};
const zone=()=>scrollY<stop(N)-2,set=y=>window.scrollTo({top:y,behavior:'instant'});
let anim=0,cur=near(),touching=false,idle;
function go(y,ms,done){if(anim)return;const a=scrollY,d=y-a;if(Math.abs(d)<1){done&&done();return}
 if(calm){set(y);ui();done&&done();return}
 anim=1;const t0=performance.now();let ended=0;const end=()=>{if(ended)return;ended=1;set(y);anim=0;ui();done&&done()};
 const f=n=>{if(ended)return;const t=Math.min(1,Math.max(0,(n-t0)/ms)),e=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;set(a+d*e);t<1?requestAnimationFrame(f):end()};requestAnimationFrame(f);setTimeout(end,ms+400)}
const to=i=>{cur=Math.max(0,Math.min(N,i));go(stop(cur),cur===N?850:1050)};
const step=d=>{if(anim)return;to(near()+d)};
/* 進入故事區：擋掉連續捲動 */
let lastW=0,held=false,peak=0;
addEventListener('wheel',e=>{if(R.classList.contains('mo')||document.body.classList.contains('mo')||e.ctrlKey)return;
 const up=e.deltaY<0,inz=zone()||(up&&scrollY<=stop(N)+2);const now=performance.now(),q=now-lastW;lastW=now;
 if(!inz&&!anim&&!(held&&q<140)){held=false;return}
 e.preventDefault();const v=Math.abs(e.deltaY);
 if(q>140)held=false;else if(held&&!anim&&v>peak*1.8+12)held=false;
 peak=held?peak*.96:v;
 if(anim||held||v<3)return;held=true;peak=v;step(up?-1:1)},{passive:false});
let ty=0,tx=0,tm=false;
addEventListener('touchstart',e=>{touching=true;ty=e.touches[0].clientY;tx=e.touches[0].clientX;tm=e.touches.length===1&&zone()&&st.contains(e.target)},{passive:true});
addEventListener('touchmove',e=>{if(tm&&e.touches.length===1&&e.cancelable)e.preventDefault()},{passive:false});
addEventListener('touchend',e=>{touching=false;if(!tm)return;tm=false;const c=e.changedTouches[0],dy=ty-c.clientY;if(Math.abs(dy)>36&&Math.abs(dy)>Math.abs(tx-c.clientX))step(dy>0?1:-1)},{passive:true});
addEventListener('touchcancel',()=>{touching=tm=false},{passive:true});
addEventListener('keydown',e=>{if(e.altKey||e.metaKey||e.ctrlKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||R.classList.contains('mo')||document.body.classList.contains('mo'))return;
 const k=e.key,sp=k===' '&&!/^(A|BUTTON)$/.test(e.target.tagName),d=k==='ArrowDown'||k==='PageDown'||sp&&!e.shiftKey?1:k==='ArrowUp'||k==='PageUp'||sp&&e.shiftKey?-1:0;
 if(!d||!(zone()||d<0&&scrollY<=stop(N)+2))return;e.preventDefault();step(d)});
/* 從下方滑回來或拖捲軸：停住並對齊最近一幕；衝進來時先煞車 */
let py=scrollY;addEventListener('scroll',()=>{const y=scrollY;ui();
 if(!anim&&!touching&&y<py&&py>=stop(N)-2&&y<stop(N)-2){py=y;R.style.overflow='hidden';go(stop(N-1),700,()=>{R.style.overflow='';cur=N-1});held=true;return}
 py=y;clearTimeout(idle);idle=setTimeout(()=>{if(!anim&&!touching&&zone()){const i=near();if(Math.abs(scrollY-stop(i))>2){cur=i;go(stop(i),450)}}},160)},{passive:true});
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(!anim&&scrollY<stop(N)-innerHeight*.5)set(stop(Math.min(cur,N-1)))},120)});
/* 箭頭 */
const nav=document.createElement('nav');nav.className='steps';nav.setAttribute('aria-label','分段瀏覽');
const ic=u=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(u?'M5 15l7-7 7 7':'M5 9l7 7 7-7')+'"/></svg>';
nav.innerHTML='<button class="su" aria-label="上一段">'+ic(1)+'</button><span aria-hidden="true"></span><button class="sd" aria-label="下一段">'+ic(0)+'</button>';document.body.append(nav);
const[u,n,d]=nav.children,secs=()=>[...document.querySelectorAll('main>section,main>.mar')].filter(s=>s!==st).map(s=>s.getBoundingClientRect().top+scrollY);
const max=()=>R.scrollHeight-innerHeight;
function jump(k){if(anim)return;if(zone()||k<0&&scrollY<=stop(N)+2)return step(k);
 const y=scrollY,L=secs(),vh=innerHeight;let t;
 if(k>0){t=L.find(v=>v>y+8);if(t===undefined)t=max();if(t>y+vh)t=y+vh*.82}
 else{t=[stop(N),...L].filter(v=>v<y-8).pop();if(t===undefined)t=stop(N);if(t<y-vh)t=y-vh*.82}
 go(Math.max(0,Math.min(max(),t)),750)}
u.onclick=()=>jump(-1);d.onclick=()=>jump(1);
function ui(){const z=scrollY<stop(N)-innerHeight*.5,i=Math.min(N-1,near());nav.classList.toggle('in',z);n.textContent=z?(i+1)+' / '+N:'';u.disabled=scrollY<4;d.disabled=scrollY>max()-4}
document.fonts&&document.fonts.ready.then(ui);ui();idle=setTimeout(()=>{if(!anim&&zone()){cur=near();set(stop(cur));ui()}},400)})();
