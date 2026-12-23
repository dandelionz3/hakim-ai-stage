// Rig warga warung: resep Budi v3 (T-pose) untuk Budi/Sari/Pak Dodi/Rina.
// Mesin: canvas-sprite-skeletal-animation-js (MIT, blackmoon87) + patch lokal per warga.
// Konstanta tiap warga terukur dari gambarnya sendiri (tes lokal 23 Des 2026), jangan ditukar.
import { GameCharacter } from './pixel_knight.js';
import { normalizeProfile } from './skeletal_rig.js';
import { loadImageFrames, prepareFrames } from './sprite_tools.js';

const J = (pelvis, spine, neck, sh, el, wr, tab, cape, hip, knee, ankle) => ({
  pelvis:[0,pelvis,0], spine:[0,spine,0], neck:[0,neck,0], headTop:[0,0,0],
  shoulderL:[-sh[0],sh[1],sh[2]??-0.01], elbowL:[-el[0],el[1],el[2]??-0.01], wristL:[-wr[0],wr[1],wr[2]??0],
  shoulderR:[sh[0],sh[1],sh[2]??-0.01], elbowR:[el[0],el[1],el[2]??-0.01], wristR:[wr[0],wr[1],wr[2]??0],
  tabardRoot:[0,tab,0.04], tabardTip:[0,0.72,0.05], capeRoot:[0,cape,-0.05], capeTip:[0,0.72,-0.06],
  hipL:[-hip[0],hip[1],hip[2]??0], kneeL:[-knee[0],knee[1],knee[2]??0.01], ankleL:[-ankle[0],ankle[1],ankle[2]??-0.005],
  toeL:[-ankle[0],0.995,0.08], heelL:[-ankle[0],1,-0.03],
  hipR:[hip[0],hip[1],hip[2]??0], kneeR:[knee[0],knee[1],knee[2]??0.01], ankleR:[ankle[0],ankle[1],ankle[2]??-0.005],
  toeR:[ankle[0],0.995,0.08], heelR:[ankle[0],1,-0.03],
});

