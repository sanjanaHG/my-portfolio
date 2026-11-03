import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { Mail, ArrowRight, Upload, Sparkles } from 'lucide-react';

const getTilePitch = (width) => Math.min(5.2, Math.max(3.0, width / 230));
const DUST_RATIO = 0.04;
const ATLAS_W = 1024;
const ATLAS_H = 640;
const ATLAS_TILE = 56;

// WebGL2 Vertex Shader
const VERTEX_SHADER = `#version 300 es
precision highp float;

in vec2 aHome;   // 0..1 inside anchor rect
in vec3 aAir;    // x,y 0..1 over canvas, z = depth
in vec4 aInfo;   // brightness, delay, duration, phase
in vec3 aCell;   // atlas window origin (uv), kind (0 tile, 1 dust)

uniform vec2 uRes;       // canvas CSS px
uniform vec4 uRect;      // anchor x, y, w, h in canvas CSS px
uniform float uCell;     // tile pitch, CSS px
uniform float uDpr;
uniform float uTime;     // elapsed seconds
uniform float uReveal;   // seconds since play
uniform float uScatter;  // 0 = face, 1 = scatter into air
uniform vec2 uMouse;     // mouse coordinates

out vec2 vCell;
out float vBright;
out float vLand;
out float vAlpha;
out float vPhase;
out float vMouseDist;

float inOut(float t) {
  return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
}

void main() {
  float bright = aInfo.x;
  float delay  = aInfo.y;
  float dur    = aInfo.z;
  float phase  = aInfo.w;
  float depth  = aAir.z;
  bool dust    = aCell.z > 0.5;

  // Ambient floating drift
  vec2 drift = vec2(sin(uTime * 0.31 + phase * 6.283), cos(uTime * 0.23 + phase * 9.1))
             * (6.0 + 18.0 * (1.0 - depth));
  vec2 air  = aAir.xy * uRes + drift;
  vec2 home = uRect.xy + aHome * uRect.zw;

  // Reveal transition
  float appear = smoothstep(0.0, 0.8, uReveal - delay * 0.35);
  float fly    = dust ? 0.0 : clamp((uReveal - delay) / dur, 0.0, 1.0);
  float e      = inOut(fly);

  // Scatter on scroll
  float q = clamp(uScatter * 1.7 - phase * 0.7, 0.0, 1.0);
  q = q * q;

  float k = e * (1.0 - q);
  vec2 pos = mix(air, home, k);

  // Curved gathering path
  vec2 d = home - air;
  pos += vec2(-d.y, d.x) * 0.16 * sin(3.14159 * k) * (phase - 0.5);

  float land  = smoothstep(0.55, 1.0, k);

  // Gentle pointer interaction: Keeps face features intact without tearing black holes
  vec2 m = pos - uMouse;
  float ml = length(m);
  float pushAmount = mix(14.0, 2.5, land); // Subtle 2.5px micro-deflection on settled facial features
  pos += (ml > 0.001 ? m / ml : vec2(0.0)) * smoothstep(85.0, 0.0, ml) * pushAmount;

  float speck = mix(2.2, 0.9, depth);
  float tile  = uCell * (0.28 + 0.68 * bright);
  float size  = mix(speck, tile, land);

  float dustA = dust ? mix(0.50, 0.18, smoothstep(2.0, 4.0, uReveal)) : 1.0;
  vAlpha  = appear * mix(0.25 + 0.55 * (1.0 - depth), 1.0, land) * dustA;
  vBright = bright;
  vLand   = land;
  vCell   = aCell.xy;
  vPhase  = phase;
  vMouseDist = ml;

  vec2 clip = pos / uRes * 2.0 - 1.0;
  gl_Position  = vec4(clip.x, -clip.y, 0.0, 1.0);
  gl_PointSize = max(size * uDpr, 1.0);
}
`;

// WebGL2 Fragment Shader - Guaranteed Pure Silver-Platinum Tone + Cursor Shimmer
const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform sampler2D uAtlas;
uniform vec2 uWin;
uniform float uTime;

in vec2 vCell;
in float vBright;
in float vLand;
in float vAlpha;
in float vPhase;
in float vMouseDist;
out vec4 outColor;

