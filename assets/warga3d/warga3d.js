// Warga 3D Warung Skincare: model Blender poles ter-optimasi, ditampilkan Three.js
// di atas latar ilustrasi (hakim tetap sprite di latar). Perilaku mengikuti
// state WARGA panggung: jalan satu badan, beli membelakangi, lambai, bicara
// mulut sinkron level suara, ekspresi mikir/kaget/senang, kedip natural.
import * as THREE from '../three/three.module.min.js';
import { GLTFLoader } from '../three/addons/loaders/GLTFLoader.js';

const FILE={merah:'budi-3d.glb',hijab:'sari-3d.glb',uban:'dodi-3d.glb',kuning:'rina-3d.glb'};
const KLIP={kuning:{idle:[1,24],lambai:[25,72],samping:[73,176]}};
const KLIP_UMUM={idle:[1,24],lambai:[1,60],samping:[61,132]};
const clamp01=v=>Math.max(0,Math.min(1,v));
// putar tulang mengelilingi sumbu dunia yang benar (rotateOnWorldAxis bawaan
// bundle ini hanya premultiply lokal, jadi tulang cermin L/R hasilnya asimetris:
// kaki kanan Pak Dodi hilang ke belakang kaos, lengan menyamping)
const _pq=new THREE.Quaternion(),_q=new THREE.Quaternion();
function putarDunia(bone,axis,angle){
  if(!bone||!angle)return;
  bone.parent.getWorldQuaternion(_pq);
  _q.setFromAxisAngle(axis,angle);
  bone.quaternion.premultiply(_pq.clone().invert().multiply(_q).multiply(_pq));
}
const SUMBU_X=new THREE.Vector3(1,0,0),SUMBU_Z=new THREE.Vector3(0,0,1);
// kaos/kemeja model terlalu panjang menutup pangkuan saat duduk (kaos hijau
// Pak Dodi menelan kaki, panel putih Sari seperti celemek): hem di bawah
// pinggul dikompres naik jadi kaos sebatas pinggang seperti patokan ilustrasi
const HEM={merah:{pelvis:0.90,mesh:['gabung_kaos_merah']},
  hijab:{pelvis:0.78,mesh:['gabung_kemeja_putih','gabung_tosca','gabung_tosca_gelap']},
  uban:{pelvis:0.92,mesh:['gabung_kaos']},
  kuning:{pelvis:0.74,mesh:['gabung_kaos_kuning']}};

const canvas=document.createElement('canvas');
canvas.id='gl3d';
canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:7;pointer-events:none';
document.getElementById('kamera').appendChild(canvas);

const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(1);
renderer.setClearColor(0x000000,0); // canvas dibersihkan penuh tiap frame, tanpa jejak bayangan
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.08;
const scene=new THREE.Scene();
// kamera ortho memetakan persen panggung: x 0..100 -> -4.5..4.5, bawah 0..100 -> -8..8
const camera=new THREE.OrthographicCamera(-4.5,4.5,8,-8,0.1,50);
camera.position.set(0,0,20);camera.lookAt(0,0,0);
scene.add(new THREE.HemisphereLight(0xfff2dd,0x5a4a6b,1.05));
const sun=new THREE.DirectionalLight(0xffe9c4,1.9);sun.position.set(3,6,8);scene.add(sun);
const fill=new THREE.DirectionalLight(0xd6e6ff,0.55);fill.position.set(-4,2,7);scene.add(fill);

function ukuran(){
  const r=canvas.parentElement.getBoundingClientRect();
  const w=Math.max(2,Math.round(r.width*0.85)),h=Math.max(2,Math.round(r.height*0.85)); // 0,85x + antialias: tetap tajam, render ringan anti-jitter/bayangan di encoder
  if(canvas.width!==w||canvas.height!==h)renderer.setSize(w,h,false);
}
ukuran();addEventListener('resize',ukuran);
if(window.ResizeObserver)new ResizeObserver(ukuran).observe(canvas.parentElement);