export const KONFIG_RIG = {
  merah: { nama:'Budi',
    human:{ joints:J(0.53,0.41,0.15,[0.34,0.19],[0.4,0.36],[0.43,0.51],0.5,0.2,[0.15,0.54],[0.16,0.74],[0.17,0.955]),
      segmentation:{upperArmRadius:0.045,forearmRadius:0.04,handRadius:0.05,handLength:0.05,legRadius:0.075,legTopSide:0.01,legTopFront:0.01},
      gait:{hipAmplitude:0.36,kneeFlex:1.08,armSwing:0.58,lean:0.100,elbowFlex:0.42,pelvisYaw:0.14,bob:0.034,sway:0.060,pelvisRoll:0.060} },
    arm:[[0.085,0.275],[0.121,0.376],[0.153,0.465]],
    label:{band:[0.245,0.355],halfBand:0.080,halfMid:0.098,halfLow:0.090,midUntil:0.40},
    cleanup:{frontJeans:[0.54,0.86],sideWhite:1,sideJeans:[0.82,[52,78,108]]},
    rest:[[[ -0.085,0.275],[-0.190,0.295],[-0.285,0.300]],[[0.085,0.275],[0.190,0.295],[0.285,0.300]]],
    restSide:[[-0.048,0.30],[-0.075,0.42],[-0.105,0.53]], frameDX:[0,28,24],
    restBack:[[[-0.069,0.29],[-0.159,0.42],[-0.234,0.55]],[[0.069,0.29],[0.159,0.42],[0.234,0.55]]],
    split:0.36, flags:{fillHalf:0.105,fillSatuSisi:true,farLegShade:0.82,fillShade:0.94,fillMaxYFrac:0.46} },
  hijab: { nama:'Sari',
    human:{ joints:J(0.53,0.42,0.22,[0.34,0.275],[0.4,0.38],[0.43,0.485],0.5,0.2,[0.15,0.545],[0.16,0.73],[0.17,0.93]),
      segmentation:{upperArmRadius:0.043,forearmRadius:0.04,handRadius:0.05,handLength:0.05,legRadius:0.06,legTopSide:0.01,legTopFront:0.01},
      gait:{hipAmplitude:0.34,kneeFlex:1.04,armSwing:0.52,lean:0.090,elbowFlex:0.40,pelvisYaw:0.13,bob:0.030,sway:0.065,pelvisRoll:0.065} },
    torsoEdge:[-0.108,0.112],
    arm:[[0.100,0.275],[0.128,0.380],[0.150,0.485]],
    label:{band:[0.230,0.325],halfBand:0.095,halfMid:0.095,halfLow:0.095,midUntil:0.40,torsoFull:true},
    sideLabel:'sari',
    rest:[[[-0.100,0.269],[-0.210,0.277],[-0.318,0.280]],[[0.100,0.269],[0.210,0.277],[0.318,0.280]]],
    restSide:[[-0.030,0.265],[-0.026,0.376],[-0.022,0.517]],
    restBack:[[[-0.105,0.256],[-0.165,0.382],[-0.215,0.501]],[[0.105,0.256],[0.165,0.382],[0.215,0.501]]],
    split:0.36, flags:{fillKolom:true,fillHalf:0.103} },
  uban: { nama:'Pak Dodi',
    human:{ joints:J(0.55,0.43,0.23,[0.34,0.285],[0.4,0.384],[0.43,0.468],0.53,0.25,[0.20,0.535],[0.24,0.74],[0.26,0.94]),
      segmentation:{upperArmRadius:0.045,forearmRadius:0.04,handRadius:0.05,handLength:0.05,legRadius:0.082,legTopSide:0.01,legTopFront:0.01},
      gait:{hipAmplitude:0.33,kneeFlex:1.08,armSwing:0.60,lean:0.110,elbowFlex:0.40,pelvisYaw:0.10,bob:0.026,sway:0.050,pelvisRoll:0.045} },
    restoreHoles:true,
    arm:[[0.105,0.285],[0.141,0.384],[0.172,0.468]],
    label:{band:[0.245,0.355],halfBand:0.095,halfMid:0.110,halfLow:0.108,midUntil:0.40},
    cleanup:{sideWhiteBelow:0.4},
    sideLabel:'dodi',
    rest:[[[-0.105,0.285],[-0.210,0.295],[-0.300,0.300]],[[0.105,0.285],[0.210,0.295],[0.300,0.300]]],
    restSide:[[-0.060,0.29],[-0.095,0.42],[-0.115,0.535]], frameDX:[0,31,24],
    restBack:[[[-0.065,0.29],[-0.152,0.42],[-0.222,0.55]],[[0.065,0.29],[0.152,0.42],[0.222,0.55]]],
    split:0.36, flags:{fillDodi:true,alphaPaint:220,fillHalf:0.125,fillSatuSisi:true,farLegShade:0.78,fillShade:0.94,fillMaxYFrac:0.46} },
  kuning: { nama:'Rina',
    human:{ joints:J(0.545,0.42,0.255,[0.39,0.295],[0.55,0.425],[0.65,0.542],0.53,0.28,[0.24,0.555],[0.26,0.735],[0.30,0.915]),
      segmentation:{upperArmRadius:0.036,forearmRadius:0.031,handRadius:0.036,handLength:0.045,legRadius:0.062,legTopSide:0.01,legTopFront:0.01},
      gait:{hipAmplitude:0.38,kneeFlex:1.10,armSwing:0.54,lean:0.095,elbowFlex:0.45,pelvisYaw:0.14,bob:0.036,sway:0.060,pelvisRoll:0.060} },
    arm:[[0.090,0.295],[0.125,0.425],[0.150,0.542]],
    label:{band:[0.278,0.348],halfBand:0.082,halfMid:0.095,halfLow:0.092,midUntil:0.40,ponytail:true},
    cleanup:{frontJeans:[0.50,0.66],sideWhite:0.68,sideJeans:[0.64,[70,105,145]]},
    rest:[[[-0.090,0.295],[-0.225,0.305],[-0.345,0.310]],[[0.090,0.295],[0.225,0.305],[0.345,0.310]]],
    restSide:[[-0.032,0.305],[-0.034,0.44],[-0.031,0.555]],
    restBack:[[[-0.090,0.31],[-0.155,0.45],[-0.205,0.565]],[[0.090,0.31],[0.155,0.45],[0.205,0.565]]],
    split:0.45, flags:{ponytailFill:true,fillHalf:0.090} },
};

const alphaBox=(frame)=>{const{width:w,height:h}=frame,d=frame.imageData.data;let x0=w,y0=h,x1=-1,y1=-1;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>40){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}
  return{x0,y0,x1,y1};};
const opaque=(f,x,y)=>f.imageData.data[(y*f.width+x)*4+3]>40;
const distSeg=(x,y,a,b)=>{const ex=b.x-a.x,ey=b.y-a.y;let t=((x-a.x)*ex+(y-a.y)*ey)/((ex*ex+ey*ey)||1);t=Math.max(0,Math.min(1,t));return Math.hypot(x-(a.x+ex*t),y-(a.y+ey*t));};

