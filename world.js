/* 立體書世界：一個場景、低面數、自動降級 */
(()=>{
const cv=document.getElementById('world');if(!cv)return;
const R=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let gl;try{if(!window.THREE)throw 0;gl=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'})}catch(e){R.classList.add('nogl');return}

const ST='d',FLAT=false,Q=new URLSearchParams(location.search),FZ=Q.has('c');
const hsl=(h,f)=>{const k=new THREE.Color(h),o={};k.getHSL(o,THREE.SRGBColorSpace);return f(o,new THREE.Color())};
const red=o=>(o.h<.02||o.h>.93)&&o.s>.5&&o.l<.45;
const P=h=>hsl(h,(o,k)=>red(o)?k.set('#a4574a'):k.setHSL(o.h>.2&&o.h<.5?.2+.1*(o.h-.2):o.h,Math.min(.24,o.s*.32),.27+.6*o.l,THREE.SRGBColorSpace));
const PN=h=>hsl(h,(o,k)=>/ffd766|ffc83d/.test(h)?k.set('#e0b25c'):red(o)?k.set('#7d3550'):k.setHSL(.63,.2,.2+.42*o.l*o.l+.1*o.l,THREE.SRGBColorSpace));
const TX=(()=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');let q=7;const rr=()=>(q=q*16807%2147483647)/2147483647;x.fillStyle='#fff';x.fillRect(0,0,512,512);
 if(ST==='b')for(let i=0;i<420;i++){const y=rr()*512;x.strokeStyle='rgba(60,25,5,'+(.03+rr()*.11)+')';x.lineWidth=.5+rr()*2;x.beginPath();x.moveTo(0,y);x.bezierCurveTo(150,y+rr()*14-7,350,y+rr()*14-7,512,y);x.stroke()}
 else for(let i=0;i<9000;i++){x.fillStyle=rr()<.5?'rgba(255,255,255,.5)':'rgba(70,55,40,'+rr()*.09+')';x.fillRect(rr()*512,rr()*512,.6+rr()*2.4,.6+rr()*1.4)}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t})();
const CF={d:['#a9bcc0','#ece6d8'],k:['#0d1531','#54467f'],g:'#c3c4a0',g2:'#2c3157',h:['#a3ad8c','#93a284','#b7b795'],hn:['#39406f','#2c3565','#222b56'],fog:[24,74],he:[1.35,1.3],su:[2.1,1.35],sc:['#fff0d8','#d9c3dc'],ex:1.1};

const T=THREE,phone=matchMedia('(max-width:800px)').matches;
let dpr=Math.min(devicePixelRatio||1,phone?1.6:1.8);gl.setPixelRatio(dpr);gl.shadowMap.enabled=true;gl.shadowMap.type=T.VSMShadowMap;
gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=CF.ex;
const S=new T.Scene(),cam=new T.PerspectiveCamera(phone?46:34,1,.1,160);
const C=h=>new T.Color(h),mix=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=t=>{t=cl(t);return t*t*(3-2*t)},back=t=>{t=cl(t);const c=1.7;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
const C0=C('#e8f6ff'),C1=C('#a9a4ff'),C2=C('#a8cf84'),C3=C('#7a5aa0'),FG=C('#8d6a9c'),SA=C(CF.sc[0]),SB=C(CF.sc[1]);let sd=11;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
const M={};const DN=[];const mat=(h,o={})=>{const k=h+JSON.stringify(o);if(M[k])return M[k];const m=phone?new T.MeshLambertMaterial({map:TX,...o}):new T.MeshStandardMaterial({map:TX,bumpMap:TX,bumpScale:2,roughness:.95,...o});const a=P(h),b=PN(h);m.color.copy(a);DN.push([m,a,b]);return M[k]=m};
const mesh=(g,m,x=0,y=0,z=0,p=S,cast=1)=>{const o=new T.Mesh(g,typeof m==='string'?mat(m):m);o.position.set(x,y,z);o.castShadow=!!cast;o.receiveShadow=true;p.add(o);return o};
const G=(x=0,y=0,z=0,p=S)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
const box=(a,b,c)=>new T.BoxGeometry(a,b,c),sph=(r,w=14,h=10)=>new T.SphereGeometry(r,w,h),cyl=(a,b,h,s=14)=>new T.CylinderGeometry(a,b,h,s);
// 天空
const day=CF.d.map(C),dusk=CF.k.map(C);
const sky=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:day[0].clone()},b:{value:day[1].clone()}},vertexShader:'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 a,b;varying float h;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(-.06,.42,h)),1.);\n#include <colorspace_fragment>\n}'});
S.add(new T.Mesh(sph(120,24,16),sky));S.fog=new T.Fog(day[1].clone(),CF.fog[0],CF.fog[1]);
const hemi=new T.HemisphereLight('#e8f6ff','#8fbf6a',1.5);S.add(hemi);
const sun=new T.DirectionalLight('#fff0d2',2.6);sun.position.set(-11,13,8);sun.castShadow=true;sun.shadow.mapSize.set(phone?1024:2048,phone?1024:2048);Object.assign(sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:1,far:45});sun.shadow.bias=-.0004;sun.shadow.normalBias=.04;sun.shadow.radius=7;sun.shadow.blurSamples=phone?8:14;S.add(sun);
// 草地與遠山
const GA=C(CF.g),GB=C(CF.g2);const grass=new T.MeshLambertMaterial({color:CF.g});const gr=mesh(new T.CircleGeometry(95,48),grass,0,-.75,0,S,0);gr.rotation.x=-Math.PI/2;
const hillM=CF.h.map((c,k)=>{const m=new T.MeshLambertMaterial({color:c});DN.push([m,C(c),C(CF.hn[k])]);return m});for(let k=0;k<3;k++){const sh=new T.Shape();sh.moveTo(-70,-4);for(let i=0;i<=40;i++){const x=-70+i*3.5;sh.lineTo(x,3.2+k*2.1+Math.sin(x*.09+k*2.1)*2.1+Math.sin(x*.21+k)*.8)}sh.lineTo(70,-4);const m=mesh(new T.ExtrudeGeometry(sh,{depth:.25,bevelEnabled:false}),hillM[k],0,-1,-24-k*9,S,0)}
const nightM=new T.MeshBasicMaterial({color:'#ffe9b8',fog:false,transparent:true,opacity:0}),starM=new T.PointsMaterial({color:'#efeaff',size:phone?2.2:2.6,sizeAttenuation:false,fog:false,transparent:true,opacity:0});const moon=mesh(new T.CircleGeometry(phone?2.6:3,48),nightM,phone?10:29,phone?8:10,-52,S,0);{const a=[];for(let i=0;i<150;i++)a.push(-60+rnd()*120,9+rnd()*34,-54);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));S.add(new T.Points(g,starM))}
const clouds=G();clouds.visible=false;for(let i=0;i<9;i++){const g=G(-36+i*9,10+rnd()*8,-22-rnd()*18,clouds);for(let k=0;k<4;k++){const o=mesh(sph(1,12,8),mat('#ffffff',{fog:false}),k*1.3-2,rnd()*.5,0,g,0);o.scale.setScalar(.9+rnd()*.9);o.scale.y*=.62;if(FLAT)o.scale.z*=.12}}
// 書
const book=G();const cover='#7a1226',paper='#fff8e8';
function half(s){const g=G(0,0,0,book);mesh(box(6.5,.16,9),cover,s*3.25,-.62,0,g);for(let i=0;i<4;i++)mesh(box(6.1-i*.03,.125,8.5),i%2?'#f3e7cc':paper,s*3.05,-.07-i*.128,0,g);
 const l=mesh(new T.CircleGeometry(1,40),mat('#a6d96b'),s*3.1,.006,0,g,0);l.rotation.x=-Math.PI/2;l.scale.set(2.75,3.9,1);return g}