// ---- level suara asli lewat analyser (cadangan sintetis kalau senyap) ----
let actx=null,analyser=null,audioTerhubung=null,levelHalus=0;
function levelSuara(talking,t){
  let level=0;
  const audio=window.__audioSuara?window.__audioSuara():null;
  if(audio&&audio!==audioTerhubung&&!audio.paused){
    try{
      actx=actx||new (window.AudioContext||window.webkitAudioContext)();
      analyser=analyser||actx.createAnalyser();analyser.fftSize=512;
      const src=actx.createMediaElementSource(audio);
      src.connect(analyser);analyser.connect(actx.destination);
      audioTerhubung=audio;
    }catch(e){audioTerhubung=audio;}
  }
  if(actx&&actx.state==='suspended')actx.resume().catch(()=>{});
  if(analyser&&audio&&!audio.paused){
    const data=new Uint8Array(analyser.fftSize);
    analyser.getByteTimeDomainData(data);
    let s=0;for(const v of data){const d=(v-128)/128;s+=d*d;}
    level=clamp01(Math.sqrt(s/data.length)*4.2);
  }
  if(talking&&level<0.04) // cadangan: ayunan suku kata, tidak mangap permanen
    level=clamp01(0.35+0.4*Math.sin(t*11)+0.25*Math.sin(t*23+1.7))*0.75;
  levelHalus+=(level-levelHalus)*0.45;
  return talking?levelHalus:levelHalus*0.6;
}

// ---- bagian wajah untuk ekspresi ----
function siapkanWajah(model){
  const bagian={};
  const nama=['alis.L','alis.R','garis_kelopak.L','garis_kelopak.R','mata_putih.L','mata_putih.R',
    'iris.L','iris.R','pupil.L','pupil.R','kilau.L','kilau.R','kilau2.L','kilau2.R',
    'bibir_keliling','mulut_rongga','gigi','lidah','mulut_tutup','mulut_gigi_rongga','gigi_sedikit',
    'bibir_gigi','mulut_o_rongga','lidah_o','bibir_o','blush.L','blush.R'];
  for(const n of nama){
    const o=model.getObjectByName(n)||model.getObjectByName(n.replace('.',''));
    if(!o||!o.geometry)continue;
    const pos=o.geometry.attributes.position,orig=Float32Array.from(pos.array);
    let minx=1e9,maxx=-1e9,miny=1e9,maxy=-1e9;
    for(let i=0;i<pos.count;i++){
      minx=Math.min(minx,orig[i*3]);maxx=Math.max(maxx,orig[i*3]);
      miny=Math.min(miny,orig[i*3+1]);maxy=Math.max(maxy,orig[i*3+1]);
    }
    bagian[n]={o,orig,cx:(minx+maxx)/2,cy:(miny+maxy)/2};
  }
  return bagian;
}
function ubah(bagian,n,sx,sy,dx,dy){
  const b=bagian[n];if(!b)return;
  const pos=b.o.geometry.attributes.position,a=pos.array,o=b.orig;
  for(let i=0;i<pos.count;i++){
    a[i*3]=b.cx+(o[i*3]-b.cx)*sx+dx;
    a[i*3+1]=b.cy+(o[i*3+1]-b.cy)*sy+dy;
  }
  pos.needsUpdate=true;
}
const MULUT_RINA={tutup:['mulut_tutup'],gigi:['mulut_gigi_rongga','gigi_sedikit','bibir_gigi'],
  o:['mulut_o_rongga','lidah_o','bibir_o'],buka:['mulut_rongga','gigi','lidah','bibir_keliling']};