function autoRig(cfg,frames){
  const HUMAN=cfg.human, front=frames[0], side=frames[1];
  const box=alphaBox(front), H=box.y1-box.y0, W=box.x1-box.x0, cx=(box.x0+box.x1)/2;
  const joints={};
  for(const[n,[nx,ny,nz]]of Object.entries(HUMAN.joints)) joints[n]={x:cx+nx*W,y:box.y0+ny*H,z:nz*H};
  const yA=Math.round(joints.elbowL.y), yB=Math.min(box.y1,Math.round(joints.hipL.y+0.15*H));
  let bestL=null,bestR=null;
  for(let y=yA;y<=yB;y++){let l=-1,r=-1;
    for(let x=box.x0;x<=box.x1;x++)if(opaque(front,x,y)){l=x;break;}
    for(let x=box.x1;x>=box.x0;x--)if(opaque(front,x,y)){r=x;break;}
    if(l>=0&&(!bestL||l<bestL.x))bestL={x:l,y};
    if(r>=0&&(!bestR||r>bestR.x))bestR={x:r,y};}
  const inset=0.07*W;
  if(bestL)joints.wristL={...joints.wristL,x:bestL.x+inset,y:bestL.y};
  if(bestR)joints.wristR={...joints.wristR,x:bestR.x-inset,y:bestR.y};
  for(const s of['L','R']){const sh=joints['shoulder'+s],wr=joints['wrist'+s];
    joints['elbow'+s]={...joints['elbow'+s],x:(sh.x+wr.x)/2,y:(sh.y+wr.y)/2};}
  const band=Math.max(2,Math.round(0.05*H)), sums={L:[0,0],R:[0,0]};
  for(let y=box.y1-band;y<=box.y1;y++)for(let x=box.x0;x<=box.x1;x++){
    if(!opaque(front,x,y))continue; const s=x<cx?'L':'R'; sums[s][0]+=x; sums[s][1]++;}
  const ankleDrop=(HUMAN.joints.heelL[1]-HUMAN.joints.ankleL[1])*H;
  for(const s of['L','R']){if(!sums[s][1])continue;const fx=sums[s][0]/sums[s][1],hip=joints['hip'+s];
    joints['ankle'+s]={...joints['ankle'+s],x:fx,y:box.y1-ankleDrop};
    joints['knee'+s]={...joints['knee'+s],x:hip.x+(fx-hip.x)*0.75};
    joints['heel'+s]={...joints['heel'+s],x:fx,y:box.y1};
    joints['toe'+s]={...joints['toe'+s],x:fx,y:box.y1-0.003*H};}
  const sbox=alphaBox(side), sband=Math.max(2,Math.round(0.03*H));
  let minX=Infinity,maxX=-Infinity;
  for(let y=sbox.y1-sband;y<=sbox.y1;y++)for(let x=sbox.x0;x<=sbox.x1;x++)
    if(opaque(side,x,y)){minX=Math.min(minX,x);maxX=Math.max(maxX,x);}
  const toeZ=maxX-joints.pelvis.x-0.02*H, heelZ=minX-joints.pelvis.x+0.02*H;
  if(toeZ>0&&heelZ<0)for(const s of['L','R']){joints['toe'+s].z=toeZ;joints['heel'+s].z=heelZ;}
  const profile={version:1,name:cfg.nama,frameWidth:front.width,frameHeight:front.height,joints,
    yawTable:null,armTable:null,cloth:{mode:'none',colors:[],tolerance:40},gait:{...HUMAN.gait},segmentation:{},...cfg.flags};
  for(const[k,v]of Object.entries(HUMAN.segmentation))profile.segmentation[k]=v*H;
  profile.segmentation.armEdges=45; profile.joints.tabardTip={...profile.joints.tabardRoot}; profile.joints.capeTip={...profile.joints.capeRoot};
  return profile;
}

