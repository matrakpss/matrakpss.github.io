// Kostüm odası: oyundaki Tom modeli, renk maskesiyle boyanır
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
const kutu=document.getElementById('oda'),az=matchMedia('(prefers-reduced-motion:reduce)').matches;
const c=(r,g,b)=>new T.Color().setRGB(r,g,b,T.SRGBColorSpace);
const RENK=[['Lacivert ve turuncu',[.045,.11,.34],[.95,.38,.04]],['Kırmızı ve altın',[.55,.03,.04],[.93,.68,.1]],['Yeşil ve limon',[.03,.28,.2],[.8,.88,.15]],['Siyah ve mavi',[.05,.05,.06],[.05,.62,.9]],['Mor ve nane',[.24,.06,.42],[.2,.85,.55]],['Gümüş ve kırmızı',[.7,.72,.75],[.72,.04,.06]],['Pembe ve beyaz',[.92,.3,.52],[.98,.9,.94]],['Sarı ve siyah',[.86,.55,.05],[.07,.07,.08]]];
const MASKE=['Sade','Noel','Kedi','Robot','Mohikan'];
const HAR=[['Bekle','bekle'],['Koş','kos'],['Yumruk','yumruk1'],['Tekme','tekme'],['Aparkat','aparkat'],['Dans','dans'],['Sevin','sevin'],['Uç','uc'],['Sallan','sallan'],['Tırman','tirman']];
const g=new T.WebGLRenderer({antialias:true,alpha:true});g.setPixelRatio(Math.min(devicePixelRatio,2));g.toneMapping=T.ACESFilmicToneMapping;g.toneMappingExposure=1.15;g.shadowMap.enabled=true;g.shadowMap.type=T.PCFSoftShadowMap;kutu.append(g.domElement);
const s=new T.Scene(),k=new T.PerspectiveCamera(30,1,.1,50);
s.add(new T.HemisphereLight(0xcfe4ff,0x8a8172,1.9));
const gun=new T.DirectionalLight(0xfff0d8,3.6);gun.position.set(2.5,4.5,3);gun.castShadow=true;gun.shadow.mapSize.set(1024,1024);Object.assign(gun.shadow.camera,{left:-2,right:2,top:2.6,bottom:-1});gun.shadow.radius=5;gun.shadow.bias=-.0004;gun.shadow.normalBias=.02;s.add(gun);
const arka=new T.DirectionalLight(0x9cc4ff,2.4);arka.position.set(-3,2.5,-3);s.add(arka);
const yer=new T.Mesh(new T.CircleGeometry(6,48),new T.ShadowMaterial({opacity:.35}));yer.rotation.x=-Math.PI/2;yer.receiveShadow=true;s.add(yer);
const don=new T.Group();s.add(don);
const tl=new T.TextureLoader(),dk=(a,renk)=>{const t=tl.load(new URL('../av/'+a+'.jpg',import.meta.url).href,ciz1);t.flipY=false;t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;return t};
const u={r1:{value:c(...RENK[0][1])},r2:{value:c(...RENK[0][2])}};
const kum=a=>{const m=new T.MeshStandardMaterial({roughness:.46,metalness:.1,normalMap:dk(a+'_n'),side:T.DoubleSide}),ms=dk(a+'_m'),be=dk(a+'_a');
 m.onBeforeCompile=q=>{Object.assign(q.uniforms,u,{ms:{value:ms},be:{value:be}});q.fragmentShader='uniform vec3 r1,r2;uniform sampler2D ms,be;\n'+q.fragmentShader
  .replace('#include <map_fragment>','vec3 mk=texture2D(ms,vNormalMapUv).rgb;float bz=texture2D(be,vNormalMapUv).r;diffuseColor.rgb=r1*mk.r+r2*mk.g+vec3(.0037,.0037,.005)*mk.b+vec3(.83,.91,1.)*bz;')
  .replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=vec3(.83,.91,1.)*bz*.3;')};return m};
let mix,kask,yon=.35,hiz=0,gor=true,sr=0,aks={},su,sm=0;
const mt=(r,p=.5,m=0,e=0)=>{const q=new T.MeshStandardMaterial({color:c(...r),roughness:p,metalness:m});if(e){q.emissive=c(...r);q.emissiveIntensity=e}return q};
const sl=(r,h,t=r)=>new T.CylinderGeometry(t,r,h,20),bx=(x,y,z)=>new T.BoxGeometry(x,y,z);
const uc=(x,y,z)=>{const a=new T.Shape();a.moveTo(-x/2,-y/2);a.lineTo(x/2,-y/2);a.lineTo(0,y/2);const b=new T.ExtrudeGeometry(a,{depth:z,bevelEnabled:false});b.translate(0,0,-z/2);return b};
const ekle=(g,L)=>{for(const [geo,p,r,m] of L){const o=new T.Mesh(geo,m);o.position.set(...p);o.rotation.set(r[0],r[1],r[2],'YXZ');o.castShadow=true;g.add(o)}};
const r2m=mt([1,1,1]);
function maske(i){sm=i;kask.clear();const P=Math.PI;let L=[];
 if(i===1){const by=mt([.95,.95,.95],1),kz=mt([.72,.03,.05],.9),to=new T.TorusGeometry(.11,.026,10,28);to.rotateX(P/2);L=[[to,[0,.035,-.005],[-.12,0,0],by],[sl(.105,.13,.075),[0,.105,-.01],[-.15,0,0],kz],[sl(.076,.12,.045),[.015,.205,-.045],[-.55,0,-.35],kz],[sl(.046,.12,.02),[.07,.25,-.115],[-1.2,0,-1.1],kz],[new T.SphereGeometry(.042,16,12),[.135,.235,-.16],[0,0,0],by]]}
 if(i===2)for(const q of[-1,1])L.push([uc(.085,.11,.035),[q*.062,.115,0],[-.1,q*.2,-q*.32],r2m],[uc(.05,.07,.02),[q*.062,.105,.018],[-.1,q*.2,-q*.32],mt([.95,.6,.65],.8)]);
 if(i===3){const gm=mt([.55,.57,.6],.35,.6),v=mt([.1,.75,1],.1,0,1.5);L=[[sl(.112,.045),[0,-.022,.012],[-.05,0,0],gm],[bx(.15,.022,.03),[0,-.022,.113],[0,0,0],v],[sl(.03,.03),[.112,-.01,0],[0,0,P/2],gm],[sl(.03,.03),[-.112,-.01,0],[0,0,P/2],gm],[sl(.005,.14),[.12,.07,0],[0,0,-.12],gm],[sl(.012,.024),[.128,.145,0],[0,0,0],v]]}
 if(i===4)for(let q=0;q<7;q++){const a=(q-1.5)*.42;L.push([bx(.022,.085,.05),[0,Math.cos(a)*.125,-Math.sin(a)*.125],[-a,0,0],r2m])}
 ekle(kask,L);ciz1()}
function renk(i){sr=i;u.r1.value.copy(c(...RENK[i][1]));u.r2.value.copy(c(...RENK[i][2]));r2m.color.copy(c(...RENK[i][2]));ciz1()}
function oyna(ad){const y=aks[ad];if(!y||y===su)return;y.reset().play();if(su)y.crossFadeFrom(su,.22,false);su=y;ciz1()}
const sec=(id,L,f)=>{const e=document.getElementById(id);e.innerHTML=L.map((q,i)=>`<button data-i="${i}" ${id==='rn'?`aria-label="${q[0]}" title="${q[0]}" style="background:linear-gradient(105deg,rgb(${q[1].map(x=>x*255)}) 50%,rgb(${q[2].map(x=>x*255)}) 50.5%)"`:''} aria-pressed="${!i}">${id==='rn'?'':Array.isArray(q)?q[0]:q}</button>`).join('');e.onclick=v=>{const b=v.target.closest('button');if(!b)return;for(const q of e.children)q.setAttribute('aria-pressed',q===b);f(+b.dataset.i)}};
function ciz1(){if(az&&mix)requestAnimationFrame(()=>{mix.update(.3);g.render(s,k)})}
new GLTFLoader().load(new URL('../av/tom.glb',import.meta.url).href,G=>{
 const m=G.scene;don.add(m);const ka=kum('kafa'),go=kum('govde');
 m.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;o.frustumCulled=false;o.material=/head/.test(o.material.name)?ka:go}});
 m.updateMatrixWorld(true);const sk=[];m.traverse(o=>o.isSkinnedMesh&&sk.push(o));sk[0].skeleton.pose();m.updateMatrixWorld(true);
 const kemik=a=>{let r;m.traverse(o=>{if(o.isBone&&o.name.replace(/[_ ]/g,'')===a)r=o});return r};
 const bag=(a,y,z)=>{const q=new T.Group();q.position.set(0,y,z);s.add(q);q.updateMatrixWorld(true);kemik(a).attach(q);return q};
 kask=bag('Bip01Head',1.695,0);const j=bag('Bip01Spine2',1.27,-.17),gv=mt([.1,.11,.13],.35,.5),tr=mt([.92,.36,.04],.4),kr=mt([.6,.62,.66],.3,.7);
 for(const q of[-1,1])ekle(j,[[sl(.062,.3),[q*.085,0,0],[0,0,0],gv],[sl(.062,.07,.02),[q*.085,.185,0],[0,0,0],tr],[sl(.065,.03),[q*.085,.07,0],[0,0,0],tr],[sl(.05,.07,.035),[q*.085,-.18,0],[0,0,0],kr]]);ekle(j,[[bx(.12,.2,.06),[0,0,0],[0,0,0],kr]]);
 mix=new T.AnimationMixer(m);for(const a of G.animations)aks[a.name]=mix.clipAction(a);
 sec('rn',RENK,renk);sec('mk',MASKE,maske);sec('hk',HAR,i=>oyna(HAR[i][1]));renk(0);maske(0);oyna('bekle');kutu.querySelector('p').remove();window.oda={maske,renk,oyna};boy();don2()
},undefined,()=>{kutu.querySelector('p').textContent='Model yüklenemedi. Sayfayı yenilemeyi dene.'});
function boy(){const w=kutu.clientWidth,h=kutu.clientHeight;g.setSize(w,h,false);k.aspect=w/h;const u=Math.max(4.5,4.5*.62/k.aspect);k.position.set(0,1.25,u);k.lookAt(0,.98,0);k.updateProjectionMatrix();if(mix)g.render(s,k)}
const bo=new ResizeObserver(boy);bo.observe(kutu);const gi=new IntersectionObserver(e=>{gor=e[0].isIntersecting;if(gor&&mix)don2()});gi.observe(kutu);
let bas=null,isl=false,son=0;const e=g.domElement;e.onpointerdown=v=>{bas=v.clientX;e.setPointerCapture(v.pointerId)};e.onpointermove=v=>{if(bas===null)return;hiz=(v.clientX-bas)*.011;yon+=hiz;bas=v.clientX;if(az){don.rotation.y=yon;g.render(s,k)}};e.onpointerup=e.onpointercancel=()=>bas=null;
function don2(){if(isl)return;isl=true;son=performance.now();requestAnimationFrame(kare)}
function kare(t){const d=Math.min(.05,(t-son)/1000);son=t;if(bas===null){yon+=hiz;hiz*=.93}don.rotation.y=yon;mix.update(d);g.render(s,k);if(gor&&!az)requestAnimationFrame(kare);else isl=false}