const L=half(-1),Rh=half(1);
new T.TextureLoader().load('img/logo.png',t=>{t.colorSpace=T.SRGBColorSpace;const p=mesh(new T.PlaneGeometry(4.4,1.8),new T.MeshBasicMaterial({map:t,transparent:true,color:'#e8cf9a'}),-3.25,-.715,0,L,0);p.rotation.set(Math.PI/2,0,Math.PI);});
const path=new T.Shape();path.moveTo(-.32,0);path.bezierCurveTo(-.2,1.6,-1.6,2.6,-.5,4.2);path.lineTo(.5,4.2);path.bezierCurveTo(-.7,2.6,.7,1.6,.32,0);
const pm=mesh(new T.ShapeGeometry(path,16),'#f6e3b4',0,.018,.35,S,0);pm.rotation.x=Math.PI/2;pm.material=mat('#f6e3b4',{side:T.DoubleSide});pm.receiveShadow=true;
// 立體元件
const pops=[];const pop=(x,z,d,p=S)=>{const g=G(x,0,z,p);pops.push([g,d]);return g};
function peg(p,x,z,col,o={}){const g=G(x,0,z,p),s=o.s||1;mesh(cyl(.085,.25,.64,32),col,0,.31,0,g);mesh(sph(.185,24,18),'#ffd9b8',0,.78,0,g).receiveShadow=false;const h=mesh(new T.SphereGeometry(.212,28,20,0,6.3,0,1.75),o.hair||'#33241e',0,.8,-.02,g);h.rotation.x=-.35;h.castShadow=h.receiveShadow=false;if(o.long)mesh(sph(.15),o.hair||'#33241e',0,.66,-.13,g).scale.set(1.2,1.4,.8);if(o.scarf){const t=mesh(new T.TorusGeometry(.12,.045,8,16),'#c6ea5a',0,.59,0,g);t.rotation.x=1.57}
 g.scale.setScalar(s);g.rotation.y=o.r||0;g.userData.y=0;return g}