export async function buatRigWarga(id){
  const cfg=KONFIG_RIG[id];
  const raws=await loadImageFrames([`assets/rig/${id}-depan.webp`,`assets/rig/${id}-samping.webp`,`assets/rig/${id}-belakang.webp`]);
  raws[0].angleDeg=0; raws[1].angleDeg=90; raws[2].angleDeg=180;
  const frames=prepareFrames(raws,{targetHeight:448});
  if(cfg.frameDX){ // pusat badan frame samping/belakang Budi+Dodi geser 24-31px dari cx depan
    // (crop bersama prepareFrames + ukuran gambar beda): pivot rig meleset dari piksel,
    // torso gepeng, lengan hilang, streak belakang. Geser piksel frame ke tengah.
    frames.forEach((f,fi)=>{const dx=cfg.frameDX[fi]||0; if(!dx)return;
      for(const key of ['imageData','raw']){const src=key==='raw'?f.raw:f.imageData.data;
        const dst=new Uint8ClampedArray(src.length);
        for(let y=0;y<f.height;y++){const row=y*f.width*4;
          dst.set(src.subarray(row,row+(f.width-dx)*4),row+dx*4);}
        if(key==='raw')f.raw=dst; else f.imageData.data.set(dst);}
      f.canvas.getContext('2d').putImageData(f.imageData,0,0);});
  }
  if(cfg.restoreHoles){ // Dodi: keying putih melubangi highlight di dalam siluet, pulihkan dari raw
    for(const f of frames){const d=f.imageData.data;let bx0=f.width,by0=f.height,bx1=-1,by1=-1;
      for(let y=0;y<f.height;y++)for(let x=0;x<f.width;x++)if(d[(y*f.width+x)*4+3]>40){bx0=Math.min(bx0,x);bx1=Math.max(bx1,x);by0=Math.min(by0,y);by1=Math.max(by1,y);}
      for(let y=by0;y<=by1;y++)for(let x=bx0;x<=bx1;x++){const p=(y*f.width+x)*4,sum=f.raw[p]+f.raw[p+1]+f.raw[p+2];
        if(d[p+3]<40&&sum>60&&sum<620){d[p]=f.raw[p];d[p+1]=f.raw[p+1];d[p+2]=f.raw[p+2];d[p+3]=255;}}
      f.canvas.getContext('2d').putImageData(f.imageData,0,0);}
  }
  const profile=normalizeProfile(autoRig(cfg,frames));
  const front=frames[0], box=alphaBox(front), H=box.y1-box.y0, cx=(box.x0+box.x1)/2, y0=box.y0;
  { // sendi bahu tepi torso + label lengan manual depan
    let cl,cr;
    if(cfg.torsoEdge){cl=cx+cfg.torsoEdge[0]*H;cr=cx+cfg.torsoEdge[1]*H;}
    else{const torsoEdge=(fy)=>{const y=Math.round(y0+fy*H);let l=Math.round(cx),r=Math.round(cx);
      while(l>box.x0&&opaque(front,l-1,y))l--; while(r<box.x1&&opaque(front,r+1,y))r++; return[l,r];};
      [cl,cr]=torsoEdge(0.40);}
    const Weff=(cr-cl)/0.68, tcx=(cl+cr)/2;
    for(const[n,[nx]]of Object.entries(cfg.human.joints)) profile.joints[n].x=tcx+nx*Weff;
    for(const[side,s]of[[-1,'L'],[1,'R']]){
      profile.joints['shoulder'+s].x=cx+side*cfg.arm[0][0]*H; profile.joints['shoulder'+s].y=y0+cfg.arm[0][1]*H;
      profile.joints['elbow'+s].x=cx+side*cfg.arm[1][0]*H;    profile.joints['elbow'+s].y=y0+cfg.arm[1][1]*H;
      profile.joints['wrist'+s].x=cx+side*cfg.arm[2][0]*H;    profile.joints['wrist'+s].y=y0+cfg.arm[2][1]*H;
    }
    const L=cfg.label, ov=new Uint8Array(front.width*front.height);
    for(let y=0;y<front.height;y++)for(let x=0;x<front.width;x++){
      if(!opaque(front,x,y))continue; const i=y*front.width+x, fy=(y-y0)/H;
      const torsoHalf=(fy>L.band[0]&&fy<L.band[1]?L.halfBand:fy<L.midUntil?L.halfMid:L.halfLow)*H;
      const outside=Math.abs(x-cx)>torsoHalf, armBand=fy>L.band[0]&&fy<L.band[1];
      if(L.ponytail&&outside&&armBand&&x>cx){const d=front.imageData.data,p=i*4;
        if(d[p]<145&&d[p+1]<110&&d[p+2]<95&&d[p]>=d[p+1]-15){ov[i]=1;continue;}} // ponytail = TORSO
      if(outside&&armBand)ov[i]=x<cx?4:5;
      else if((L.torsoFull||!outside)&&y>profile.joints.neck.y&&y<profile.joints.hipL.y+0.02*H)ov[i]=1;
    }
    front.labelOverride=ov;
    const cu=cfg.cleanup||{};
    if(cu.frontJeans){const d=front.imageData.data;
      for(let i=0;i<front.width*front.height;i++){const p=i*4,yy=(i/front.width)|0,fy=(yy-y0)/H;
        if(d[p+3]>40&&fy>cu.frontJeans[0]&&fy<cu.frontJeans[1]&&d[p+2]>100&&d[p+2]>d[p]+25){d[p]*=0.65;d[p+1]*=0.72;d[p+2]*=0.8;}}
      front.canvas.getContext('2d').putImageData(front.imageData,0,0);}
    if(cu.sideWhite||cu.sideWhiteBelow||cu.sideJeans){
      const side=frames[1], d=side.imageData.data;
      for(let i=0;i<side.width*side.height;i++){const p=i*4,yy=(i/side.width)|0;
        if(cu.sideWhite&&yy<side.height*cu.sideWhite&&d[p+3]>40&&d[p]>240&&d[p+1]>240&&d[p+2]>240)d[p+3]=0;
        if(cu.sideWhiteBelow&&yy>side.height*cu.sideWhiteBelow&&d[p+3]>40&&d[p]>240&&d[p+1]>240&&d[p+2]>240)d[p+3]=0;
        if(cu.sideJeans&&d[p+3]>40&&yy<side.height*cu.sideJeans[0]&&d[p]>95&&d[p+1]>115&&d[p+2]>135&&d[p+2]-d[p]<70&&d[p]<175){
          d[p]=cu.sideJeans[1][0];d[p+1]=cu.sideJeans[1][1];d[p+2]=cu.sideJeans[1][2];}}
      side.canvas.getContext('2d').putImageData(side.imageData,0,0);}
  }
  if(cfg.sideLabel==='sari'){ // hijab/cardigan TORSO, kapsul lengan manual samping+belakang
    const P=(dx,fy)=>({x:cx+dx*H,y:y0+fy*H});
    const mk=(fr,arms)=>{const ov=new Uint8Array(fr.width*fr.height);
      for(let y=0;y<fr.height;y++)for(let x=0;x<fr.width;x++){
        if(!opaque(fr,x,y))continue; const i=y*fr.width+x, fy=(y-y0)/H; let lbl=0;
        for(const [l,pts,rad] of arms) for(let k=0;k<pts.length-1;k++) if(distSeg(x,y,pts[k],pts[k+1])<rad*H) lbl=l;
        const d=fr.imageData.data, pp=i*4;
        const skin=d[pp]>150&&d[pp+1]>90&&d[pp+2]<175&&d[pp]>d[pp+1]+40;
        if(lbl&&fy<0.585&&!(fy<0.46&&Math.abs(x-cx)<0.088*H))ov[i]=lbl; else if(arms.length===1&&skin&&fy>0.45&&fy<0.65)ov[i]=4; // tangan dekat samping, bukan lengan jauh
        else if(fy>0.22&&fy<0.565)ov[i]=1;
      } fr.labelOverride=ov;};
    mk(frames[1],[[4,[P(-0.030,0.265),P(-0.026,0.376),P(-0.022,0.517),P(-0.021,0.560)],0.024]]);
    mk(frames[2],[[5,[P(-0.105,0.256),P(-0.165,0.382),P(-0.215,0.501),P(-0.232,0.555)],0.027],
                  [4,[P(0.105,0.256),P(0.165,0.382),P(0.215,0.501),P(0.232,0.555)],0.027]]);
  }
  if(cfg.sideLabel==='dodi'){ // kaos TORSO, kulit lengan ARM_L, tangan jauh ARM_R
    const side=frames[1], ov=new Uint8Array(side.width*side.height), sd=side.imageData.data;
    const skinMask=new Uint8Array(side.width*side.height);
    for(let i=0;i<side.width*side.height;i++){const p=i*4;
      if(sd[p+3]>40&&sd[p]>150&&sd[p+1]>90&&sd[p+2]<170&&sd[p]>sd[p+1]+45)skinMask[i]=1;}
    const nearSkin=(x,y)=>{for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){
      const xx=x+dx,yy=y+dy; if(xx>=0&&yy>=0&&xx<side.width&&yy<side.height&&skinMask[yy*side.width+xx])return true;}return false;};
    for(let y=0;y<side.height;y++)for(let x=0;x<side.width;x++){
      if(!opaque(side,x,y))continue;
      const fy=(y-y0)/H, dx=(x-cx)/H, i=y*side.width+x, skin=nearSkin(x,y);
      if(skinMask[i]&&fy>0.52&&fy<0.64&&dx>0.055)ov[i]=5;
      else if(fy>0.215&&fy<0.575&&dx>-0.155&&dx<0.125)ov[i]=skin&&fy>=0.365&&dx<0.02?4:1; // torso utuh incl perut+hem; kulit leher/dagu depan tetap torso (blob melayang)
      else if(fy>=0.575&&fy<0.66&&dx>-0.175&&dx<0.055)ov[i]=skin?4:8;
    }
    side.labelOverride=ov;
  }
  { // FIX sepatu dobel + seam kaki samping + streak lengan belakang
    const side=frames[1], sd=side.imageData.data;
    // celah transparan sempit antar-kaki celana samping diisi warna tepi digelapkan
    // (seam putih vertikal di antara kaki dekat/jauh saat jalan)
    for(let y=Math.round(y0+0.55*H);y<Math.round(y0+0.93*H);y++){
      let x=0;
      while(x<side.width){
        if(sd[(y*side.width+x)*4+3]>40){x++;continue;}
        let x1=x; while(x1<side.width&&sd[(y*side.width+x1)*4+3]<=40)x1++;
        const lebar=x1-x;
        if(x>0&&x1<side.width&&lebar<=14){
          const pl=(y*side.width+x-1)*4, pr=(y*side.width+x1)*4;
          for(let xx=x;xx<x1;xx++){const p=(y*side.width+xx)*4;
            for(let c=0;c<3;c++)sd[p+c]=(sd[pl+c]+sd[pr+c])*0.42; sd[p+3]=255;}
        }
        x=x1;
      }
    }
    side.canvas.getContext('2d').putImageData(side.imageData,0,0);
    // sepatu samping: sprite memuat DUA sepatu (dekat utuh + jauh bergeser kanan-atas).
    // Label bersama LEGS dicopy ke kaki jauh sehingga tiap kaki membawa dua sepatu.
    // Hapus sepatu jauh (kanan-atas garis diagonal oklusi), rekonstruksi ujung sepatu
    // dekat dengan stretch cermin, supaya copy kaki jauh membawa SATU sepatu utuh.
    let sL=side.width,sR=-1;
    for(let y=Math.round(y0+0.90*H);y<=Math.round(y0+H);y++)
      for(let x=0;x<side.width;x++)if(sd[(y*side.width+x)*4+3]>40){sL=Math.min(sL,x);sR=Math.max(sR,x);}
    if(sR>sL){
      const yA=y0+0.905*H, yB=y0+H, splitTop=sL+0.45*(sR-sL), splitBot=sR-6;
      const nearW=0.70*(sR-sL);
      for(let y=Math.round(yA);y<=Math.round(yB)&&y<side.height;y++){
        const t=(y-yA)/((yB-yA)||1);
        const split=splitTop+(splitBot-splitTop)*t;
        const targetX=sL+nearW*(0.80+0.20*Math.sin(Math.PI*Math.min(1,t*1.12)));
        for(let x=Math.floor(split)+1;x<side.width;x++){
          const p=(y*side.width+x)*4;
          if(x<=targetX){
            const sx=Math.max(sL,Math.round(split-(x-split)*0.55));
            const sp=(y*side.width+sx)*4;
            if(sd[sp+3]>40){for(let c=0;c<3;c++)sd[p+c]=sd[sp+c];sd[p+3]=255;continue;}
          }
          sd[p+3]=0;
        }
      }
      side.canvas.getContext('2d').putImageData(side.imageData,0,0);
    }
    // lengan samping Budi/Rina: label manual berbasis kulit + strip bawah lengan baju.
    // Kapsul otomatis memasukkan seluruh lengan baju; saat lengan mengayun, segitiga
    // lengan baju lepas dari torso. Kulit saja yang ikut bone, lengan baju tetap torso.
    if(id==='merah'||id==='kuning'){
      const ov=side.labelOverride||new Uint8Array(side.width*side.height);
      const armDx=cfg.restSide[1][0];
      for(let y=0;y<side.height;y++)for(let x=0;x<side.width;x++){
        const i=y*side.width+x, p=i*4;
        if(sd[p+3]<=40)continue;
        const fy=(y-y0)/H, dx=(x-cx)/H;
        const skin=sd[p]>150&&sd[p+1]>90&&sd[p+2]<175&&sd[p]>sd[p+1]+40;
        if(skin&&fy>0.335&&fy<0.63&&dx<armDx+0.065&&dx>armDx-0.11)ov[i]=4;
        else if(skin&&fy>0.45&&fy<0.65&&dx>=armDx+0.065)ov[i]=5;
        else if(fy>0.30&&fy<=0.355&&dx<armDx+0.055&&dx>armDx-0.075)ov[i]=4;
      }
      side.labelOverride=ov;
    }
    // lengan belakang: kapsul manual mengikuti restBack (+tangan) supaya jari tidak
    // jadi streak tipis; Sari sudah punya label belakang sendiri.
    if(cfg.sideLabel!=='sari'){
      const back=frames[2], bov=new Uint8Array(back.width*back.height);
      const P=(dx,fy)=>({x:cx+dx*H,y:y0+fy*H});
      const arms=[[5,cfg.restBack[0]],[4,cfg.restBack[1]]].map(([l,pts])=>{ // view belakang: kiri karakter di kanan penonton
        const pp=pts.map(([dx,fy])=>P(dx,fy));
        const ex=pp[2].x-pp[1].x, ey=pp[2].y-pp[1].y, el=Math.hypot(ex,ey)||1;
        pp.push({x:pp[2].x+ex/el*0.018*H,y:pp[2].y+ey/el*0.018*H});
        return [l,pp];
      });
      const bd=back.imageData.data;
      for(let y=0;y<back.height;y++)for(let x=0;x<back.width;x++){
        if(!opaque(back,x,y))continue;
        const i=y*back.width+x, fy=(y-y0)/H, pp=i*4; let lbl=0;
        const skinB=bd[pp]>150&&bd[pp+1]>90&&bd[pp+2]<175&&bd[pp]>bd[pp+1]+40;
        for(const[l,pts]of arms)for(let k=0;k<pts.length-1;k++)
          if(fy<0.585&&distSeg(x,y,pts[k],pts[k+1])<0.026*H)lbl=l;
        if(lbl&&(fy<0.40||skinB)&&!(fy<0.46&&Math.abs(x-cx)<0.088*H))bov[i]=lbl; // wedge kaos di dalam lebar torso jangan ikut lengan (pita hijau bahu)
        else if(fy>0.20&&fy<0.56&&Math.abs(x-cx)<cfg.label.halfMid*H)bov[i]=1;
      }
      back.labelOverride=bov;
    }
  }
  if(id==='uban'||id==='merah'){ // lengan samping: sleeve ikut bone lengan, torso utuh
    const side=frames[1], sd=side.imageData.data;
    const ov=side.labelOverride||new Uint8Array(side.width*side.height);
    const P=(dx,fy)=>({x:cx+dx*H,y:y0+fy*H});
    const sh=P(cfg.restSide[0][0],cfg.restSide[0][1]), el=P(cfg.restSide[1][0],cfg.restSide[1][1]), wr=P(cfg.restSide[2][0],cfg.restSide[2][1]);
    for(let y=0;y<side.height;y++)for(let x=0;x<side.width;x++){
      const i=y*side.width+x, p=i*4;
      if(sd[p+3]<=40)continue;
      const fy=(y-y0)/H, dx=(x-cx)/H;
      const skin=sd[p]>150&&sd[p+1]>90&&sd[p+2]<175&&sd[p]>sd[p+1]+40;
      if(id==='merah'&&fy>0.24&&fy<0.56&&dx>-0.125&&dx<0.095&&!skin)ov[i]=1; // torso+hem Budi utuh
      if(fy>0.26&&fy<0.43&&distSeg(x,y,sh,el)<0.042*H)ov[i]=4; // sleeve+lengan atas ikut ayunan
      else if(skin&&fy>=0.40&&fy<0.58&&distSeg(x,y,el,wr)<0.035*H)ov[i]=4; // forearm+tangan
    }
    side.labelOverride=ov;
  }
  { // rest piksel lengan per sudut; panjang segmen depan = panjang bone FK
    const P=(dx,fy)=>[cx+dx*H,y0+fy*H];
    const arm=(a)=>({shoulder:P(a[0][0],a[0][1]),elbow:P(a[1][0],a[1][1]),wrist:P(a[2][0],a[2][1])});
    profile.spriteArmRest=[
      {maxDeg:45,L:arm(cfg.rest[0]),R:arm(cfg.rest[1])},
      {maxDeg:135,L:arm(cfg.restSide),R:arm(cfg.restSide)},
      {maxDeg:180,L:arm(cfg.restBack[1]),R:arm(cfg.restBack[0])}]; // belakang: L karakter tampil di kanan
    profile.armOwnerSplitFront=cfg.split;
  }
  profile.cloth={mode:'colors',colors:[],tolerance:0};
  profile.animations={
    lambai:{duration:1.2,loop:true,mask:['armR'],keys:[
      {t:0,pose:{shoulderAbdR:105,shoulderTwistR:30,elbowFlexR:40,shoulderFlexR:5}},
      {t:0.3,pose:{elbowFlexR:70}},{t:0.6,pose:{elbowFlexR:35}},{t:0.9,pose:{elbowFlexR:70}}]},
    joget:{duration:1,loop:true,mask:['armL','armR','root','neck'],keys:[
      {t:0,pose:{shoulderAbdL:70,shoulderAbdR:50,elbowFlexL:20,elbowFlexR:35,rootY:0.04,neckRoll:0,plantL:1,plantR:1}},
      {t:0.5,pose:{shoulderAbdL:50,shoulderAbdR:70,elbowFlexL:35,elbowFlexR:20,rootY:0,neckRoll:0,plantL:1,plantR:1}}]},
    bicara:{duration:0.9,loop:true,mask:['armR','neck','root'],keys:[
      {t:0,pose:{shoulderAbdR:34,shoulderFlexR:16,elbowFlexR:62,neckRoll:4,neckPitch:3,rootY:0,plantR:1}},
      {t:0.45,pose:{shoulderAbdR:56,shoulderFlexR:34,elbowFlexR:26,neckRoll:-4,neckPitch:-3,rootY:0.014,plantR:1}}]},
    tunjuk:{duration:1.1,loop:true,mask:['armR'],keys:[
      {t:0,pose:{shoulderFlexR:62,shoulderAbdR:12,elbowFlexR:8,plantR:1}},
      {t:0.5,pose:{shoulderFlexR:72,elbowFlexR:22,plantR:1}}]},
  };
  const hero=new GameCharacter({profile,x:0,y:0,scale:1,speed:150});
  hero.setFrames(frames);
  // fase awal beda tiap warga supaya langkah tidak serempak seperti baris-berbaris
  hero.walkPhase={merah:0.4,hijab:2.6,uban:4.4,kuning:1.5}[id]??0;
  return {hero,frames,box,H,id};
}