void main() {
  // Pure monochrome silver / diamond sheen
  vec3 baseColor = vec3(0.94, 0.97, 1.0);
  float twinkle = 0.93 + 0.07 * sin(uTime * 1.8 + vPhase * 47.0);
  
  // Interactive cursor gleam: highlights particles gently when cursor hovers nearby
  float cursorHighlight = smoothstep(110.0, 0.0, vMouseDist) * 0.22;
  vec3 silver = baseColor * (0.14 + 0.86 * vBright + cursorHighlight) * twinkle;

  vec3 speck = vec3(0.96, 0.98, 1.0);
  vec3 rgb = mix(speck, silver, vLand);
  outColor = vec4(rgb * vAlpha, vAlpha);
}
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader) || 'Shader compilation failed');
  }
  return shader;
}

function generateAtlas() {
  const canvas = document.createElement('canvas');
  canvas.width = ATLAS_W;
  canvas.height = ATLAS_H;
  const ctx = canvas.getContext('2d');
  
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, ATLAS_W, ATLAS_H);

  return canvas;
}

function smoothstepHelper(min, max, val) {
  const t = Math.min(1, Math.max(0, (val - min) / (max - min)));
  return t * t * (3 - 2 * t);
}

function sampleParticles(img, targetWidth, heightRatio) {
  const pitch = getTilePitch(targetWidth);
  const cols = Math.max(20, Math.round(targetWidth / pitch));
  const rows = Math.round(cols * img.naturalHeight / img.naturalWidth);
  
  const canvas = document.createElement('canvas');
  canvas.width = cols;
  canvas.height = rows;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, cols, rows);
  
  const imgData = ctx.getImageData(0, 0, cols, rows).data;
  const homes = [];
  const airs = [];
  const infos = [];
  const cells = [];
  
  const pW = ATLAS_TILE / ATLAS_W;
  const pH = ATLAS_TILE / ATLAS_H;
  let maxSettle = 0;

  const addParticle = (x, y, bright, isDust) => {
    homes.push(x, y);
    airs.push(Math.random() * 1.2 - 0.1, Math.random() * 1.2 - 0.1, Math.random());
    
    const delay = 0.35 + Math.random() * 1.0 + y * 0.45;
    const dur = 1.35 + Math.random() * 0.55;
    if (!isDust) maxSettle = Math.max(maxSettle, delay + dur);

    infos.push(bright, delay, dur, Math.random());
    cells.push(Math.random() * (1 - pW), Math.random() * (1 - pH), isDust ? 1.0 : 0.0);
  };

  const lums = new Float32Array(cols * rows);
  const alphas = new Float32Array(cols * rows);

  for (let i = 0; i < cols * rows; i++) {
    const idx = i * 4;
    const r = imgData[idx];
    const g = imgData[idx + 1];
    const b = imgData[idx + 2];
    const a = imgData[idx + 3] / 255;
    alphas[i] = a;
    lums[i] = ((0.2126 * r + 0.7152 * g + 0.0722 * b) / 255);
  }

  const validLums = [];
  for (let i = 0; i < cols * rows; i++) {
    if (alphas[i] > 0.25) validLums.push(lums[i]);
  }
  validLums.sort((a, b) => a - b);
  const minLum = validLums[Math.floor(validLums.length * 0.05)] || 0.05;
  const maxLum = validLums[Math.floor(validLums.length * 0.95)] || 0.95;
  const maxRow = Math.min(rows, Math.ceil(rows * heightRatio));

  for (let r = 0; r < maxRow; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c;
      const alphaVal = alphas[idx];
      
      if (alphaVal < 0.25) continue;

      let val = lums[idx];
      if (val < 0.15) {
        val = 0.18 + val * 0.4;
      }

      const normalized = Math.min(1, Math.max(0, (val - minLum) / (maxLum - minLum)));
      const bright = 0.25 * normalized + 0.75 * smoothstepHelper(0.08, 0.55, normalized);
      addParticle((c + 0.5) / cols, (r + 0.5) / rows, bright, false);
    }
  }

  const dustCount = Math.round((homes.length / 2) * DUST_RATIO);
  for (let i = 0; i < dustCount; i++) {
    addParticle(0.5, 0.5, 0.35, true);
  }

  return {
    settle: maxSettle,
    cell: pitch,
    count: homes.length / 2,
    home: new Float32Array(homes),
    air: new Float32Array(airs),
    info: new Float32Array(infos),
    cellAttr: new Float32Array(cells)
  };
}