function wajah(k,w,t,level){
  const eks=w.ekspresi||'netral';
  const siklusCek=3.1+w.sprite*0.7,fuCek=((t+w.sprite*1.37)%siklusCek)/0.24;
  const tenang=!w.talking&&eks==='netral'&&t>=w.lambaiSampai&&fuCek>=1;
  if(tenang&&k.wajahTenang)return 0; // wajah diam: geometri tidak ditulis ulang tiap frame
  k.wajahTenang=tenang;
  const kaget=eks==='kaget'?1:0,mikir=eks==='mikir'?1:0,senang=eks==='senang'?1:0;
  const lambai=t<w.lambaiSampai?1:0;
  // kedip natural tiap karakter beda irama
  const siklus=3.1+w.sprite*0.7,fu=((t+w.sprite*1.37)%siklus)/0.24;
  const kedipAlami=fu<1?Math.sin(fu*Math.PI):0;
  const kedip=Math.max(kedipAlami,0.9*lambai,0.85*senang);
  const buka=clamp01(Math.max(level*(w.talking?1:0),0.8*kaget));
  const bagian=k.bagian;
  const syMata=Math.max(0.02,(1+0.25*kaget-0.1*mikir)*(1-0.96*kedip));
  for(const s of ['L','R']){
    ubah(bagian,'mata_putih.'+s,1,syMata,0,0);
    ubah(bagian,'iris.'+s,1,syMata,0.004*mikir,0.004*kaget);
    ubah(bagian,'pupil.'+s,1,syMata,0.004*mikir,0.004*kaget);
    ubah(bagian,'kilau.'+s,1,syMata,0.004*mikir,0.004*kaget);
    ubah(bagian,'kilau2.'+s,1,syMata,0.004*mikir,0.004*kaget);
    ubah(bagian,'garis_kelopak.'+s,1,1.5,0,-0.03*kedip+0.008*kaget);
    const angkat=0.4*buka+1.1*kaget+0.3*lambai-0.9*mikir+0.3*senang;
    ubah(bagian,'alis.'+s,1,1,(s==='L'?1:-1)*0.005*mikir,0.0075*angkat);
    ubah(bagian,'blush.'+s,1+0.08*Math.max(senang,lambai),1+0.12*Math.max(senang,lambai),0,0.006*Math.max(senang,lambai));
  }
  // mulut: tiga keluarga model
  if(k.mulutMorph.length){ // Budi & Sari: morph bicara/senyum_gigi/kaget_O/tertawa
    let wB=buka*(1-kaget),wS=clamp01(0.7*lambai+0.5*senang+0.3*(w.talking?1-buka:0))*(1-kaget),
        wK=0.92*kaget,wT=0;
    const j=wB+wS+wK;if(j>1){wB/=j;wS/=j;wK/=j;}
    for(const mm of k.mulutMorph){
      const d=mm.morphTargetDictionary,inf=mm.morphTargetInfluences;
      for(const key in d)inf[d[key]]=0;
      if('bicara'in d)inf[d.bicara]=wB;
      if('senyum_gigi'in d)inf[d.senyum_gigi]=wS;
      if('kaget_O'in d)inf[d.kaget_O]=wK;
    }
  }else if(w.id==='kuning'){ // Rina: varian sembunyi
    let wB=buka*(1-kaget),wO=kaget,wG=Math.max(lambai,senang)*0.9*(1-buka)*(1-kaget);
    let wT=Math.max(0,1-wB-wO-wG);const tot=wB+wO+wG+wT||1;
    const bobot={tutup:wT/tot,gigi:wG/tot,o:wO/tot,buka:wB/tot};
    for(const [varian,objs] of Object.entries(MULUT_RINA))
      for(const n of objs){const b=bagian[n];
        if(b&&b.o.morphTargetInfluences&&b.o.morphTargetInfluences.length)
          b.o.morphTargetInfluences[0]=1-bobot[varian];}
    const lebar=0.9+0.18*buka,tinggi=0.55+0.55*buka;
    ubah(bagian,'mulut_rongga',lebar,tinggi,0,-0.004*buka);
    ubah(bagian,'bibir_keliling',lebar,tinggi,0,-0.004*buka);
    ubah(bagian,'mulut_tutup',1.15+0.1*Math.max(lambai,senang)-0.18*mikir,1.35,0,0.003*Math.max(lambai,senang));
  }else{ // Pak Dodi: geometri bibir/rongga/gigi/lidah
    const lebar=1+0.12*lambai+0.1*senang-0.55*kaget-0.08*mikir-0.05*buka;
    const tinggi=0.58+1.8*buka+0.5*kaget;
    ubah(bagian,'bibir_keliling',lebar,tinggi,0,-0.006*buka);
    ubah(bagian,'mulut_rongga',lebar*(1-0.06*buka),tinggi,0,-0.006*buka);
    const gigiT=clamp01(Math.max(buka*1.15,0.2*Math.max(lambai,senang))-0.85*kaget);
    ubah(bagian,'gigi',0.25+0.75*gigiT,0.1+2.3*gigiT,0,0.012*buka);
    const lidahT=clamp01((buka-0.35)*1.8)*(1-kaget);
    ubah(bagian,'lidah',0.15+0.85*lidahT,0.05+2.6*lidahT,0,-0.013*buka);
  }
  return buka;
}