// Gambar satu warga ke canvas-nya.
// mode: 'jalan'|'jalan-depan'|'jalan-belakang'|'idle'|'belakang'|'lambai'|'joget'|'bicara'|'tunjuk'
// arah: 1 kanan, -1 kiri (jalan samping).
// kecepatan: kecepatan badan nyata dalam tinggi-badan per detik (bukan rasio),
// supaya fase langkah terikat jarak tempuh dan kaki tumpu tidak meluncur di tanah.
export function gambarRig(ctx,rig,dt,mode,arah,kecepatan){
  const {hero,frames}=rig;
  // JANGAN hero.update(): tanpa input gerak ia menurunkan walkIntensity dt*7.5,
  // lebih cepat dari kenaikan di bawah, jadi intensitas jalan mentok ~0,2
  // dan kaki nyaris tidak mengayun (sepatu tampak dobel diam). Cukup jam+animator.
  hero.time+=dt; hero.animator.update(dt);
  const jalan=mode==='jalan'||mode==='jalan-depan'||mode==='jalan-belakang';
  const targetHadap=mode==='jalan'?(arah>0?90:270)
    :(mode==='belakang'||mode==='jalan-belakang')?180:0;
  let d=((targetHadap-hero.facingDeg+540)%360)-180;
  const putarLaju=d*Math.min(1,dt*7); // derajat berputar frame ini
  hero.facingDeg=(hero.facingDeg+putarLaju+360)%360;
  if(jalan){
    const v=Math.max(0,kecepatan||0);
    // langkah membesar mengikuti kecepatan: jalan pelan = langkah pendek, bukan
    // langkah lebar yang diperlambat (itu yang bikin tampak melayang/robot)
    const targetIntensitas=Math.max(0.25,Math.min(1,0.30+v*2.4));
    hero.walkIntensity+=(targetIntensitas-hero.walkIntensity)*Math.min(1,dt*3.5);
    // satu siklus penuh (2 langkah) menempuh strideCycleLength piksel sprite;
    // ubah ke tinggi-badan supaya cocok dengan kecepatan badan di panggung.
    const siklusTinggi=hero.rig.strideCycleLength(hero.walkIntensity)/rig.H;
    // variasi ritme manusiawi sangat kecil (±2%), tidak cukup untuk foot-sliding
    const variasi=1+0.02*Math.sin(hero.time*0.43+hero.walkPhase*0.5);
    hero.walkPhase=(hero.walkPhase+dt*v*variasi*(Math.PI*2)/Math.max(0.15,siklusTinggi))%(Math.PI*2);
  }else hero.walkIntensity=Math.max(0,hero.walkIntensity-dt*4);
  const anim=mode==='lambai'?'lambai':mode==='joget'?'joget':mode==='bicara'?'bicara':mode==='tunjuk'?'tunjuk':null;
  if(anim&&rig.anim!==anim){hero.stop();hero.play(anim);rig.anim=anim;}
  if(!anim&&rig.anim){hero.stop();rig.anim=null;}
  const st=hero.getActiveFrameState();
  const pose=hero.currentPose();
  // badan condong sedikit ke arah putaran saat berbalik, seperti orang pivot
  if(Math.abs(d)>6)pose.spineRoll=(pose.spineRoll||0)+Math.max(-0.09,Math.min(0.09,putarLaju*0.006));
  // Putaran halus: di antara dua sudut sprite (0/90/180) crossfade kedua frame
  // + squash horizontal di tengah putaran, bukan pop ganti frame di 45/135 derajat.
  const lookup=st.normAngle>180?360-st.normAngle:st.normAngle;
  const sudut=[0,90,180];
  let i0=0; while(i0<2&&lookup>sudut[i0+1])i0++;
  const tPutar=Math.max(0,Math.min(1,(lookup-sudut[i0])/90));
  const campur=false; // crossfade dicoba: wajah dobel hantu; squash saja lebih bersih
  const lapisan=[[st.frame,1]];
  if(!rig.off){rig.off=document.createElement('canvas');}
  if(!rig.off2){rig.off2=document.createElement('canvas');}
  const offs=[rig.off,rig.off2];
  const W=ctx.canvas.width,Hh=ctx.canvas.height;
  ctx.clearRect(0,0,W,Hh);
  lapisan.forEach(([frame,alpha],li)=>{
    const img=hero.rig.renderPose(frame,pose,st.normAngle);
    const off=offs[li];
    if(off.width!==img.width||off.height!==img.height){off.width=img.width;off.height=img.height;}
    off.getContext('2d').putImageData(img,0,0);
    const pad=img.pad||0;
    const skala=Math.min(W/(frame.width+pad*0.6),Hh/(frame.height+pad*0.35));
    const dw=img.width*skala,dh=img.height*skala;
    ctx.save();
    ctx.globalAlpha=campur?(alpha*alpha*(3-2*alpha)):1; // smoothstep
    ctx.translate(W/2,Hh);
    const squash=1-0.32*Math.sin(Math.PI*tPutar); // tersempit di tengah putaran saat frame berganti
    ctx.scale((st.flipX?-1:1)*squash,1);
    // kaki di dasar canvas: frame 75% anchor + footOffset
    const kakiY=(frame.height*0.75+pad+hero.footOffset)*skala;
    ctx.drawImage(off,-dw/2,-kakiY,dw,dh);
    ctx.restore();
  });
}