const ParticlePortrait = ({ imageSrc, anchorRef, play }) => {
  const canvasRef = useRef(null);
  const startTimeRef = useRef(null);

  useEffect(() => {
    if (play && startTimeRef.current === null) {
      startTimeRef.current = performance.now() / 1000;
    }
  }, [play]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const anchor = anchorRef.current;
    if (!canvas || !anchor) return;

    const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) {
      anchor.style.visibility = 'visible';
      canvas.style.display = 'none';
      return;
    }

    let disposed = false;
    let animId = null;
    let particleCount = 0;
    let currentPitch = 5.2;
    let lastWidth = -1;
    let imgData = null;
    const originTime = performance.now() / 1000;

    let program;
    try {
      program = gl.createProgram();
      gl.attachShader(program, compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER));
      gl.attachShader(program, compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(program) || 'Program link failed');
      }
    } catch (err) {
      console.warn('WebGL init error', err);
      anchor.style.visibility = 'visible';
      canvas.style.display = 'none';
      return;
    }

    gl.useProgram(program);
    const getUniform = (name) => gl.getUniformLocation(program, name);
    const uniforms = {
      res: getUniform('uRes'),
      rect: getUniform('uRect'),
      cell: getUniform('uCell'),
      dpr: getUniform('uDpr'),
      time: getUniform('uTime'),
      reveal: getUniform('uReveal'),
      scatter: getUniform('uScatter'),
      mouse: getUniform('uMouse'),
      atlas: getUniform('uAtlas'),
      win: getUniform('uWin')
    };

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);

    const buffers = ['aHome', 'aAir', 'aInfo', 'aCell'].map((name, idx) => {
      const buffer = gl.createBuffer();
      const loc = gl.getAttribLocation(program, name);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, [2, 3, 4, 3][idx], gl.FLOAT, false, 0, 0);
      return buffer;
    });

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.uniform2f(uniforms.win, ATLAS_TILE / ATLAS_W, ATLAS_TILE / ATLAS_H);

    const rebuildBuffers = () => {
      const aRect = anchor.getBoundingClientRect();
      const w = aRect.width;
      if (!imgData || w < 10 || Math.abs(w - lastWidth) < 1) return;
      lastWidth = w;

      const cRect = canvas.getBoundingClientRect();
      const heightRatio = Math.max(0, Math.min(1, (cRect.bottom - aRect.top) / aRect.height));
      const res = sampleParticles(imgData, w, heightRatio);

      particleCount = res.count;
      currentPitch = res.cell;

      [res.home, res.air, res.info, res.cellAttr].forEach((data, idx) => {
        gl.bindBuffer(gl.ARRAY_BUFFER, buffers[idx]);
        gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      });
    };

    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    const onPointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = e.clientX - rect.left;
      mouse.ty = e.clientY - rect.top;
      if (mouse.x < -999) {
        mouse.x = mouse.tx;
        mouse.y = mouse.ty;
      }
    };
    const onPointerLeave = () => {
      mouse.tx = -9999;
      mouse.ty = -9999;
    };

    const render = () => {
      if (disposed) return;
      if (!particleCount || startTimeRef.current === null) {
        gl.clear(gl.COLOR_BUFFER_BIT);
        animId = requestAnimationFrame(render);
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cRect = canvas.getBoundingClientRect();
      const wPx = Math.round(cRect.width * dpr);
      const hPx = Math.round(cRect.height * dpr);

      if (canvas.width !== wPx || canvas.height !== hPx) {
        canvas.width = wPx;
        canvas.height = hPx;
      }
      rebuildBuffers();

      const aRect = anchor.getBoundingClientRect();
      const now = performance.now() / 1000;
      const scatter = Math.min(1, Math.max(0, -cRect.top / (cRect.height * 0.7)));

      mouse.x += (mouse.tx - mouse.x) * 0.18;
      mouse.y += (mouse.ty - mouse.y) * 0.18;

      gl.viewport(0, 0, wPx, hPx);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.uniform2f(uniforms.res, cRect.width, cRect.height);
      gl.uniform4f(uniforms.rect, aRect.left - cRect.left, aRect.top - cRect.top, aRect.width, aRect.height);
      gl.uniform1f(uniforms.cell, currentPitch);
      gl.uniform1f(uniforms.dpr, dpr);
      gl.uniform1f(uniforms.time, now - originTime);
      gl.uniform1f(uniforms.reveal, now - startTimeRef.current);
      gl.uniform1f(uniforms.scatter, scatter);
      gl.uniform2f(uniforms.mouse, mouse.x, mouse.y);

      gl.drawArrays(gl.POINTS, 0, particleCount);
      animId = requestAnimationFrame(render);
    };

    const img = new Image();
    img.src = imageSrc;
    img.onload = () => {
      if (disposed) return;
      imgData = img;

      const texture = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, generateAtlas());
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.uniform1i(uniforms.atlas, 0);

      rebuildBuffers();
      animId = requestAnimationFrame(render);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    return () => {
      disposed = true;
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      buffers.forEach(b => gl.deleteBuffer(b));
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
    };
  }, [imageSrc, anchorRef, play]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-10"
      aria-hidden="true"
    />
  );
};