const karakter={};
window.__warga3dSiap=[];
const loader=new GLTFLoader();
for(const w of window.__stage.WARGA){
  loader.load('assets/warga3d/'+FILE[w.id],gltf=>{
    const model=gltf.scene;
    model.traverse(o=>{if(o.isMesh){o.frustumCulled=false;
      const keLambert=m=>new THREE.MeshLambertMaterial({color:m.color,map:m.map||null,vertexColors:!!m.vertexColors,transparent:m.opacity<0.99?m.transparent:false,opacity:m.opacity,side:m.side,alphaTest:m.alphaTest||0});
      o.material=Array.isArray(o.material)?o.material.map(keLambert):keLambert(o.material);}});
    const hem=HEM[w.id];
    if(hem)for(const nama of hem.mesh){
      const o=model.getObjectByName(nama);if(!o||!o.geometry)continue;
      const pos=o.geometry.attributes.position,garis=hem.pelvis-0.03;
      for(let j=0;j<pos.count;j++){const y=pos.getY(j);if(y<garis)pos.setY(j,garis+(y-garis)*0.22);}
      pos.needsUpdate=true;o.geometry.computeVertexNormals();
    }
    // panel kemeja putih Sari jadi tosca menyatu gaun/hijab seperti patokan,
    // bukan bidang putih besar di perut/pangkuan
    const kemeja=model.getObjectByName('gabung_kemeja_putih');
    if(kemeja)for(const m of (Array.isArray(kemeja.material)?kemeja.material:[kemeja.material]))
      m.color.setRGB(0.008,0.30,0.255,THREE.LinearSRGBColorSpace);
    // lengan model kurus seperti tongkat: tulang lengan diskala radial
    // (x/z, sumbu Y sepanjang tulang tetap) jadi proporsional
    for(const sisi of ['L','R']){
      const ua=model.getObjectByName('upperarm'+sisi),fa=model.getObjectByName('forearm'+sisi),ha=model.getObjectByName('hand'+sisi);
      if(ua)ua.scale.set(1.22,1,1.22);
      if(fa)fa.scale.set(1.22,1,1.22);
      if(ha)ha.scale.set(1.15,1.15,1.15);
    }
    const grup=new THREE.Group();grup.add(model);scene.add(grup);
    const kotak=new THREE.Box3().setFromObject(model);
    const tinggiModel=kotak.max.y-kotak.min.y;
    model.position.y=-kotak.min.y;
    const mixer=new THREE.AnimationMixer(model);
    const rentang=KLIP[w.id]||KLIP_UMUM,actions={};
    for(const clip of gltf.animations){
      for(const [nama,[a,b]] of Object.entries(rentang)){
        const sub=THREE.AnimationUtils.subclip(clip,nama+'_'+clip.name,a,b,24);
        const act=mixer.clipAction(sub);act.setLoop(THREE.LoopRepeat,Infinity);act.play();
        (actions[nama]=actions[nama]||[]).push(act);
      }
    }
    const mulutMorph=[];
    model.traverse(o=>{if(o.isMesh&&o.morphTargetDictionary&&'bicara'in o.morphTargetDictionary)mulutMorph.push(o);});
    for(const mm of mulutMorph)
      for(const m of (Array.isArray(mm.material)?mm.material:[mm.material])){
        m.side=THREE.DoubleSide;m.polygonOffset=true;m.polygonOffsetFactor=-2;m.polygonOffsetUnits=-2;
      }
    karakter[w.id]={w,model,grup,mixer,actions,tinggiModel,bagian:siapkanWajah(model),mulutMorph,tulang:Object.fromEntries(['pelvis','spine','thigh.L','thigh.R','shin.L','shin.R','foot.L','foot.R','upperarm.L','upperarm.R','forearm.L','forearm.R'].map(n=>[n,model.getObjectByName(n)||model.getObjectByName(n.replace('.',''))])),
      kepala:model.getObjectByName('head'),posKepala:new THREE.Vector3(),
      bobot:{idle:1,lambai:0,samping:0},putarY:0,faseJalan:Math.random()*3};
    // sprite/rig lama disembunyikan, label+bayangan+tas DOM tetap
    w.img.style.display='none';w.canvasRig.style.display='none'; // sprite lama dihapus total, bukan ditumpuk di bawah 3D
    window.__warga3dSiap.push(w.id);
  },undefined,e=>{console.error('warga3d gagal',w.id,e);window.__warga3dSiap.push(w.id+':gagal');});
}