const cut=t=>{const h=new T.Shape();if(t){h.moveTo(-.06,0);h.lineTo(-.06,.5);h.bezierCurveTo(-.75,.45,-.75,1.15,-.42,1.25);h.bezierCurveTo(-.4,1.8,.4,1.8,.42,1.25);h.bezierCurveTo(.75,1.15,.75,.45,.06,.5);h.lineTo(.06,0)}else{h.moveTo(-.07,0);h.lineTo(-.07,.4);[[.62,.4],[.2,.95],[.48,.9],[.15,1.35],[.36,1.3],[0,2]].forEach(q=>h.lineTo(-q[0],q[1]));[[.36,1.3],[.15,1.35],[.48,.9],[.2,.95],[.62,.4]].forEach(q=>h.lineTo(q[0],q[1]));h.lineTo(.07,.4);h.lineTo(.07,0)}return new T.ExtrudeGeometry(h,{depth:.025,bevelEnabled:false}).translate(0,0,-.012)};const CUT=[cut(0),cut(1)];
function tree(p,x,z,s,t){const g=G(x,0,z,p);if(FLAT){[0,1,2].forEach(k=>{const m=mesh(CUT[t?1:0],t?'#68bd58':'#3f9157',0,0,0,g);m.rotation.y=k*Math.PI/3+.15});g.scale.setScalar(s);return g}if(ST==='b'){mesh(cyl(.05,.07,.5,12),'#5a3a26',0,.25,0,g);if(t){const o=mesh(sph(.55,28,20),'#a6c060',0,1.05,0,g);o.scale.y=1.15}else mesh(new T.ConeGeometry(.5,1.7,32),'#3f9157',0,1.25,0,g);g.scale.setScalar(s);return g}
if(ST==='d'){mesh(cyl(.05,.07,.5,12),'#8a5a38',0,.25,0,g);if(t){mesh(sph(.56,28,20),'#68bd58',0,1.05,0,g);mesh(sph(.36,24,18),'#4fa653',.34,.85,.12,g)}else{const o=mesh(sph(.48,28,20),'#347f50',0,1.25,0,g);o.scale.y=1.9}g.scale.setScalar(s);return g}mesh(cyl(.09,.13,.6,8),'#8a5a38',0,.3,0,g);if(t){mesh(sph(.55,10,8),'#4fa653',0,1,0,g);mesh(sph(.38,10,8),'#68bd58',.28,1.3,.1,g);mesh(sph(.34,10,8),'#3f9550',-.28,1.22,-.08,g)}else for(let i=0;i<3;i++)mesh(new T.ConeGeometry(.62-i*.14,.72,9),i%2?'#3f9157':'#347f50',0,.75+i*.42,0,g);g.scale.setScalar(s);return g}
[[-5.2,-3,1.1,0],[-4.2,-3.5,1.3,1],[-2.7,-3.2,1.15,0],[2.8,-3.3,1.25,0],[4.3,-3.5,1.05,1],[5.4,-2.9,1.3,0],[-5.5,-1,.9,1],[5.6,-.6,.85,0],[-1.9,3.3,.6,1],[2.2,3.4,.55,0],[-5.4,2.9,.7,0],[5.4,2.9,.75,1]].forEach((t,i)=>tree(pop(t[0],t[1],.1+i*.05),0,0,t[2],t[3]));
for(let i=0;i<46;i++){const a=rnd()*6.28,r=12+rnd()*24;const g=tree(S,Math.cos(a)*r,Math.sin(a)*r-2,1+rnd()*1.1,i%3===0);g.position.y=-.75;if(Math.sin(a)>.25||(Math.cos(a)*r<-3||phone&&Math.abs(Math.cos(a)*r)<10)){S.remove(g);continue}g.traverse(o=>o.castShadow=false)}
// 家
const H=pop(0,-1.2,.45),W=3.1,D=2.3,ht=1.85;
mesh(box(W+.5,.12,D+.5),'#e7d3a5',0,.06,0,H);mesh(box(W,ht,.1),'#fff4dc',0,ht/2+.1,-D/2,H);[-1,1].forEach(s=>mesh(box(.1,ht,D),'#fbe9c8',s*W/2,ht/2+.1,0,H));
const tri=new T.Shape();tri.moveTo(-W/2,0);tri.lineTo(W/2,0);tri.lineTo(0,1.15);const gable=new T.ExtrudeGeometry(tri,{depth:.1,bevelEnabled:false});
const roof=G(0,ht+.1,0,H);[-D/2-.05,D/2-.05].forEach(z=>mesh(gable,'#fff4dc',0,0,z,roof));const sl=Math.hypot(W/2+.32,1.3);[-1,1].forEach(s=>{const r=mesh(box(sl+.1,.14,D+.7),'#a51d36',s*(W/4+.1),.56,0,roof);r.rotation.z=-s*Math.atan2(1.3,W/2+.2);for(let i=0;i<4;i++){const q=mesh(box(.05,.17,D+.72),'#8a142b',0,0,0,r,0);q.position.x=-sl/2+.3+i*.5}});mesh(box(.36,.9,.36),'#c8705a',.9,1,-.4,roof);
// 標誌的十字窗
const glow=new T.MeshBasicMaterial({color:'#f0d9a4'});const win=(p,x,y,z,s)=>{const g=G(x,y,z,p);const f=mesh(cyl(.3,.3,.04,24),'#6d0f22',0,.12,0,g);f.rotation.x=1.57;mesh(box(.6,.5,.04),'#6d0f22',0,-.1,0,g);[[-.12,.2],[.12,.2],[-.12,-.12],[.12,-.12]].forEach(([a,b])=>mesh(box(.18,b>0?.2:.3,.05),glow,a,b,.012,g,0));g.scale.setScalar(s)};
win(roof,0,.45,D/2+.07,.85);
const doors=[-1,1].map(s=>{const h=G(s*W/2,.1,D/2,H);mesh(box(W/2,ht,.1),'#fff4dc',-s*W/4,ht/2,0,h);win(h,-s*W/4*.86-s*-.12,1.08,.07,1);mesh(box(.34,1.05,.08),'#2f7a52',-s*(W/2-.18),.53,.05,h);mesh(sph(.035,8,6),'#ffd766',-s*(W/2-.08),.55,.11,h);mesh(box(.75,.16,.24),'#8a5a38',-s*W/4*.9,.62,.16,h);for(let i=0;i<4;i++)mesh(sph(.09,8,6),['#ff7d7d','#ffd24d','#ffffff','#ff9ac1'][i],-s*W/4*.9-.27+i*.18,.75,.18,h);return h});
mesh(cyl(.62,.62,.08,24),'#c98a52',0,.72,-.1,H);mesh(cyl(.08,.16,.6,10),'#a66c3a',0,.4,-.1,H);const bk=G(0,.79,-.1,H);[-1,1].forEach(s=>{const b=mesh(box(.3,.04,.36),'#ffffff',s*.15,.02,0,bk);b.rotation.z=s*.16});mesh(box(1.9,.5,.06),'#f3b35b',0,1.3,-D/2+.1,H);[['#c94f4f',-.6],['#4f8fc9',-.3],['#6aa84f',0],['#e0a530',.3],['#8f5fb0',.6]].forEach(([c,x])=>mesh(box(.2,.4,.1),c,x,1.32,-D/2+.16,H));
const fam=[peg(H,-.95,-.25,'#2c6e9e',{s:1,r:1.3}),peg(H,.95,-.25,'#d9607a',{s:.95,r:-1.3,long:1}),peg(H,-.62,.5,'#f2b84b',{s:.7,r:.75}),peg(H,.62,.5,'#5fae62',{s:.64,r:-.75,long:1})];fam.forEach(f=>f.position.y=.12);
const lamp=new T.PointLight('#ffd58a',0,7,1.4);lamp.position.set(0,1.75,.2);H.add(lamp);
const warm=(phone?[[0,2.2,2.4]]:[[-3.5,1.2,1.7],[3.6,.9,2.6],[0,1,1.2]]).map(q=>{const l=new T.PointLight('#ffb760',0,phone?11:6,phone?1.2:1.5);l.position.set(...q);S.add(l);return l});
//
const A=pop(-3.5,.9,.7);const arch=mesh(new T.TorusGeometry(1.15,.09,10,40,Math.PI),'#ffffff',0,.35,-.35,A);mesh(cyl(.09,.09,.4,10),'#ffffff',-1.15,.2,-.35,A);mesh(cyl(.09,.09,.4,10),'#ffffff',1.15,.2,-.35,A);
for(let i=0;i<26;i++){const a=i/25*Math.PI;mesh(FLAT?new T.CylinderGeometry(.13,.13,.02,6).rotateX(1.57):sph(.1+rnd()*.07,16,12),['#ff9ab2','#ffffff','#ffd3dc','#7cc46a'][i%4],Math.cos(a)*1.15+(rnd()-.5)*.12,.35+Math.sin(a)*1.15,-.3+rnd()*.15,A)}
peg(A,-.3,.05,'#27324f',{r:.5,s:1.1});const br=peg(A,.3,.05,'#ffffff',{r:-.5,s:1.06,long:1});mesh(new T.ConeGeometry(.4,.75,18),'#ffffff',0,.34,0,br);
const gold=new T.MeshStandardMaterial({color:'#d8a94e',emissive:'#5a3500',emissiveIntensity:.35,roughness:.32,metalness:.35});const rings=G(0,2.15,-.2,A);[-1,1].forEach(s=>{const r=mesh(new T.TorusGeometry(.42,.075,12,40),gold,s*.27,0,0,rings);r.rotation.y=s*.5});
// 後代
const K=pop(3.6,.9,.8);const sap=G(0,0,-.3,K);const trunk=mesh(cyl(.09,.17,1.5,10),'#8a5a38',0,.75,0,sap);const leaves=[];[[0,1.75,0,.72],[-.55,1.45,.1,.5],[.58,1.5,0,.52],[.1,1.4,.45,.45],[-.2,2.15,-.1,.48],[.35,2.05,.15,.42]].forEach((l,i)=>{const o=mesh(FLAT?sph(1,32,20).scale(1,1,.07):sph(1,28,20),['#63bd55','#4fa653','#78cb5f'][i%3],l[0],l[1],l[2],sap);o.userData.s=l[3];leaves.push(o)});
const fruit=[];for(let i=0;i<9;i++){const a=i*2.4,o=mesh(sph(.09,8,6),'#ff5f57',Math.cos(a)*.62,1.45+(i%4)*.2,Math.sin(a)*.5+.12,sap);fruit.push(o)}
const kids=[];[[-1.15,.45,.8],[-.6,.95,-.1],[.55,1,.1],[1.2,.45,-.8],[-1.2,-.5,1],[1.25,-.5,-1]].forEach((k,i)=>kids.push(peg(K,k[0],k[1],'#12604c',{scarf:1,s:.78+(i%3)*.06,r:k[2],long:i%2,hair:i%3?'#33241e':'#4a2f20'})));
// 鳥
const birds=[];for(let i=0;i<6;i++){const g=G();const w=[-1,1].map(s=>{const h=G(0,0,0,g);const t=new T.Shape();t.moveTo(0,-.14);t.lineTo(s*.5,0);t.lineTo(0,.16);const m=mesh(new T.ShapeGeometry(t),mat('#ffffff',{side:T.DoubleSide}),0,0,0,h,0);m.rotation.x=-1.57;return h});birds.push([g,w,rnd()*6])}
// 兩百戶
const N=200,hs=[];for(let i=0;hs.length<N&&i<900;i++){const r=10.5+Math.sqrt(i)*1.25,a=i*2.39996;const x=Math.cos(a)*r*1.15,z=Math.sin(a)*r-3;if(Math.abs(x)<8.6&&Math.abs(z)<6.6||z>11)continue;hs.push([x,z,.75+rnd()*.45,rnd()*.8-.4])}
hs.sort((a,b)=>Math.hypot(a[0],a[1])-Math.hypot(b[0],b[1]));
const inst=(g,m,n=N)=>{const o=new T.InstancedMesh(g,m,n);o.frustumCulled=false;S.add(o);return o};
const vm=(()=>{const m=new T.MeshLambertMaterial({color:'#f4efe4'});DN.push([m,C('#f4efe4'),C('#6a6f9c')]);return m})(),wall=inst(box(1.2,.95,1.1).translate(0,.47,0),vm),rf=inst(new T.ConeGeometry(1.06,.75,4).rotateY(Math.PI/4).translate(0,1.3,0),vm),wn=inst(box(.34,.4,.06).translate(0,.5,.56),new T.MeshBasicMaterial({color:'#fff'}));
const wc=['#fff4dc','#f7e3c8','#fdeff0','#eef6f4'],rc=['#a51d36','#2f7a62','#d98a3d','#3f6f9e','#8b4a6b'];hs.forEach((h,i)=>{wall.setColorAt(i,C(wc[i%4]));rf.setColorAt(i,C(['#b98a78','#a4574a','#8a9a80','#c2a27a','#7d8a94'][i%5]));wn.setColorAt(i,C('#ffd35c'))});
const O=new T.Object3D();let lastV=-1;function village(v){if(Math.abs(v-lastV)<.002)return;lastV=v;hs.forEach((h,i)=>{const t=back((v*1.5-i/N)*2.2),s=Math.max(.0001,t*h[2]);O.position.set(h[0],-.75,h[1]);O.rotation.y=h[3];O.scale.set(s,s,s);O.updateMatrix();[wall,rf,wn].forEach(m=>m.setMatrixAt(i,O.matrix))});[wall,rf,wn].forEach(m=>m.instanceMatrix.needsUpdate=true);wall.visible=rf.visible=wn.visible=v>0}
let lastLit=-1;function lit(n){n=n|0;if(n===lastLit)return;lastLit=n;const on=C('#ffd35c'),off=C('#6d6a72');for(let i=0;i<N;i++)wn.setColorAt(i,i<n?on:off);wn.instanceColor.needsUpdate=true}
// 鏡頭
const V=(x,y,z)=>new T.Vector3(x,y,z);
const K1=phone?[[V(0,11.5,20),V(0,.9,-.6)],[V(-3.5,3.1,7.6),V(-3.5,1.1,.6)],[V(0,2.7,6.6),V(0,1.15,-1)],[V(3.6,3.1,7.6),V(3.6,1.2,.6)],[V(0,12,30),V(0,2.5,-6)]]
:[[V(1.5,6.6,20),V(0,1.5,-.4)],[V(-1.4,2.8,8.2),V(-3.5,1.25,.5)],[V(1.6,2.4,6.4),V(0,1.25,-1.2)],[V(1.4,2.9,8.4),V(3.6,1.3,.5)],[V(0,11,30),V(0,4.2,-7)]];
const pos=V(0,0,0),tgt=V(0,0,0);let W0=0,H0=0,cp=0,mx=0,my=0,ox=0;
function size(){const r=cv.getBoundingClientRect();if(r.width===W0&&r.height===H0)return;W0=r.width;H0=r.height;gl.setSize(W0,H0,false);cam.aspect=W0/H0;cam.updateProjectionMatrix()}
const st=document.querySelector('.story');
const prog=()=>{const r=st.getBoundingClientRect();return cl(-r.top/(r.height-innerHeight))*4};
if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
let lastDk=-1;const HA=C('#fff8ec'),HB=C('#c9cbe6'),HC=C('#9a8468'),HD=C('#4a4a68'),GW=C('#f0d9a4'),GX=C('#ffd98a');let t0=0,seen=true,ema=16,lt=0,low=0;
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)requestAnimationFrame(loop)}).observe(st);
let run=0;
function loop(now){if(!seen||document.hidden){run=0;return}run=1;const dt=Math.min(60,now-lt||16);lt=now;if(!t0){gl.compile(S,cam);t0=performance.now()}draw(performance.now(),dt);
 ema=ema*.95+dt*.05;if(now-t0>5000&&ema>25&&low<3){low++;ema=16;if(low===1)dpr=1.15;if(low===2){sun.shadow.mapSize.set(512,512);sun.shadow.map&&sun.shadow.map.dispose();sun.shadow.map=null;dpr=1}if(low===3)gl.shadowMap.autoUpdate=false;gl.setPixelRatio(dpr);W0=0}
 if(!calm)requestAnimationFrame(loop)}