// Main Particle Hero Component with Symmetric Spacing & Protected Face Geometry
export default function ParticleHero({ onExploreProjects, onOpenConnect }) {
  const [particlePlay, setParticlePlay] = useState(false);
  const [imageSrc, setImageSrc] = useState('/sanjana.png');

  const sectionRef = useRef(null);
  const leftWordRef = useRef(null);
  const rightWordRef = useRef(null);
  const anchorImgRef = useRef(null);
  const subtitleLeftRef = useRef(null);
  const contactRightRef = useRef(null);
  const fileInputRef = useRef(null);
  const dotRef = useRef(null);
  const centerTitleRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImageSrc(url);
    }
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const dot = dotRef.current;
      const leftEl = leftWordRef.current;
      const rightEl = rightWordRef.current;
      const centerTitle = centerTitleRef.current;
      const subLeft = subtitleLeftRef.current;
      const subRight = contactRightRef.current;

      const TARGET_WORD = 'PORTFOLIO';
      const INITIAL_WORD = 'SANJANA';

      if (leftEl) leftEl.textContent = 'SANJ';
      if (rightEl) rightEl.textContent = 'ANA';

      const isMobile = window.innerWidth < 768;
      const liftY = isMobile ? -window.innerHeight * 0.22 : -window.innerHeight * 0.25;
      const splitOffset = isMobile ? window.innerWidth * 0.22 : Math.min(window.innerWidth * 0.22, 260);

      // Initial positions
      gsap.set(centerTitle, { opacity: 0, scale: 0.9 });
      gsap.set([leftEl, rightEl], { x: 0, y: 0 });
      gsap.set([subLeft, subRight], { opacity: 0, y: 40 });
      gsap.set(dot, { opacity: 0, y: -260, scale: 1 });

      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = 'auto';
        }
      });

      // 1. Glowing Dot drops and bounces (0.0s - 0.9s)
      tl.set(dot, { opacity: 1, y: -260 }, 0)
        .to(dot, { y: 0, duration: 0.42, ease: 'power2.in' }, 0)
        .to(dot, { scaleX: 1.4, scaleY: 0.6, duration: 0.08 }, 0.42)
        .to(dot, { y: -45, scaleX: 1, scaleY: 1, duration: 0.2, ease: 'power1.out' }, 0.50)
        .to(dot, { y: 0, duration: 0.2, ease: 'power2.in' }, 0.70)
        .to(dot, { scaleX: 1.2, scaleY: 0.8, duration: 0.06 }, 0.90)
        .to(dot, { scaleX: 1, scaleY: 1, duration: 0.12 }, 0.96);

      // 2. "SANJANA" tumbles in (0.95s - 1.55s)
      tl.to(centerTitle, {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        ease: 'power3.out'
      }, 0.95)
      .to(dot, {
        opacity: 0,
        scale: 0,
        duration: 0.25
      }, 1.15);

      // 3. Smooth Kinetic Morph: "SANJANA" to "PORTFOLIO" (1.55s - 2.85s)
      const morphProgress = { p: 0 };
      tl.to(morphProgress, {
        p: 1,
        duration: 1.25,
        ease: 'power2.inOut',
        onUpdate: () => {
          const step = Math.round(morphProgress.p * TARGET_WORD.length);
          const currentStr = TARGET_WORD.split('').map((char, idx) => {
            if (idx < step) return TARGET_WORD[idx];
            if (idx < INITIAL_WORD.length) return INITIAL_WORD[idx];
            return '';
          }).join('');

          if (leftEl) leftEl.textContent = currentStr.slice(0, 4);
          if (rightEl) rightEl.textContent = currentStr.slice(4);
        }
      }, '+=0.2');

      // 4. Split symmetrically left & right and Lift Up (2.85s - 4.25s)
      tl.to([leftEl, rightEl], {
        y: liftY,
        duration: 1.4,
        ease: 'power3.inOut'
      }, '+=0.1')
      .to(leftEl, {
        x: -splitOffset,
        duration: 1.4,
        ease: 'power3.out'
      }, '<')
      .to(rightEl, {
        x: splitOffset,
        duration: 1.4,
        ease: 'power3.out'
      }, '<')
      .call(() => setParticlePlay(true), null, '-=1.0')
      .to([subLeft, subRight], {
        y: 0,
        opacity: 1,
        duration: 1.0,
        stagger: 0.15,
        ease: 'power3.out'
      }, '-=0.7');

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden select-none"
      style={{
        background: 'radial-gradient(circle at 50% 45%, #18181b 0%, #08080a 55%, #000000 100%)'
      }}
    >
      {/* Background texture */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:28px_28px] opacity-40 pointer-events-none" />
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px] pointer-events-none" />

      {/* Floating Change Photo Button */}
      <div className="absolute bottom-6 right-6 z-40">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleImageUpload}
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-xs px-4 py-2 rounded-full transition-all opacity-70 hover:opacity-100 shadow-lg cursor-pointer"
          title="Upload custom photo"
        >
          <Upload size={14} />
          <span>Change Photo</span>
        </button>
      </div>

      {/* Center Anchor Image (Symmetrically centered) */}
      <div className="absolute inset-x-0 top-[16vh] md:top-[12vh] z-10 flex flex-col items-center pointer-events-none">
        <img
          ref={anchorImgRef}
          src={imageSrc}
          alt="Portrait Anchor"
          className="invisible w-auto max-w-none h-[54vh] md:h-[64vh] object-contain"
        />
      </div>

      {/* WebGL Particle Portrait Canvas */}
      <ParticlePortrait
        imageSrc={imageSrc}
        anchorRef={anchorImgRef}
        play={particlePlay}
      />

      {/* Glowing Bouncing Dot */}
      <div
        ref={dotRef}
        className="absolute w-5 h-5 md:w-8 md:h-8 rounded-full bg-white shadow-[0_0_30px_rgba(255,255,255,0.9)] z-30 pointer-events-none"
      />

      {/* Symmetrically split title container with balanced typography */}
      <div
        ref={centerTitleRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none w-full max-w-7xl flex items-center justify-center px-4"
      >
        <div className="flex items-baseline text-[10vw] sm:text-[11vw] md:text-[7.5rem] lg:text-[9.5rem] font-black tracking-tighter drop-shadow-[0_25px_60px_rgba(0,0,0,0.95)] leading-none uppercase select-none">
          <span
            ref={leftWordRef}
            className="inline-block transform-gpu text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-200 to-zinc-600"
          >
            SANJ
          </span>
          <span
            ref={rightWordRef}
            className="inline-block transform-gpu text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-200 to-zinc-600 ml-1"
          >
            ANA
          </span>
        </div>
      </div>

      {/* Subtitles & Actions cleanly spaced at bottom */}
      <div className="absolute bottom-6 md:bottom-8 inset-x-0 z-30 max-w-6xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4 pointer-events-auto">
        <div
          ref={subtitleLeftRef}
          className="text-center sm:text-left bg-black/60 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/10"
        >
          <div className="text-xs font-mono uppercase tracking-widest text-teal-400 mb-1 flex items-center gap-2 justify-center sm:justify-start">
            <Sparkles size={14} />
            <span>AI & Data Science Engineer</span>
          </div>
          <div className="text-lg md:text-xl font-bold text-white flex items-center gap-2 justify-center sm:justify-start">
            Sanjana H G
            <span className="hidden md:inline-block w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
          </div>
          <p className="text-xs md:text-sm text-zinc-400 font-light mt-0.5">
            RNSIT • B.E. in Artificial Intelligence & Data Science (CGPA: 8.6/10)
          </p>
        </div>

        <div ref={contactRightRef} className="flex items-center gap-3">
          <button
            onClick={onExploreProjects}
            className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-bold hover:bg-zinc-200 transition-all text-sm group cursor-pointer shadow-lg"
          >
            <span>Explore Projects</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={onOpenConnect}
            className="flex items-center gap-2 border border-white/20 bg-black/70 hover:bg-white/10 backdrop-blur-md text-white px-6 py-3 rounded-full font-bold transition-all text-sm cursor-pointer shadow-lg"
          >
            <Mail size={16} />
            <span>Connect</span>
          </button>
        </div>
      </div>
    </section>
  );
}
