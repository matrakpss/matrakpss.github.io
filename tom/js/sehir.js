// Şehir maketi: oyundaki binaların gerçek yeri ve yüksekliği
import * as T from 'three';
const kutu=document.getElementById('hr'),az=matchMedia('(prefers-reduced-motion:reduce)').matches,$=i=>document.getElementById(i);
const J=await(await fetch(new URL('../sehir.json',import.meta.url))).json();
const AN=['Şehrin güney ucunda bir sokak köşesi. 4 kişi; ısınmak için iyi.','Ağaçların arasında bekliyorlar. 4 kişi, yakında bir de tank var.','Şehrin tam ortası. 5 kişi, saat kulesine tırmanabilirsin.','Maç yarıda kalmış. 5 kişi, sahanın ortasında helikopter.','Denize yakın uzak köşe. 5 kişi.','Şehrin en yüksek binaları. 6 kişi, çatıdan dalmak için birebir.','Son durak: 5 adam ve patronun kendisi.'];
const g=new T.WebGLRenderer({antialias:true});g.setPixelRatio(Math.min(devicePixelRatio,2));g.shadowMap.enabled=true;g.shadowMap.autoUpdate=false;g.shadowMap.type=T.PCFSoftShadowMap;kutu.prepend(g.domElement);
const s=new T.Scene();s.background=new T.Color(0xbfe0fb);s.fog=new T.Fog(0xbfe0fb,1100,2700);const k=new T.PerspectiveCamera(36,1,5,4000);
s.add(new T.HemisphereLight(0xdcecff,0x9a8f7c,1.7));const gn=new T.DirectionalLight(0xffeccb,3);gn.position.set(-500,620,380);gn.castShadow=true;gn.shadow.mapSize.set(2048,2048);Object.assign(gn.shadow.camera,{left:-760,right:760,top:760,bottom:-760,far:2200});gn.shadow.normalBias=2;s.add(gn);
const lm=(r,o={})=>new T.MeshLambertMaterial({color:r,...o}),kt=(w,h,d,m,x,y,z)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.receiveShadow=true;s.add(o);return o};
const dz=new T.Mesh(new T.PlaneGeometry(9000,9000),lm(0x3f97cf));dz.rotation.x=-Math.PI/2;dz.position.y=-7;s.add(dz);kt(1080,10,1080,lm(0xd9cba8),0,-5.4,0);kt(1056,1,1056,lm(0x5a606c),0,-.5,0);
const M=new T.Matrix4(),R=new T.Color(),q=new T.Quaternion(),V=(x,y,z)=>new T.Vector3(x,y,z);
{const a=new T.InstancedMesh(new T.BoxGeometry(66,1,66),lm(0xffffff),169);let n=0;for(let i=0;i<13;i++)for(let j=0;j<13;j++){const x=(i-6)*80,z=(j-6)*80,p=J.p.find(p=>p[1]===x&&p[2]===z);a.setMatrixAt(n,M.makeTranslation(x,.4,z));a.setColorAt(n++,R.set(!p?0xc3c6cc:p[0]==='park'?0x63b04a:p[0]==='saha'?0x37a657:0xd9c49a))}a.receiveShadow=true;s.add(a)}
// pencereler: kat çizgileri dokusu dünya ölçüsünde
{const cv=document.createElement('canvas');cv.width=cv.height=64;const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,64,64);c.fillStyle='#8fa6bf';for(let i=0;i<2;i++)for(let j=0;j<2;j++)c.fillRect(5+i*32,8+j*32,22,17);
const t=new T.CanvasTexture(cv);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
const n=J.b.length/5,m=lm(0xffffff);m.onBeforeCompile=q=>{q.uniforms.pn={value:t};q.vertexShader='varying vec3 dp,dn;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ndp=(instanceMatrix*vec4(position,1.)).xyz;dn=normal;');q.fragmentShader='varying vec3 dp,dn;uniform sampler2D pn;\n'+q.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nif(abs(dn.y)<.5)diffuseColor.rgb*=texture2D(pn,vec2(abs(dn.x)>.5?dp.z:dp.x,dp.y)/7.).rgb;')};
const a=new T.InstancedMesh(new T.BoxGeometry(1,1,1),m,n),A=[0xf0d9b5,0xdb9f7a,0xb9cdd6,0xe8e6dc,0xd0b99e,0xeec78c,0xb3c7ad,0xdbb3ad];
for(let i=0;i<n;i++){const[x,z,w,d,h]=J.b.slice(i*5,i*5+5);a.setMatrixAt(i,M.compose(V(x,h/2+.5,z),q,V(w,h,d)));a.setColorAt(i,R.set(h>52?[0xaecbe0,0x9dbdd2,0xc6dae6][i%3]:A[(i*7+Math.abs(x|0))%8]))}
a.castShadow=a.receiveShadow=true;s.add(a)}
kt(9,46,9,lm(0xd8c6a0),0,23,0).castShadow=true;{const o=new T.Mesh(new T.ConeGeometry(8,12,4),lm(0x3f8f86));o.rotation.y=Math.PI/4;o.position.set(0,52,0);s.add(o)}
const al=new T.InstancedMesh(new T.CylinderGeometry(6,6,2,20),lm(0xffc42e,{emissive:0x8a5a00}),J.al.length);s.add(al);
const altin=t=>{const z=new T.Quaternion().setFromEuler(new T.Euler(Math.PI/2,0,t,'YXZ'));z.premultiply(new T.Quaternion().setFromAxisAngle(V(0,1,0),t));J.al.forEach((p,i)=>al.setMatrixAt(i,M.compose(V(p[0],p[1]+9,p[2]),z,V(1,1,1))));al.instanceMatrix.needsUpdate=true};altin(.6);
const ET=[],et=(a,x,y,z,o={})=>{const e=document.createElement('span');e.className='et';e.textContent=a;kutu.append(e);ET.push({e,p:V(x,y,z),...o})};
J.bl.forEach((b,i)=>{const o=new T.Mesh(new T.CylinderGeometry(15,15,70,32,1,true),new T.MeshBasicMaterial({color:0xff6a10,transparent:true,opacity:.6,side:T.DoubleSide,depthWrite:false}));o.position.set(b[1],35,b[2]);s.add(o);et(b[0].toLocaleLowerCase('tr').replace(/(^|\s)\S/g,q=>q.toLocaleUpperCase('tr')),b[1],78,b[2],{b:i})});
const AD={tank:'Tank',heli:'Helikopter',canavar:'Canavar kamyon'},ar=new T.Group();s.add(ar);for(const a of J.ar){const o=new T.Mesh(new T.OctahedronGeometry(8),lm(0xffc42e,{emissive:0x7a4a00}));o.position.set(a[1],20,a[2]);ar.add(o);et(AD[a[0]],a[1],36,a[2],{a:1})}
// kamera: hedef etrafında döner
const h={x:0,z:0,u:1250,y:.7,e:.62},c={...h,u:1700};let gor=true,isl=false,son=0,sec=-1,bos=0,W=1,H=1;
const v=V(0,0,0);function yer(){const n=W<700?1.35:1,u=c.u*n;k.position.set(c.x+Math.sin(c.y)*Math.cos(c.e)*u,Math.sin(c.e)*u,c.z+Math.cos(c.y)*Math.cos(c.e)*u);k.lookAt(c.x,20,c.z);
 k.updateMatrixWorld();for(const t of ET){v.copy(t.p).project(k);const g=v.z<1&&Math.abs(v.x)<1.05&&Math.abs(v.y)<1&&(!t.a||(c.u<620&&$('h1').checked))&&(sec<0||t.a||t.b===sec||c.u>620);t.e.style.display=g?'':'none';if(g)t.e.style.transform=`translate(${(v.x+1)*W/2}px,${(1-v.y)*H/2}px) translate(-50%,-100%)`;t.e.classList.toggle('ak',t.b===sec&&sec>=0)}}