function draw(now,dt){if(!t0)t0=now;size();const el=calm||FZ?9:(now-t0)/1000,t=now/1000,goal=prog();if(FZ)cp=+Q.get('c');else cp=calm?goal:cp+(goal-cp)*(1-Math.exp(-dt/130));
 const open=sm((el-.35)/1.7);L.rotation.z=-(1-open)*Math.PI;pm.visible=open>.9;
 pops.forEach(([g,d])=>{const k=back((el-1.15-d)/.8);g.visible=el>1.15+d;g.scale.setScalar(Math.max(.001,k));g.rotation.x=-(1-cl(k))*1.4});
 const i=Math.min(3,Math.floor(cp)),f=sm(cp-i);pos.lerpVectors(K1[i][0],K1[i+1][0],f);tgt.lerpVectors(K1[i][1],K1[i+1][1],f);
 const far=1-cl(cp);if(!calm){pos.x+=mx*1.6+Math.sin(t*.25)*.35*(.4+far);pos.y-=my*.8}pos.z+=(1-sm((el-.1)/2.6))*7;pos.y+=(1-sm((el-.1)/2.6))*4;
 cam.position.copy(pos);cam.lookAt(tgt);
 if(phone)cam.setViewOffset(W0,H0,0,H0*(mix(-.16,.2,sm(cp))-.3*sm(cp-3)),W0,H0);else{const side=[.21,-.2,.2,-.2,0];const a=mix(side[i],side[i+1],f);cam.setViewOffset(W0,H0,-W0*a,H0*mix(-.05,0,cl(cp)),W0,H0)}
 const w=n=>sm(1-Math.abs(cp-n)*1.25);const hOpen=w(2);doors[0].rotation.y=-hOpen*1.9;doors[1].rotation.y=hOpen*1.9;roof.position.y=ht+.1+hOpen*1.05;roof.rotation.z=hOpen*.1;
 lamp.intensity=hOpen*8+sm(cp-3)*6;rings.rotation.y=t*.9;rings.position.y=2.15+Math.sin(t*1.6)*.07;
 const gk=sm((cp-1.9)/.95),gs=mix(.5,1,gk);trunk.scale.set(1,gs,1);trunk.position.y=.75*gs;leaves.forEach((o,k)=>{const s=o.userData.s*mix(k<2?.5:.08,1,sm(gk*1.6-k*.1));o.scale.setScalar(s);o.position.y=(o.userData.y0||(o.userData.y0=o.position.y))*gs});fruit.forEach((o,k)=>o.scale.setScalar(Math.max(.001,back((gk-.6-k*.03)*3))));
 kids.forEach((k,n)=>k.position.y=Math.abs(Math.sin(t*1.6+n*1.1))*.09*(.25+w(3)));fam.forEach((k,n)=>k.rotation.z=Math.sin(t*2+n)*.05);
 const dk=sm((cp-3.1)/.8);village(sm((cp-3)/.75));lit(7+sm((cp-3.35)/.6)*193);
 sky.uniforms.a.value.lerpColors(day[0],dusk[0],dk);sky.uniforms.b.value.lerpColors(day[1],dusk[1],dk);S.fog.color.copy(sky.uniforms.b.value);
 if(Math.abs(dk-lastDk)>.002){lastDk=dk;DN.forEach(([m,a,b])=>m.color.lerpColors(a,b,dk));hemi.color.lerpColors(HA,HB,dk);hemi.groundColor.lerpColors(HC,HD,dk);nightM.opacity=starM.opacity=sm((dk-.45)/.5);moon.position.y=(phone?8:10)-6*(1-dk);glow.color.lerpColors(GW,GX,dk);warm.forEach(l=>l.intensity=dk*(phone?16:9))}R.classList.toggle('night',cp>3.42);hemi.intensity=mix(CF.he[0],CF.he[1],dk);sun.intensity=mix(CF.su[0],CF.su[1],dk);sun.color.lerpColors(SA,SB,dk);
 grass.color.lerpColors(GA,GB,dk);clouds.position.x=Math.sin(t*.04)*7;birds.forEach(([g,wg,o])=>{const a=t*.22+o;g.position.set(Math.cos(a)*(8+o),5.5+Math.sin(a*2)+o*.3,Math.sin(a)*5-4);g.rotation.y=-a+Math.PI;wg[0].rotation.z=Math.sin(t*9+o)*.6;wg[1].rotation.z=-Math.sin(t*9+o)*.6});
 gl.render(S,cam);R.classList.add('gl')}
addEventListener('visibilitychange',()=>{if(!document.hidden&&seen)requestAnimationFrame(loop)});
addEventListener('resize',()=>{if(calm)draw(performance.now(),16)});if(calm)addEventListener('scroll',()=>requestAnimationFrame(n=>draw(n,16)),{passive:true});
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();R.classList.add('nogl')});
window._world={draw,S,cam,gl};
})();