let terakhir=performance.now(),frame=0,fpsAwal=performance.now();
window.__fps3d=0;window.__draw3d=0;window.__tri3d=0;
function loop(now){
  requestAnimationFrame(loop);
  const dt=Math.min(0.05,(now-terakhir)/1000);terakhir=now;
  const t=now/1000;
  const adaBicara=window.__stage.WARGA.some(w=>w.talking);
  const level=levelSuara(adaBicara,t);
  for(const k of Object.values(karakter)){
    const w=k.w;
    const mode=w.walking?'samping':now<w.lambaiSampai?'lambai':'idle';
    for(const nama of ['idle','lambai','samping']){
      const target=nama===mode?1:0;
      k.bobot[nama]+=(target-k.bobot[nama])*Math.min(1,dt*7);
      for(const act of k.actions[nama]||[]){
        act.enabled=k.bobot[nama]>0.01;
        act.setEffectiveWeight(Math.max(0.001,k.bobot[nama]));
        act.setEffectiveTimeScale(nama==='samping'?Math.max(0.55,Math.min(1.5,w.kecepatan/8)):1);
      }
    }
    k.mixer.update(dt);
    // pose duduk di kursi (gaya Pos Ronda): paha maju, betis turun, badan turun ke dudukan;
    // dudukFaktor 0..1 dari panggung, transisi berdiri<->duduk halus
    const duduk=w.dudukFaktor||0;
    if(duduk>0.001){
      const T=k.tulang;
      // sumbu fleksi mengikuti arah hadap grup (transisi jalan->duduk)
      const sumbuX=new THREE.Vector3(Math.cos(k.putarY),0,-Math.sin(k.putarY));
      const sumbuZ=new THREE.Vector3(Math.sin(k.putarY),0,Math.cos(k.putarY));
      for(const sisi of ['L','R']){
        const arah=sisi==='L'?1:-1;
        // manusia asli duduk menghadap kamera: paha horizontal rapat ke depan,
        // lutut ~90 derajat, betis vertikal, telapak rata menapak tanah
        putarDunia(T['thigh.'+sisi],sumbuX,-1.50*duduk);
        putarDunia(T['shin.'+sisi],sumbuX,1.45*duduk);
        // lengan rileks di sisi badan, siku menekuk, tangan bertumpu di paha
        putarDunia(T['upperarm.'+sisi],sumbuZ,-0.32*arah*duduk);
        putarDunia(T["upperarm."+sisi],sumbuX,-0.48*duduk);
        putarDunia(T["forearm."+sisi],sumbuX,-1.12*duduk);
      }
      putarDunia(T.spine,sumbuX,0.04*duduk); // punggung tegak bersandar wajar
    }
    // posisi persen panggung -> dunia ortho, skala perspektif lane sama seperti rig lama
    const skalaLane=Math.max(0.70,Math.min(1.02,1.05-w.bawahAktual*0.012));
    const tinggiDunia=w.tinggi/100*16*skalaLane;
    const s=tinggiDunia/k.tinggiModel;
    k.grup.scale.set(s*(1-0.13*duduk),s,s); // badan sedikit ramping saat duduk: lutut+kaki rapat ke tengah
    k.grup.position.set(((w.left+w.lebar/2)/100-0.5)*9,(w.bawahAktual/100)*16-8,0);
    // hadap: jalan samping searah arah, beli membelakangi, selain itu hadap kamera
    let targetY=0;
    if(w.walking)targetY=w.arah>0?0:Math.PI; // klip jalan-samping sudah profil kanan
    else if(w.peran==='beli')targetY=Math.PI;
    let d=((targetY-k.putarY+Math.PI*3)%(Math.PI*2))-Math.PI;
    k.putarY+=d*Math.min(1,dt*(duduk>0.5?10:6));
    k.grup.rotation.y=k.putarY;
    // napas + angguk bicara lembut di grup (bukan tempelan wajah)
    k.grup.rotation.z=((w.talking?Math.sin(t*2.6+w.sprite)*0.012:0)+Math.sin(t*1.9+w.sprite)*0.004)*(1-0.85*duduk); // duduk tegak lurus menghadap kamera, tidak miring
    k.grup.position.y+=Math.sin(t*1.9+w.sprite)*0.008*(1-0.85*duduk)-duduk*tinggiDunia*0.345; // pinggul turun ke dudukan kursi
    wajah(k,w,t,level);
    // label nama menempel di atas kepala model 3D asli (tulang head diproyeksikan
    // ke persen panggung), bukan kotak sprite lama yang melayang jauh dari badan
    if(k.kepala&&w.label){
      k.kepala.updateWorldMatrix(true,false);
      k.kepala.getWorldPosition(k.posKepala);
      const persenX=(k.posKepala.x/9+0.5)*100;
      const kiriT=Math.max(10,Math.min(90,persenX));
      const bawahT=Math.min(93,((k.posKepala.y+8)/16)*100+w.tinggi*skalaLane*0.10+0.7);
      // label dihaluskan + dibulatkan: mengikuti kepala tanpa jitter subpiksel
      if(k.labelX===undefined){k.labelX=kiriT;k.labelY=bawahT;}
      k.labelX+=(kiriT-k.labelX)*Math.min(1,dt*10);
      k.labelY+=(bawahT-k.labelY)*Math.min(1,dt*10);
      const kiri=Math.round(k.labelX*20)/20,bawah=Math.round(k.labelY*20)/20;
      if(k.labelTulisX!==kiri){k.labelTulisX=kiri;w.label.style.left=kiri+'%';}
      if(k.labelTulisY!==bawah){k.labelTulisY=bawah;w.label.style.bottom=bawah+'%';}
      const op=(persenX<3.5||persenX>96.5)?'0':'1';
      if(k.labelOp!==op){k.labelOp=op;w.label.style.opacity=op;}
    }
  }
  renderer.render(scene,camera);
  window.__draw3d=renderer.info.render.calls;
  window.__tri3d=renderer.info.render.triangles;
  frame++;
  if(now-fpsAwal>=2000){window.__fps3d=Math.round(frame*1000/(now-fpsAwal));frame=0;fpsAwal=now;}
}
requestAnimationFrame(loop);