function boy(){W=kutu.clientWidth;H=kutu.clientHeight;g.setSize(W,H,false);k.aspect=W/H;k.updateProjectionMatrix();yer();g.render(s,k)}
function git(i){sec=i;if(i<0)Object.assign(h,{x:0,z:0,u:1250,e:.62});else Object.assign(h,{x:J.bl[i][1],z:J.bl[i][2],u:430,e:.66});$('ha').textContent=i<0?'Bir bölge seç ya da şehri parmağınla döndür.':AN[i];[...$('bl').children].forEach((b,q)=>b.setAttribute('aria-pressed',q===i+1));if(az){Object.assign(c,h);yer();g.render(s,k)}}
$('bl').innerHTML=['Bütün şehir',...J.bl.map((b,i)=>ET[i].e.textContent)].map((a,i)=>`<button data-i="${i-1}" aria-pressed="${!i}">${a}</button>`).join('');$('bl').onclick=e=>{const b=e.target.closest('button');if(b)git(+b.dataset.i)};
$('h1').onchange=e=>{ar.visible=e.target.checked;yer();g.render(s,k)};$('h2').onchange=e=>{al.visible=e.target.checked;g.render(s,k)};
let ba=null;const e=g.domElement;e.onpointerdown=a=>{ba=a.clientX;e.setPointerCapture(a.pointerId)};e.onpointermove=a=>{if(ba===null)return;h.y-=(a.clientX-ba)*.006;ba=a.clientX;bos=0;if(az){c.y=h.y;yer();g.render(s,k)}};e.onpointerup=e.onpointercancel=()=>ba=null;
function kare(t){const d=Math.min(.05,(t-son)/1000);son=t;bos+=d;if(bos>1.5&&ba===null)h.y+=d*.05;const f=1-Math.exp(-d*3.2);for(const q in h)c[q]+=(h[q]-c[q])*f;altin(t*.0015);for(const o of ar.children)o.rotation.y=t*.0012;yer();g.render(s,k);if(gor)requestAnimationFrame(kare);else isl=false}
const bas=()=>{if(!isl&&!az){isl=true;son=performance.now();requestAnimationFrame(kare)}};
g.shadowMap.needsUpdate=true;kutu.querySelector(':scope>p').remove();if(az)Object.assign(c,h);const bo=new ResizeObserver(boy);bo.observe(kutu);const gi=new IntersectionObserver(a=>{gor=a[0].isIntersecting;if(gor)bas()});gi.observe(kutu);window.sehirGit=(i)=>{git(i);Object.assign(c,h);yer();g.render(s,k)};
