// Adegan Three.js asli Hakim AI (TikTok) — disalin dari space-versions/pos-ronda-antre/v27/tree/client/src/scene3d.ts, ditranspile TS->JS tanpa ubah geometri/posisi. Jangan gambar ulang manual; kalau visual TikTok berubah, salin ulang dari sumbernya.
"use strict";
(function(){
const THREE = window.THREE;
const SEAT_SLOTS = [44, 32, 20, 8];
const SEAT_H_PCT = [17.7, 15.6, 15.8, 14.9];
const FRONT_W_VH = [10.3, 10.3, 9.1, 10.7];
const JUDGE_LEFT_PCT = 23.5;
const JUDGE_BOTTOM_Y = 6;
const JUDGE_H = 2.48;
function targetGeom(w, viewW) {
  if (w.phase === "sitting" || w.phase === "returning") {
    return {
      right: w.right,
      bottom: 16 * 0.23,
      boxW: viewW * 0.13,
      boxH: 16 * (SEAT_H_PCT[w.sprite] ?? 15.75) / 100
    };
  }
  return {
    right: w.right,
    bottom: 16 * 0.035,
    boxW: 16 * (FRONT_W_VH[w.sprite] ?? 10.3) / 100,
    boxH: 16 * 0.22
  };
}
function containRect(boxW, boxH, aspect) {
  const boxAspect = boxW / boxH;
  if (aspect > boxAspect)
    return { w: boxW, h: boxW / aspect };
  return { w: boxH * aspect, h: boxH };
}
function canvasTexture(w, h, draw, repeat) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 1;
  if (repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat[0], repeat[1]);
  }
  return tex;
}
function skyTexture() {
  return canvasTexture(64, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#060b33");
    g.addColorStop(0.45, "#0d1c5c");
    g.addColorStop(0.78, "#1b326e");
    g.addColorStop(1, "#27406e");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
}
function woodTexture(base, dark, planks = 6) {
  return canvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
    const ph = h / planks;
    for (let i = 0;i < planks; i++) {
      ctx.fillStyle = i % 2 ? "rgba(0,0,0,0.10)" : "rgba(255,220,170,0.07)";
      ctx.fillRect(0, i * ph, w, ph);
      ctx.fillStyle = dark;
      ctx.fillRect(0, i * ph, w, 3);
      ctx.strokeStyle = "rgba(60,30,8,0.25)";
      ctx.lineWidth = 1.4;
      for (let k = 0;k < 3; k++) {
        const y = i * ph + ph * (0.3 + k * 0.22);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(w * 0.3, y + 3, w * 0.7, y - 3, w, y + 1);
        ctx.stroke();
      }
    }
  }, [1, 1]);
}
function roofTexture() {
  return canvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = "#8a3b22";
    ctx.fillRect(0, 0, w, h);
    const rows = 6;
    const cols = 8;
    const tw = w / cols;
    const th = h / rows;
    for (let r = 0;r < rows; r++) {
      for (let cix = 0;cix < cols; cix++) {
        const x = cix * tw + (r % 2 ? tw / 2 : 0) - tw / 2;
        const y = r * th;
        const grad = ctx.createLinearGradient(x, y, x + tw, y);
        grad.addColorStop(0, "#6e2c18");
        grad.addColorStop(0.5, "#b5562f");
        grad.addColorStop(1, "#7c341d");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(x + 2, y);
        ctx.lineTo(x + tw - 2, y);
        ctx.lineTo(x + tw - 2, y + th - 4);
        ctx.quadraticCurveTo(x + tw / 2, y + th + 5, x + 2, y + th - 4);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "rgba(40,14,4,0.55)";
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(0,0,0,0.28)";
      ctx.fillRect(0, r * th + th - 3, w, 3);
    }
  }, [3, 2]);
}
function cobbleTexture() {
  return canvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = "#232c4a";
    ctx.fillRect(0, 0, w, h);
    const rows = 7;
    const cols = 6;
    const sw = w / cols;
    const sh = h / rows;
    let seed = 7;
    const rnd = () => {
      seed = seed * 16807 % 2147483647;
      return seed / 2147483647;
    };
    for (let r = 0;r < rows; r++) {
      for (let cix = -1;cix < cols + 1; cix++) {
        const cx = cix * sw + (r % 2 ? sw / 2 : 0) + sw / 2 + (rnd() - 0.5) * 8;
        const cy = r * sh + sh / 2 + (rnd() - 0.5) * 6;
        const rx = sw * (0.42 + rnd() * 0.06);
        const ry = sh * (0.4 + rnd() * 0.07);
        const warm = rnd() * 0.5;
        const grad = ctx.createRadialGradient(cx - rx * 0.3, cy - ry * 0.45, 4, cx, cy, rx);
        grad.addColorStop(0, `rgb(${118 + warm * 60},${116 + warm * 34},${138 - warm * 10})`);
        grad.addColorStop(0.7, `rgb(${74 + warm * 34},${78 + warm * 20},${104})`);
        grad.addColorStop(1, "#39436a");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, (rnd() - 0.5) * 0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(10,14,36,0.8)";
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.fillStyle = "rgba(255,226,180,0.16)";
        ctx.beginPath();
        ctx.ellipse(cx - rx * 0.28, cy - ry * 0.42, rx * 0.42, ry * 0.3, -0.3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }, [4.4, 3.5]);
}
function grassTexture() {
  return canvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = "#17351f";
    ctx.fillRect(0, 0, w, h);
    let seed = 13;
    const rnd = () => {
      seed = seed * 16807 % 2147483647;
      return seed / 2147483647;
    };
    for (let i = 0;i < 900; i++) {
      const x = rnd() * w;
      const y = rnd() * h;
      ctx.strokeStyle = rnd() > 0.5 ? "rgba(70,150,80,0.5)" : "rgba(30,90,50,0.6)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (rnd() - 0.5) * 5, y - 5 - rnd() * 7);
      ctx.stroke();
    }
  }, [5, 4]);
}
function signTexture() {
  return canvasTexture(512, 128, (ctx, w, h) => {
    ctx.fillStyle = "#f3e3bd";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#7a4a1e";
    ctx.lineWidth = 8;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.fillStyle = "#26335e";
    ctx.font = "900 64px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("POS RONDA", w / 2, h / 2 - 8);
    ctx.fillStyle = "#c0392b";
    ctx.beginPath();
    ctx.moveTo(w * 0.22, h - 26);
    ctx.quadraticCurveTo(w * 0.5, h - 40, w * 0.78, h - 26);
    ctx.quadraticCurveTo(w * 0.5, h - 16, w * 0.22, h - 26);
    ctx.fill();
  });
}
function flagTexture() {
  return canvasTexture(128, 256, (ctx, w, h) => {
    ctx.fillStyle = "#d92b2b";
    ctx.fillRect(0, 0, w, h / 2);
    ctx.fillStyle = "#f7f3ea";
    ctx.fillRect(0, h / 2, w, h / 2);
    const g = ctx.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, "rgba(0,0,0,0.22)");
    g.addColorStop(0.5, "rgba(255,255,255,0.10)");
    g.addColorStop(1, "rgba(0,0,0,0.18)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
}
function softDotTexture() {
  return canvasTexture(64, 64, (ctx) => {
    const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.4, "rgba(255,255,255,0.55)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
  });
}
function ellipseShadowTexture() {
  return canvasTexture(128, 64, (ctx) => {
    const g = ctx.createRadialGradient(64, 32, 2, 64, 32, 62);
    g.addColorStop(0, "rgba(2,4,18,0.62)");
    g.addColorStop(0.65, "rgba(2,4,18,0.34)");
    g.addColorStop(1, "rgba(2,4,18,0)");
    ctx.fillStyle = g;
    ctx.save();
    ctx.translate(64, 32);
    ctx.scale(1, 0.5);
    ctx.translate(-64, -32);
    ctx.fillRect(0, -32, 128, 128);
    ctx.restore();
  });
}
function vignetteTexture() {
  return canvasTexture(256, 456, (ctx, w, h) => {
    const g = ctx.createRadialGradient(128, 210, 90, 128, 228, 330);
    g.addColorStop(0, "rgba(3,5,24,0)");
    g.addColorStop(0.72, "rgba(3,5,24,0.08)");
    g.addColorStop(1, "rgba(3,5,24,0.42)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
}
function std(color, opts = {}) {
  const { roughness: _roughness, metalness: _metalness, ...rest } = opts;
  return new THREE.MeshLambertMaterial({
    color,
    ...rest
  });
}

class Stage3D {
  canvas;
  assets;
  callbacks;
  renderer;
  scene = new THREE.Scene;
  camera;
  dist;
  raf = 0;
  disposed = false;
  state = null;
  textures = new Map;
  aspects = new Map;
  judge;
  judgeGlow;
  wargaNodes = [];
  skyGroup = new THREE.Group;
  envGroup = new THREE.Group;
  fgGroup = new THREE.Group;
  swayNodes = [];
  clouds = [];
  flag = null;
  lanternLight = null;
  lanternGlow = null;
  lampGlow = null;
  moonGlow = null;
  fireflies;
  fireflyBase = new Float32Array(0);
  fireflySeed = new Float32Array(0);
  stars;
  startTime = performance.now();
  viewW = 9;
  reducedMotion;
  resizeObserver = null;
  resizeTimer = 0;
  built = false;
  contextLost = false;
  lastRenderAt = 0;
  frameCostEma = 0;
  voiceLevelSmooth = 0;
  hiddenAt = 0;
  onContextLost = (e) => {
    e.preventDefault();
    if (this.contextLost)
      return;
    this.contextLost = true;
    cancelAnimationFrame(this.raf);
    this.callbacks.onError();
  };
  onContextRestored = () => {
    if (this.disposed || !this.contextLost)
      return;
    this.contextLost = false;
    for (const tex of this.textures.values())
      tex.needsUpdate = true;
    this.scene.traverse((obj) => {
      const mat = obj.material;
      if (Array.isArray(mat))
        mat.forEach((m) => m.needsUpdate = true);
      else if (mat)
        mat.needsUpdate = true;
    });
    if (this.built) {
      this.applyResize(true);
      this.frame();
      this.callbacks.onReady();
      this.startLoop();
    }
  };
  onVisibility = () => {
    if (document.hidden) {
      this.hiddenAt = performance.now();
      cancelAnimationFrame(this.raf);
    } else if (!this.disposed && !this.contextLost && this.built) {
      if (this.hiddenAt)
        this.startTime += performance.now() - this.hiddenAt;
      this.hiddenAt = 0;
      this.lastRenderAt = 0;
      this.startLoop();
    }
  };
  constructor(canvas, assets, callbacks) {
    this.canvas = canvas;
    this.assets = assets;
    this.callbacks = callbacks;
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: false,
      stencil: false,
      preserveDrawingBuffer: false
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.15));
    this.renderer.setClearColor(659766, 1);
    const fov = 38;
    this.dist = 8 / Math.tan(THREE.MathUtils.degToRad(fov / 2));
    this.camera = new THREE.PerspectiveCamera(fov, 9 / 16, 0.1, 90);
    this.camera.position.set(4.5, 8, this.dist);
    this.camera.lookAt(4.5, 8, 0);
    canvas.addEventListener("webglcontextlost", this.onContextLost);
    canvas.addEventListener("webglcontextrestored", this.onContextRestored);
    document.addEventListener("visibilitychange", this.onVisibility);
    this.init();
  }
  update(state) {
    this.state = state;
  }
  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    window.clearTimeout(this.resizeTimer);
    this.resizeObserver?.disconnect();
    this.canvas.removeEventListener("webglcontextlost", this.onContextLost);
    this.canvas.removeEventListener("webglcontextrestored", this.onContextRestored);
    document.removeEventListener("visibilitychange", this.onVisibility);
    this.scene.traverse((obj) => {
      const mesh = obj;
      if (mesh.geometry)
        mesh.geometry.dispose();
      const mat = mesh.material;
      if (Array.isArray(mat))
        mat.forEach((m) => m.dispose());
      else
        mat?.dispose();
    });
    for (const tex of this.textures.values())
      tex.dispose();
    this.renderer.dispose();
  }
  scaleAt(z) {
    return (this.dist - z) / this.dist;
  }
  place(mesh, cx, cy, z, w, h) {
    const s = this.scaleAt(z);
    mesh.position.set(4.5 + (cx - 4.5) * s, 8 + (cy - 8) * s, z);
    mesh.scale.set(w * s, h * s, 1);
  }
  async loadTexture(src) {
    const cached = this.textures.get(src);
    if (cached)
      return cached;
    const tex = await new THREE.TextureLoader().loadAsync(src);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 1;
    this.textures.set(src, tex);
    const img = tex.image;
    if (img?.naturalWidth)
      this.aspects.set(src, img.naturalWidth / img.naturalHeight);
    return tex;
  }
  spritePlane(src, foreground = false) {
    const geo = new THREE.PlaneGeometry(1, 1);
    geo.translate(0, 0.5, 0);
    const mat = new THREE.MeshBasicMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: !foreground,
      alphaTest: 0.01
    });
    const mesh = new THREE.Mesh(geo, mat);
    this.loadTexture(src).then((tex) => {
      mat.map = tex;
      mat.needsUpdate = true;
    });
    return mesh;
  }
  async init() {
    try {
      await Promise.all([
        ...Object.values(this.assets.judgeFaces).map((s) => this.loadTexture(s)),
        ...this.assets.duduk.map((s) => this.loadTexture(s)),
        ...this.assets.walk.flat().map((s) => this.loadTexture(s)),
        this.loadTexture(this.assets.kursi)
      ]);
      if (this.disposed || this.contextLost)
        return;
      this.build();
      this.built = true;
      this.applyResize(true);
      this.frame();
      this.resizeObserver = new ResizeObserver(() => this.scheduleResize());
      if (this.canvas.parentElement)
        this.resizeObserver.observe(this.canvas.parentElement);
      this.callbacks.onReady();
      this.startLoop();
    } catch {
      if (!this.disposed)
        this.callbacks.onError();
    }
  }
  scheduleResize() {
    window.clearTimeout(this.resizeTimer);
    this.resizeTimer = window.setTimeout(() => this.applyResize(false), 160);
  }
  applyResize(force) {
    if (this.disposed || this.contextLost)
      return;
    const parent = this.canvas.parentElement;
    const w = parent?.clientWidth || this.canvas.clientWidth || 360;
    const h = parent?.clientHeight || this.canvas.clientHeight || 640;
    const curW = this.canvas.clientWidth || w;
    const curH = this.canvas.clientHeight || h;
    if (!force && Math.abs(w - curW) <= 2 && Math.abs(h - curH) / Math.max(1, curH) < 0.18) {
      return;
    }
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.viewW = 16 * (w / h);
    this.camera.updateProjectionMatrix();
    if (this.built)
      this.frame();
  }
  startLoop() {
    cancelAnimationFrame(this.raf);
    const loop = (now) => {
      if (this.disposed || this.contextLost)
        return;
      this.raf = requestAnimationFrame(loop);
      if (document.hidden)
        return;
      const minGap = this.frameCostEma > 14 ? 40 : 24;
      if (now - this.lastRenderAt < minGap)
        return;
      this.lastRenderAt = now;
      const started = performance.now();
      try {
        this.frame();
      } catch {}
      const cost = performance.now() - started;
      this.frameCostEma = this.frameCostEma === 0 ? cost : this.frameCostEma * 0.85 + cost * 0.15;
    };
    this.raf = requestAnimationFrame(loop);
  }
  box(parent, w, h, d, mat, x, y, z, rot) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    if (rot)
      mesh.rotation.set(rot[0], rot[1], rot[2]);
    parent.add(mesh);
    return mesh;
  }
  cyl(parent, rTop, rBottom, h, mat, x, y, z, rot, segments = 10) {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBottom, h, segments), mat);
    mesh.position.set(x, y, z);
    if (rot)
      mesh.rotation.set(rot[0], rot[1], rot[2]);
    parent.add(mesh);
    return mesh;
  }
  ball(parent, r, mat, x, y, z, scale) {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 9), mat);
    mesh.position.set(x, y, z);
    if (scale)
      mesh.scale.set(scale[0], scale[1], scale[2]);
    parent.add(mesh);
    return mesh;
  }
  glowSprite(parent, dot, color, opacity, size, x, y, z) {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: dot,
      color,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    }));
    sprite.position.set(x, y, z);
    sprite.scale.set(size, size, 1);
    parent.add(sprite);
    return sprite;
  }
  leaf(parent, length, width, color, x, y, z, rotZ, rotY = 0) {
    const shape = new THREE.Shape;
    shape.moveTo(0, 0);
    shape.quadraticCurveTo(length * 0.45, width, length, 0);
    shape.quadraticCurveTo(length * 0.45, -width, 0, 0);
    const mesh = new THREE.Mesh(new THREE.ShapeGeometry(shape, 10), std(color, { side: THREE.DoubleSide }));
    mesh.position.set(x, y, z);
    mesh.rotation.set(0, rotY, rotZ);
    parent.add(mesh);
    return mesh;
  }
  tree(parent, x, groundY, z, trunkH, canopyR, leafColor, flowers, swayAmp, swayPeriod, swayPhase) {
    const trunkMat = std(4863009);
    const lean = Math.sin(x * 12.3) * 0.06;
    this.cyl(parent, 0.09, 0.16, trunkH, trunkMat, x, groundY + trunkH / 2, z, [0, 0, lean]);
    const topX = x - Math.sin(lean) * trunkH;
    const topY = groundY + trunkH;
    for (const dir of [-1, 1]) {
      this.cyl(parent, 0.045, 0.08, canopyR * 1.15, trunkMat, topX + dir * canopyR * 0.34, topY + canopyR * 0.3, z, [0, 0, dir * 0.85]);
    }
    const canopy = new THREE.Group;
    canopy.position.set(topX, topY, z);
    parent.add(canopy);
    const leafMat = std(leafColor);
    const leafMat2 = std(new THREE.Color(leafColor).offsetHSL(0.01, 0, 0.045).getHex());
    const blobs = [
      [0, canopyR * 0.72, 0, canopyR],
      [-canopyR * 0.78, canopyR * 0.42, 0.12, canopyR * 0.72],
      [canopyR * 0.78, canopyR * 0.46, -0.1, canopyR * 0.75],
      [-canopyR * 0.4, canopyR * 1.05, -0.18, canopyR * 0.66],
      [canopyR * 0.42, canopyR * 1.08, 0.15, canopyR * 0.68],
      [0, canopyR * 0.3, 0.42, canopyR * 0.62]
    ];
    blobs.forEach(([bx, by, bz, br], i) => {
      this.ball(canopy, br, i % 2 ? leafMat2 : leafMat, bx, by, bz, [1, 0.82, 0.9]);
    });
    if (flowers) {
      const flowerMat = std(16774888, { emissive: 5589555 });
      const pinkMat = std(15902659, { emissive: 4464686 });
      let seed = Math.floor(x * 100) + 31;
      const rnd = () => {
        seed = seed * 16807 % 2147483647;
        return seed / 2147483647;
      };
      for (let i = 0;i < 10; i++) {
        const a = rnd() * Math.PI * 2;
        const rr = canopyR * (0.55 + rnd() * 0.75);
        this.ball(canopy, 0.075, rnd() > 0.45 ? flowerMat : pinkMat, Math.cos(a) * rr, canopyR * 0.72 + Math.sin(a) * rr * 0.55, 0.55 + rnd() * 0.3);
      }
    }
    this.swayNodes.push({
      obj: canopy,
      amp: swayAmp,
      period: swayPeriod,
      phase: swayPhase,
      baseRotZ: 0
    });
  }
  house(parent, x, groundY, z, w, h, d, wallColor, roofMat) {
    this.box(parent, w, h, d, std(wallColor), x, groundY + h / 2, z);
    const slabLen = Math.hypot(d / 2 + 0.28, h * 0.42);
    const ang = Math.atan2(h * 0.42, d / 2 + 0.28);
    this.box(parent, w + 0.4, 0.13, slabLen, roofMat, x, groundY + h + h * 0.21, z + d / 4 + 0.1, [ang, 0, 0]);
    this.box(parent, w + 0.4, 0.13, slabLen, roofMat, x, groundY + h + h * 0.21, z - d / 4 - 0.1, [-ang, 0, 0]);
    const winMat = new THREE.MeshBasicMaterial({ color: 16761963 });
    const win = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.26, h * 0.34), winMat);
    win.position.set(x - w * 0.2, groundY + h * 0.52, z + d / 2 + 0.02);
    parent.add(win);
    const win2 = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.2, h * 0.28), winMat);
    win2.position.set(x + w * 0.24, groundY + h * 0.48, z + d / 2 + 0.02);
    parent.add(win2);
    this.box(parent, w * 0.3, 0.06, 0.05, std(3811864), x - w * 0.2, groundY + h * 0.52, z + d / 2 + 0.04);
    this.box(parent, 0.06, h * 0.38, 0.05, std(3811864), x - w * 0.2, groundY + h * 0.52, z + d / 2 + 0.04);
  }
  build() {
    const dot = softDotTexture();
    const shadowTex = ellipseShadowTexture();
    this.scene.add(this.skyGroup, this.envGroup, this.fgGroup);
    this.scene.add(new THREE.AmbientLight(10336754, 1.3));
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(42, 30), new THREE.MeshBasicMaterial({ map: skyTexture(), depthWrite: false }));
    sky.position.set(4.5, 10, -17);
    sky.renderOrder = -10;
    this.skyGroup.add(sky);
    const moon = this.ball(this.skyGroup, 0.92, new THREE.MeshBasicMaterial({ color: 16773309 }), 7.45, 14.15, -12);
    moon.scale.z = 0.35;
    for (const [mx, my, mr] of [[7.15, 14.35, 0.16], [7.75, 13.9, 0.12], [7.4, 13.75, 0.09]]) {
      const crater = this.ball(this.skyGroup, mr, new THREE.MeshBasicMaterial({ color: 15258778 }), mx, my, -11.72);
      crater.scale.z = 0.2;
    }
    this.moonGlow = this.glowSprite(this.skyGroup, dot, 16773828, 0.5, 3.6, 7.45, 14.15, -11.6);
    const cloudMat = std(2899320, { transparent: true, opacity: 0.72 });
    const cloudMat2 = std(3820943, { transparent: true, opacity: 0.6 });
    const cloudDefs = [
      [2.2, 14.3, -11.5, 1.15],
      [5.6, 12.9, -11, 0.85],
      [8.3, 14.6, -11.8, 1],
      [3.9, 11.7, -10.5, 0.62]
    ];
    cloudDefs.forEach(([cx, cy, cz, cs], i) => {
      const cloud = new THREE.Group;
      cloud.position.set(cx, cy, cz);
      this.skyGroup.add(cloud);
      this.ball(cloud, 0.62 * cs, i % 2 ? cloudMat2 : cloudMat, 0, 0, 0, [1.9, 0.52, 0.7]);
      this.ball(cloud, 0.5 * cs, i % 2 ? cloudMat : cloudMat2, 0.75 * cs, 0.1, 0.1, [1.6, 0.5, 0.7]);
      this.ball(cloud, 0.45 * cs, cloudMat, -0.8 * cs, 0.06, -0.05, [1.5, 0.48, 0.7]);
      this.clouds.push({ obj: cloud, speed: 0.05 + i * 0.018 });
    });
    const starCount = 70;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0;i < starCount; i++) {
      starPos[i * 3] = -3 + Math.random() * 15;
      starPos[i * 3 + 1] = 9.6 + Math.random() * 6.6;
      starPos[i * 3 + 2] = -12.5;
    }
    const starGeo = new THREE.BufferGeometry;
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    this.stars = new THREE.Points(starGeo, new THREE.PointsMaterial({
      map: dot,
      color: 13624575,
      size: 0.09,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true
    }));
    this.skyGroup.add(this.stars);
    this.ball(this.envGroup, 1, std(1454154), 0.6, 6.4, -10.5, [6.4, 2.5, 2]);
    this.ball(this.envGroup, 1, std(1718852), 8.2, 6.6, -11, [6.8, 2.8, 2]);
    this.ball(this.envGroup, 1, std(1917496), 4.8, 6.1, -9.2, [5.2, 2, 1.8]);
    const farTreeMat = std(1852976);
    for (const [tx, ty, tz, ts] of [
      [5.4, 7.6, -7.6, 1.15],
      [6.5, 7.9, -8.2, 1.35],
      [8.7, 7.7, -7.8, 1.2],
      [0.2, 7.8, -8.4, 1.25],
      [3.4, 8, -8.8, 1.05]
    ]) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.85 * ts, 2.3 * ts, 9), farTreeMat);
      cone.position.set(tx, ty, tz);
      this.envGroup.add(cone);
      this.ball(this.envGroup, 0.72 * ts, farTreeMat, tx + 0.55 * ts, ty - 0.55 * ts, tz + 0.2, [1, 0.9, 0.9]);
    }
    const groundTilt = -Math.PI / 2 + 0.42;
    const grass = new THREE.Mesh(new THREE.PlaneGeometry(24, 11), std(16777215, { map: grassTexture() }));
    grass.rotation.x = groundTilt;
    grass.position.set(4.5, 1.95, -1.9);
    this.envGroup.add(grass);
    const road = new THREE.Mesh(new THREE.PlaneGeometry(11.5, 9.4), std(16777215, { map: cobbleTexture() }));
    road.rotation.x = groundTilt;
    road.position.set(4.9, 2.18, -1.45);
    this.envGroup.add(road);
    const puddleMat = new THREE.MeshBasicMaterial({
      color: 16761976,
      transparent: true,
      opacity: 0.1,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    for (const [px, py, pz, ps] of [[3.4, 1.32, 0.9, 1.5], [6.3, 2.5, -1.5, 1.15], [5.1, 0.72, 1.9, 1.8]]) {
      const puddle = new THREE.Mesh(new THREE.CircleGeometry(ps, 18), puddleMat);
      puddle.rotation.x = groundTilt;
      puddle.position.set(px, py, pz);
      puddle.scale.y = 0.55;
      puddle.renderOrder = 2;
      this.envGroup.add(puddle);
    }
    const roofMat = std(16777215, { map: roofTexture() });
    this.house(this.envGroup, 7.85, 5.55, -5.6, 2.5, 1.95, 1.9, 3752043, roofMat);
    this.house(this.envGroup, 5.95, 5.9, -6.9, 1.8, 1.5, 1.5, 3095139, roofMat);
    this.house(this.envGroup, 9.3, 5.35, -4.4, 2, 1.7, 1.7, 4404574, roofMat);
    const bambooMat = std(9071164);
    for (let i = 0;i < 7; i++) {
      this.cyl(this.envGroup, 0.045, 0.045, 1.05, bambooMat, 6.05 + i * 0.42, 5.35, -3.75);
    }
    this.cyl(this.envGroup, 0.04, 0.04, 2.7, bambooMat, 7.3, 5.62, -3.72, [0, 0, Math.PI / 2]);
    this.cyl(this.envGroup, 0.04, 0.04, 2.7, bambooMat, 7.3, 5.18, -3.72, [0, 0, Math.PI / 2]);
    const ironMat = std(2304061, { roughness: 0.6, metalness: 0.35 });
    this.cyl(this.envGroup, 0.055, 0.075, 3.5, ironMat, 7.3, 6.85, -3.15);
    this.cyl(this.envGroup, 0.04, 0.04, 0.75, ironMat, 7.02, 8.58, -3.15, [0, 0, Math.PI / 2.25]);
    const lampHead = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.3, 8), ironMat);
    lampHead.position.set(6.78, 8.86, -3.15);
    this.envGroup.add(lampHead);
    this.ball(this.envGroup, 0.17, new THREE.MeshBasicMaterial({ color: 16767370 }), 6.78, 8.62, -3.15);
    this.lampGlow = this.glowSprite(this.envGroup, dot, 16757854, 0.55, 1.9, 6.78, 8.62, -3);
    const lampLight = new THREE.PointLight(16755278, 13, 9, 1.9);
    lampLight.position.set(6.78, 8.62, -2.6);
    this.envGroup.add(lampLight);
    this.tree(this.envGroup, 8.3, 4.55, -2.5, 4.4, 1.22, 2055219, true, 0.012, 9, 2.5);
    this.tree(this.envGroup, 5.85, 5.2, -5.3, 2.9, 0.92, 1723692, false, 0.009, 11, 5);
    this.tree(this.envGroup, 0.05, 5, -4.9, 3.4, 1.15, 1856048, false, 0.01, 10, 1.2);
    const pos = new THREE.Group;
    pos.position.x = 0.45;
    this.envGroup.add(pos);
    const woodDark = std(16777215, { map: woodTexture("#7a4c24", "#4a2a10") });
    const woodMid = std(16777215, { map: woodTexture("#96622f", "#5c3814") });
    const wallWarm = std(16777215, {
      map: woodTexture("#c98d4e", "#8a5a28", 8),
      emissive: 3809288
    });
    this.box(pos, 4.25, 0.5, 1.7, woodDark, 2.42, 5.52, -2.2);
    this.box(pos, 4.7, 3.8, 0.24, wallWarm, 2.6, 7.65, -3.05);
    this.box(pos, 0.24, 3.8, 2.7, wallWarm, 0.32, 7.65, -1.78);
    this.box(pos, 1.15, 0.09, 0.34, woodDark, 1.05, 8.05, -2.82);
    this.box(pos, 1.15, 0.09, 0.34, woodDark, 1.05, 7.45, -2.82);
    for (const [jx, jy, jc] of [
      [0.72, 8.28, 14241615],
      [1.05, 8.3, 15906116],
      [1.38, 8.27, 5221986],
      [0.85, 7.68, 6000089],
      [1.25, 7.66, 15262418]
    ]) {
      this.cyl(pos, 0.11, 0.11, 0.34, std(jc), jx, jy, -2.82);
      this.cyl(pos, 0.12, 0.12, 0.06, woodDark, jx, jy + 0.2, -2.82);
    }
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.5), std(8368233, { emissive: 1846290 }));
    pic.position.set(4.35, 8.15, -2.91);
    pos.add(pic);
    this.box(pos, 0.7, 0.58, 0.04, woodDark, 4.35, 8.15, -2.94);
    for (const [px, pz] of [[0.5, -0.85], [4.7, -0.85], [0.5, -2.9], [4.7, -2.9]]) {
      this.cyl(pos, 0.1, 0.12, 4.05, woodDark, px, 7.78, pz);
      this.ball(pos, 0.14, woodMid, px, 5.82, pz);
    }
    this.box(pos, 4.55, 0.2, 0.2, woodDark, 2.6, 9.72, -0.85);
    const roofSlabLen = 2.35;
    const roofAng = 0.6;
    this.box(pos, 5.55, 0.17, roofSlabLen, roofMat, 2.6, 10.28, -0.92, [roofAng, 0, 0]);
    this.box(pos, 5.55, 0.17, roofSlabLen, roofMat, 2.6, 10.28, -2.72, [-roofAng, 0, 0]);
    this.cyl(pos, 0.14, 0.14, 5.6, std(8139805), 2.6, 10.95, -1.82, [0, 0, Math.PI / 2]);
    for (const gx of [0.28, 4.92]) {
      const shape = new THREE.Shape;
      shape.moveTo(-1.42, 0);
      shape.lineTo(1.42, 0);
      shape.lineTo(0, 1.18);
      shape.closePath();
      const gable = new THREE.Mesh(new THREE.ShapeGeometry(shape), std(10512948, { side: THREE.DoubleSide }));
      gable.position.set(gx, 9.78, -1.82);
      gable.rotation.y = Math.PI / 2;
      pos.add(gable);
    }
    this.box(pos, 3.25, 0.82, 0.1, woodDark, 2.6, 9.22, -0.5);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 0.72), new THREE.MeshBasicMaterial({ map: signTexture() }));
    sign.position.set(2.6, 9.22, -0.44);
    pos.add(sign);
    this.box(pos, 3.75, 1.2, 0.55, woodMid, 2.45, 5.92, -0.98);
    this.box(pos, 4, 0.15, 0.8, woodDark, 2.45, 6.58, -0.98);
    for (let i = 0;i < 5; i++) {
      this.box(pos, 0.09, 1.05, 0.05, woodDark, 0.8 + i * 0.82, 5.9, -0.68);
    }
    this.cyl(pos, 0.15, 0.16, 0.58, std(3752286, { roughness: 0.35, metalness: 0.55 }), 0.98, 6.95, -0.98);
    this.cyl(pos, 0.1, 0.1, 0.14, std(13160158, { roughness: 0.3, metalness: 0.6 }), 0.98, 7.3, -0.98);
    this.cyl(pos, 0.12, 0.1, 0.24, std(15985368), 1.42, 6.78, -0.86);
    this.box(pos, 0.52, 0.11, 0.38, std(9190190), 3.8, 6.72, -1, [0, 0.18, 0]);
    this.box(pos, 0.46, 0.1, 0.34, std(3038860), 3.82, 6.83, -1, [0, -0.1, 0]);
    this.box(pos, 0.4, 0.09, 0.3, std(15262418), 3.8, 6.93, -1, [0, 0.3, 0]);
    this.cyl(pos, 0.24, 0.26, 0.66, std(7321576, { transparent: true, opacity: 0.75, roughness: 0.25 }), 4.58, 6.92, -1.85);
    this.cyl(pos, 0.1, 0.14, 0.18, std(4886724, { transparent: true, opacity: 0.85 }), 4.58, 7.34, -1.85);
    this.cyl(pos, 0.02, 0.02, 0.55, ironMat, 1.35, 9.12, -0.72);
    const lanternCap = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.24, 8), ironMat);
    lanternCap.position.set(1.35, 8.84, -0.72);
    pos.add(lanternCap);
    this.ball(pos, 0.19, new THREE.MeshBasicMaterial({ color: 16767370 }), 1.35, 8.58, -0.72, [1, 1.18, 1]);
    this.cyl(pos, 0.13, 0.16, 0.08, ironMat, 1.35, 8.33, -0.72);
    this.lanternGlow = this.glowSprite(pos, dot, 16757854, 0.62, 2.3, 1.35, 8.58, -0.55);
    this.lanternLight = new THREE.PointLight(16757854, 30, 11, 1.85);
    this.lanternLight.position.set(1.35, 8.58, -0.1);
    pos.add(this.lanternLight);
    this.cyl(pos, 0.035, 0.045, 4.7, std(7031334), 4.88, 7.5, -2.25);
    this.flag = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 1.12, 6, 1), std(16777215, { map: flagTexture(), side: THREE.DoubleSide }));
    this.flag.position.set(4.56, 8.85, -2.25);
    pos.add(this.flag);
    this.box(pos, 2.1, 0.15, 0.52, woodMid, 1.35, 4.5, -0.35);
    for (const lx of [0.6, 2.4]) {
      this.box(pos, 0.15, 0.58, 0.46, woodDark, lx - 0.15, 4.12, -0.35);
    }
    const drum = this.cyl(pos, 0.33, 0.28, 0.85, std(9067052), 2.83, 4.28, -0.95, [0, 0, Math.PI / 2], 18);
    drum.rotation.y = 0.25;
    for (const dx of [-0.52, 0.52]) {
      const skin = new THREE.Mesh(new THREE.CircleGeometry(0.3, 16), std(15260088));
      skin.position.set(2.83 + dx * 0.85 * Math.cos(0.25), 4.28, -0.95 - dx * 0.85 * Math.sin(0.25));
      skin.rotation.y = dx > 0 ? Math.PI / 2 - 0.25 : -Math.PI / 2 - 0.25;
      pos.add(skin);
    }
    this.cyl(pos, 0.13, 0.16, 0.85, std(10119732), 4.72, 6.9, -0.95);
    this.cyl(pos, 0.02, 0.02, 0.4, ironMat, 4.72, 7.5, -0.95);
    const bushMat = std(1988145);
    const bushMat2 = std(2780734);
    const bushDefs = [
      [0.85, 3.15, -0.4, 0.46],
      [5.3, 3.45, -1.6, 0.42],
      [6.15, 3.9, -2.6, 0.55],
      [8.4, 3.35, -1.7, 0.5],
      [7.85, 2.95, -0.5, 0.38],
      [5, 2.78, -1, 0.26]
    ];
    bushDefs.forEach(([bx, by, bz, br], i) => {
      this.ball(this.envGroup, br, i % 2 ? bushMat2 : bushMat, bx, by, bz, [1.25, 0.72, 0.95]);
      this.ball(this.envGroup, br * 0.62, i % 2 ? bushMat : bushMat2, bx + br * 0.7, by + br * 0.3, bz + 0.18, [1.15, 0.75, 0.9]);
    });
    const flowerMats = [std(15902659), std(16765286), std(16777215), std(15231634)];
    let fseed = 41;
    const frnd = () => {
      fseed = fseed * 16807 % 2147483647;
      return fseed / 2147483647;
    };
    for (const [bx, by, bz, br] of bushDefs) {
      for (let i = 0;i < 4; i++) {
        this.ball(this.envGroup, 0.06, flowerMats[Math.floor(frnd() * flowerMats.length)], bx + (frnd() - 0.5) * br * 2, by + br * (0.35 + frnd() * 0.4), bz + br * 0.75);
      }
    }
    this.cyl(this.fgGroup, 0.34, 0.26, 0.5, std(10506797), 0.95, 0.62, 1.7);
    for (let i = 0;i < 7; i++) {
      const a = i / 7 * Math.PI * 2;
      this.leaf(this.fgGroup, 0.85, 0.16, i % 2 ? 2783812 : 2056758, 0.95, 0.88, 1.7, 0.7 + Math.sin(a) * 0.35, a);
    }
    const banana = new THREE.Group;
    banana.position.set(-0.15, 12.75, 2.4);
    this.fgGroup.add(banana);
    const bananaDefs = [
      [3.4, 0.55, 0.5],
      [3.8, 0.62, 0.12],
      [3.3, 0.5, -0.3],
      [2.7, 0.46, -0.72],
      [2.9, 0.48, 0.92]
    ];
    bananaDefs.forEach(([len, wid, rot], i) => {
      this.leaf(banana, len, wid, i % 2 ? 1924148 : 2453054, 0, 0, i * 0.12, rot, -0.18);
    });
    this.swayNodes.push({ obj: banana, amp: 0.016, period: 7.5, phase: 0, baseRotZ: 0 });
    const flyCount = 20;
    this.fireflyBase = new Float32Array(flyCount * 3);
    this.fireflySeed = new Float32Array(flyCount);
    const flyPos = new Float32Array(flyCount * 3);
    for (let i = 0;i < flyCount; i++) {
      this.fireflyBase[i * 3] = Math.random() * 9;
      this.fireflyBase[i * 3 + 1] = 0.7 + Math.random() * 9.5;
      this.fireflyBase[i * 3 + 2] = -2.5 + Math.random() * 3.5;
      this.fireflySeed[i] = Math.random() * Math.PI * 2;
      flyPos.set(this.fireflyBase.subarray(i * 3, i * 3 + 3), i * 3);
    }
    const flyGeo = new THREE.BufferGeometry;
    flyGeo.setAttribute("position", new THREE.BufferAttribute(flyPos, 3));
    this.fireflies = new THREE.Points(flyGeo, new THREE.PointsMaterial({
      map: dot,
      color: 16767370,
      size: 0.11,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true
    }));
    this.fireflies.renderOrder = 25;
    this.scene.add(this.fireflies);
    this.judgeGlow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: dot,
      color: 3716863,
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    }));
    this.judgeGlow.renderOrder = 5;
    this.scene.add(this.judgeGlow);
    this.judge = this.spritePlane(this.assets.judgeFaces.sambut);
    this.judge.renderOrder = 6;
    this.scene.add(this.judge);
    for (let sprite = 0;sprite < 4; sprite++) {
      const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, depthTest: false }));
      shadow.renderOrder = 7;
      const kursi = this.spritePlane(this.assets.kursi, true);
      kursi.renderOrder = 8;
      kursi.visible = false;
      const plane = this.spritePlane(this.assets.duduk[sprite] ?? "", true);
      plane.renderOrder = 10 + sprite;
      plane.frustumCulled = false;
      this.scene.add(shadow, kursi, plane);
      const geom = targetGeom({
        key: "",
        sprite,
        right: SEAT_SLOTS[sprite] ?? 2,
        phase: "sitting",
        transitionMs: 0,
        walking: false,
        frame: 0,
        jumping: false,
        talking: false
      }, this.viewW);
      this.wargaNodes.push({
        plane,
        shadow,
        kursi,
        geom,
        from: geom,
        to: geom,
        animStart: 0,
        animDur: 0,
        jumpStart: 0,
        wasJumping: false,
        src: this.assets.duduk[sprite] ?? ""
      });
    }
    const vignette = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({
      map: vignetteTexture(),
      transparent: true,
      depthWrite: false
    }));
    vignette.renderOrder = 40;
    this.place(vignette, 4.5, 8, 3.2, 9.2, 16.4);
    this.scene.add(vignette);
  }
  frame() {
    const now = performance.now();
    const t = (now - this.startTime) / 1000;
    const calm = this.reducedMotion ? 0.25 : 1;
    for (const node of this.swayNodes) {
      const gust = Math.sin(t / node.period * Math.PI * 2 + node.phase) * 0.65 + Math.sin(t / (node.period * 0.37) * Math.PI * 2 + node.phase * 2) * 0.35;
      node.obj.rotation.z = node.baseRotZ + gust * node.amp * calm;
    }
    for (const cloud of this.clouds) {
      cloud.obj.position.x += cloud.speed * 0.016 * calm;
      if (cloud.obj.position.x > 11.5)
        cloud.obj.position.x = -2.5;
    }
    if (this.flag) {
      this.flag.rotation.y = Math.sin(t * 1.7) * 0.22 * calm;
      this.flag.rotation.z = Math.sin(t * 1.15) * 0.045 * calm;
    }
    const flicker = 1 + (Math.sin(t * 2.3) * 0.014 + Math.sin(t * 5.7) * 0.007) * calm;
    if (this.lanternLight)
      this.lanternLight.intensity = 30 * flicker;
    if (this.lanternGlow) {
      this.lanternGlow.material.opacity = 0.62 * flicker;
    }
    if (this.lampGlow) {
      this.lampGlow.material.opacity = 0.55 * (1 + Math.sin(t * 1.9) * 0.018 * calm);
    }
    if (this.moonGlow) {
      this.moonGlow.material.opacity = 0.48 + Math.sin(t * 0.5) * 0.04 * calm;
    }
    this.stars.material.opacity = 0.68 + Math.sin(t * 0.6) * 0.07 * calm;
    {
      const pos = this.fireflies.geometry.getAttribute("position");
      const arr = pos.array;
      for (let i = 0;i < this.fireflySeed.length; i++) {
        const seed = this.fireflySeed[i] ?? 0;
        arr[i * 3] = (this.fireflyBase[i * 3] ?? 0) + Math.sin(t * 0.24 + seed) * 0.34 * calm;
        arr[i * 3 + 1] = (this.fireflyBase[i * 3 + 1] ?? 0) + Math.sin(t * 0.37 + seed * 1.7) * 0.26 * calm;
        arr[i * 3 + 2] = this.fireflyBase[i * 3 + 2] ?? 0;
      }
      pos.needsUpdate = true;
      this.fireflies.material.opacity = 0.68 + Math.sin(t * 0.8) * 0.09 * calm;
    }
    const state = this.state;
    {
      const target = state ? Math.min(1, Math.max(0, state.voiceLevel())) : 0;
      const k = target > this.voiceLevelSmooth ? 0.5 : 0.22;
      this.voiceLevelSmooth += (target - this.voiceLevelSmooth) * k;
    }
    {
      const talking = state?.judgeTalking ?? false;
      const face = state?.face ?? "sambut";
      const src = this.assets.judgeFaces[face];
      const tex = this.textures.get(src);
      if (tex && this.judge.material.map !== tex) {
        const firstMap = !this.judge.material.map;
        this.judge.material.map = tex;
        if (firstMap)
          this.judge.material.needsUpdate = true;
      }
      const level = this.voiceLevelSmooth;
      const period = talking ? 0.95 : 3.6;
      const amp = (talking ? 1 + level * 0.5 : 0.8) * calm;
      const rotDeg = Math.sin(t / period * Math.PI * 2) * amp;
      const bob = (0.5 + 0.5 * Math.sin(t / period * Math.PI * 2 - Math.PI / 2)) * (talking ? 0.03 + level * 0.035 : 0.02) * calm;
      const breath = 1 + Math.sin(t * 1.45) * 0.006 * calm;
      const aspect = this.aspects.get(src) ?? 520 / 486;
      const w = JUDGE_H * aspect;
      const cx = 4.5 + (JUDGE_LEFT_PCT / 100 - 0.5) * this.viewW + w / 2;
      const z = -1.15;
      const s = this.scaleAt(z);
      this.judge.position.set(4.5 + (cx - 4.5) * s, 8 + (JUDGE_BOTTOM_Y + bob - 8) * s, z);
      this.judge.scale.set(w * s * (2 - breath) ** 0.4, JUDGE_H * s * breath, 1);
      this.judge.rotation.z = THREE.MathUtils.degToRad(rotDeg);
      this.judge.rotation.y = Math.sin(t * (talking ? 0.9 : 0.32)) * (talking ? 0.06 : 0.04) * calm;
      this.judge.rotation.x = talking ? Math.sin(t * 2.1) * 0.03 * (0.4 + level) * calm : 0;
      const gs = this.scaleAt(z - 0.25);
      this.judgeGlow.position.set(4.5 + (cx - 4.5) * gs, 8 + (JUDGE_BOTTOM_Y + JUDGE_H * 0.58 + bob - 8) * gs, z - 0.25);
      this.judgeGlow.scale.set(2.8 * gs, 2.8 * gs, 1);
      this.judgeGlow.material.opacity = (talking ? 0.5 : 0.38) + Math.sin(t * 1.6) * 0.06 * calm;
    }
    if (state) {
      state.warga.forEach((w, idx) => {
        const node = this.wargaNodes[idx];
        if (!node)
          return;
        const to = targetGeom(w, this.viewW);
        const changed = Math.abs(to.right - node.to.right) > 0.01 || Math.abs(to.bottom - node.to.bottom) > 0.001 || Math.abs(to.boxW - node.to.boxW) > 0.001 || Math.abs(to.boxH - node.to.boxH) > 0.001;
        if (changed) {
          node.from = { ...node.geom };
          node.to = to;
          node.animStart = now;
          node.animDur = w.transitionMs > 0 ? w.transitionMs : 0;
        }
        const k = node.animDur > 0 ? Math.min(1, (now - node.animStart) / node.animDur) : 1;
        node.geom = {
          right: THREE.MathUtils.lerp(node.from.right, node.to.right, k),
          bottom: THREE.MathUtils.lerp(node.from.bottom, node.to.bottom, k),
          boxW: THREE.MathUtils.lerp(node.from.boxW, node.to.boxW, k),
          boxH: THREE.MathUtils.lerp(node.from.boxH, node.to.boxH, k)
        };
        const g = node.geom;
        const sitting = w.phase === "sitting";
        const front = w.phase === "front";
        const src = sitting ? this.assets.duduk[w.sprite] ?? "" : w.walking ? this.assets.walk[w.sprite]?.[w.frame] ?? this.assets.walk[w.sprite]?.[0] ?? "" : this.assets.walk[w.sprite]?.[1] ?? this.assets.duduk[w.sprite] ?? "";
        if (src !== node.src) {
          node.src = src;
          const tex = this.textures.get(src);
          if (tex) {
            const firstMap = !node.plane.material.map;
            node.plane.material.map = tex;
            if (firstMap)
              node.plane.material.needsUpdate = true;
          } else {
            this.loadTexture(src).then((loaded) => {
              if (node.src === src) {
                const firstMap = !node.plane.material.map;
                node.plane.material.map = loaded;
                if (firstMap)
                  node.plane.material.needsUpdate = true;
              }
            }).catch(() => {
              return;
            });
          }
        }
        const aspect = this.aspects.get(src) ?? 0.47;
        const rect = containRect(g.boxW, g.boxH, aspect);
        const boxCx = 4.5 + (1 - g.right / 100 - g.boxW / this.viewW / 2 - 0.5) * this.viewW;
        const z = front || w.phase === "leaving" ? 0.85 : -0.55 - idx * 0.06;
        const s = this.scaleAt(z);
        let rotDeg = 0;
        let bob = 0;
        const breathPh = t * (1.25 + idx * 0.14) + idx * 1.9;
        let breath = 1 + Math.sin(breathPh) * 0.007 * calm;
        let leanX = 0;
        if (w.jumping && !node.wasJumping)
          node.jumpStart = now;
        node.wasJumping = w.jumping;
        if (w.jumping) {
          const jt = (now - node.jumpStart) / 1000;
          bob = Math.abs(Math.sin(jt / 0.55 * Math.PI)) * 0.62 * calm;
          rotDeg = Math.sin(jt / 0.55 * Math.PI * 2) * 1.6 * calm;
          breath = 1;
        } else if (w.talking) {
          const level = this.voiceLevelSmooth;
          rotDeg = Math.sin(t * 3.4 + idx) * (0.5 + level * 0.6) * calm;
          bob = (0.5 + 0.5 * Math.sin(t * 6.8 + idx - Math.PI / 2)) * (0.018 + level * 0.045) * calm;
          leanX = 0.02 * (0.4 + level) * calm;
        } else if (w.walking) {
          const step = t * 10.47 + idx * 2;
          rotDeg = Math.sin(step) * 0.9 * calm;
          bob = Math.abs(Math.sin(step)) * 0.05 * calm;
          breath = 1 + Math.sin(breathPh) * 0.004 * calm;
        } else if (sitting || w.phase === "returning") {
          const dur = 3.4 + idx * 0.45;
          const ph = (t - idx * 0.7) / dur * Math.PI * 2;
          rotDeg = Math.sin(ph) * 0.8 * calm;
          bob = (0.5 + 0.5 * Math.sin(ph - Math.PI / 2)) * 0.018 * calm;
        } else {
          const ph = t / 2.8 * Math.PI * 2 + idx * 1.3;
          rotDeg = Math.sin(ph) * 0.9 * calm;
          bob = (0.5 + 0.5 * Math.sin(ph - Math.PI / 2)) * 0.025 * calm;
        }
        node.plane.position.set(4.5 + (boxCx - 4.5) * s, 8 + (g.bottom + bob - 8) * s, z);
        node.plane.scale.set(rect.w * s * (2 - breath) ** 0.4, rect.h * s * breath, 1);
        node.plane.rotation.z = THREE.MathUtils.degToRad(rotDeg);
        node.plane.rotation.y = Math.sin(t * 0.4 + idx * 1.9) * 0.04 * calm;
        node.plane.rotation.x = leanX;
        node.plane.renderOrder = front || w.phase === "leaving" ? 20 : 10 + (3 - idx);
        const shZ = z - 0.08;
        const shS = this.scaleAt(shZ);
        const shW = rect.w * 1.25 * (1 - Math.min(0.35, bob * 0.4));
        node.shadow.position.set(4.5 + (boxCx - 4.5) * shS, 8 + (g.bottom + 0.03 - 8) * shS, shZ);
        node.shadow.scale.set(shW * shS, 0.34 * shS, 1);
        node.shadow.material.opacity = front ? 0.95 : 0.8;
        node.kursi.visible = !sitting;
        if (!sitting) {
          const seatRight = (SEAT_SLOTS[w.sprite] ?? 2) + 2;
          const kursiW = this.viewW * 0.09;
          const kursiH = kursiW / (286 / 400);
          const kursiCx = 4.5 + (1 - seatRight / 100 - 0.045 - 0.5) * this.viewW;
          const kz = -0.62 - idx * 0.06;
          const ks = this.scaleAt(kz);
          node.kursi.position.set(4.5 + (kursiCx - 4.5) * ks, 8 + (16 * 0.23 - 8) * ks, kz);
          node.kursi.scale.set(kursiW * ks, kursiH * ks, 1);
        }
      });
    }
    this.renderer.render(this.scene, this.camera);
  }
}

window.Stage3D=Stage3D;
})();
