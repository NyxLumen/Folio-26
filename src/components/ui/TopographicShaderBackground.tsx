import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uMouseInfluence;
  uniform float uCrimsonMode;
  uniform float uWhiteMode;
  uniform float uEatMode;
  uniform float uEatProgress;
  uniform sampler2D uTextTex;
  uniform vec4 uDarkBand0;
  uniform vec4 uDarkBand1;
  uniform vec4 uDarkBand2;
  uniform vec3 uDarkCurve0;
  uniform vec3 uDarkCurve1;
  uniform vec3 uDarkCurve2;

  varying vec2 vUv;

  // 3D Simplex Noise (Ashima Arts / Stefan Gustavson)
  vec4 permute(vec4 x) {
    return mod(((x * 34.0) + 1.0) * x, 289.0);
  }
  vec4 taylorInvSqrt(vec4 r) {
    return 1.79284291400159 - 0.85373472095314 * r;
  }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;

    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));

    float n_ = 1.0 / 7.0;
    vec3 ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  // Smooth 2-octave FBM for organic, sweeping topographic contours
  float fbm(vec3 p) {
    float v = 0.0;
    v += 0.72 * snoise(p);
    v += 0.28 * snoise(p * 2.05 + vec3(13.7, -7.3, 4.1));
    return v;
  }

  // Compute soft curved dark-row hover wipe anchored smoothly inside each row
  float evalDarkBand(vec2 uv, vec4 band, vec3 curve) {
    float span = band.y - band.x;
    if (span <= 0.001) return 0.0;
    float activeSpan = band.w - band.z;
    if (activeSpan <= 0.0005) return 0.0;

    float rowContain = smoothstep(band.x - 0.001, band.x + 0.001, uv.y)
                     * (1.0 - smoothstep(band.y - 0.001, band.y + 0.001, uv.y));

    float aspect = uResolution.x / max(uResolution.y, 1.0);
    float dx = (uv.x - curve.x) * aspect;
    float bow = exp(-dx * dx * 2.6);

    float botEdge = band.z + curve.z * bow;
    float topEdge = band.w + curve.y * bow;

    float fillMask = smoothstep(botEdge - 0.0025, botEdge + 0.0025, uv.y)
                   * (1.0 - smoothstep(topEdge - 0.0025, topEdge + 0.0025, uv.y));
    return fillMask * rowContain;
  }

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 st = (vUv - 0.5) * vec2(aspect, 1.0);

    // Cursor elevation & subtle coordinate warp
    vec2 mousePos = (uMouse - 0.5) * vec2(aspect, 1.0);
    vec2 toMouse = st - mousePos;
    float dist = length(toMouse);
    float mouseFalloff = exp(-dist * dist * 5.5) * uMouseInfluence;

    // Gentle radial push + elevation lift near cursor
    vec2 warpedSt = st + normalize(toMouse + vec2(0.0001)) * mouseFalloff * 0.04;

    // Slow organic drift in X/Y combined with 3D Z-morphing (zoomed-in monumental scale)
    float t = uTime * 0.065;
    vec3 noiseCoord = vec3(
      warpedSt * 0.65 + vec2(t * 0.3, -t * 0.2),
      t
    );

    float elevation = fbm(noiseCoord) + mouseFalloff * 0.25;

    float inBand0 = evalDarkBand(vUv, uDarkBand0, uDarkCurve0);
    float inBand1 = evalDarkBand(vUv, uDarkBand1, uDarkCurve1);
    float inBand2 = evalDarkBand(vUv, uDarkBand2, uDarkCurve2);
    float darkRowMask = clamp(inBand0 + inBand1 + inBand2, 0.0, 1.0);

    float effCrimson = mix(uCrimsonMode, 0.0, darkRowMask);
    float effWhite = mix(uWhiteMode, 0.0, darkRowMask);

    // Contour line extraction using screen-space derivatives (fwidth)
    float levels = 5.5;
    float scaled = elevation * levels;

    float lineBoost = mix(1.0, 1.35, effCrimson);
    float df = max(fwidth(scaled), 0.0001);
    float minorDist = abs(fract(scaled - 0.5) - 0.5) / df;
    float minorLine = 1.0 - smoothstep(0.0, 1.25 * lineBoost, minorDist);

    // Major contour every 4th elevation band
    float majorScaled = scaled * 0.25;
    float majorDf = max(fwidth(majorScaled), 0.0001);
    float majorDist = abs(fract(majorScaled - 0.5) - 0.5) / majorDf;
    float majorLine = 1.0 - smoothstep(0.0, 1.45 * lineBoost, majorDist);

    // Dark-mode Hero palette (#090909) vs Brighter & Bolder Crimson 2nd-page palette
    vec3 darkBg = vec3(0.0353, 0.0353, 0.0353);
    vec3 darkMinor = vec3(0.145, 0.145, 0.158);
    vec3 darkMajor = vec3(0.225, 0.225, 0.245);

    vec3 crimsonBg = vec3(0.76, 0.055, 0.175);
    vec3 crimsonMinor = vec3(0.22, 0.02, 0.055);
    vec3 crimsonMajor = vec3(0.045, 0.008, 0.014);

    vec3 whiteBg = vec3(0.956, 0.953, 0.937);
    vec3 whiteMinor = vec3(0.81, 0.805, 0.785);
    vec3 whiteMajor = vec3(0.62, 0.61, 0.59);

    vec3 baseBg = mix(darkBg, crimsonBg, effCrimson);
    vec3 baseMinor = mix(darkMinor, crimsonMinor, effCrimson);
    vec3 baseMajor = mix(darkMajor, crimsonMajor, effCrimson);

    vec3 bgColor = mix(baseBg, whiteBg, effWhite);
    vec3 minorColor = mix(baseMinor, whiteMinor, effWhite);
    vec3 majorColor = mix(baseMajor, whiteMajor, effWhite);

    // Subtle elevation shading between contour bands
    vec3 darkOrCrimsonElev = mix(vec3(0.008, 0.008, 0.01), vec3(-0.045, -0.005, -0.01), effCrimson);
    vec3 elevTint = mix(darkOrCrimsonElev, vec3(-0.015, -0.015, -0.018), effWhite);
    vec3 shadedBg = bgColor + elevTint * smoothstep(-0.6, 0.7, elevation);

    float lineAlphaBase = mix(0.75, 0.9, effCrimson);
    vec3 color = mix(shadedBg, minorColor, minorLine * mix(lineAlphaBase, 0.85, effWhite));
    color = mix(color, majorColor, majorLine * mix(mix(0.85, 1.0, effCrimson), 0.9, effWhite));

    // Soft outer vignette (no bottom gradient fade so contours reach full edge)
    float edgeVignette = smoothstep(1.35, 0.35, length(vUv - 0.5));
    color = mix(bgColor, color, edgeVignette);

    if (uEatMode > 0.5) {
      if (uEatProgress <= 0.001) {
        gl_FragColor = vec4(0.0);
        return;
      }

      float textAlpha = texture2D(uTextTex, vUv).a;
      if (uEatProgress >= 0.999) {
        gl_FragColor = vec4(mix(color, vec3(1.0), textAlpha), 1.0);
        return;
      }

      // Bottom-to-top disjoint island eat with stepped geological facets (no feather, no rim)
      vec2 aspectUv = vec2(vUv.x * aspect, vUv.y);
      float macro = fbm(vec3(aspectUv * 3.1, 2.7));
      float detail = snoise(vec3(aspectUv * 6.8 + vec2(macro * 0.65), 8.4));
      float rawIslands = clamp(0.5 + 0.36 * macro + 0.22 * detail, 0.0, 1.0);
      float terraced = floor(rawIslands * 14.0) / 14.0;
      float islands = mix(rawIslands, terraced, 0.45);

      float waveY = mix(-0.24, 1.26, uEatProgress);
      float eatMask = step(vUv.y, waveY + (islands - 0.5) * 0.46);

      if (eatMask < 0.5) {
        gl_FragColor = vec4(0.0);
        return;
      }

      gl_FragColor = vec4(mix(color, vec3(1.0), textAlpha), 1.0);
      return;
    }

    gl_FragColor = vec4(color, 1.0);
  }
`;

interface TopographicShaderBackgroundProps {
  id?: string;
  variant?: 'dark' | 'crimson' | 'obsidian-dissolve';
}

export default function TopographicShaderBackground({
  id = 'hero-topo-bg',
  variant = 'dark',
}: TopographicShaderBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const isDissolve = variant === 'obsidian-dissolve';

    const renderer = new THREE.WebGLRenderer({
      alpha: isDissolve,
      antialias: false,
      powerPreference: 'high-performance',
    });
    if (isDissolve) {
      renderer.setClearColor(0x000000, 0);
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    // Offscreen CanvasTexture for carving SKILLS directly inside captured obsidian islands
    let textCanvas: HTMLCanvasElement | null = null;
    let textTex: THREE.CanvasTexture | null = null;
    let fallbackTex: THREE.DataTexture | null = null;

    if (isDissolve) {
      textCanvas = document.createElement('canvas');
      textTex = new THREE.CanvasTexture(textCanvas);
      textTex.minFilter = THREE.LinearFilter;
      textTex.magFilter = THREE.LinearFilter;
    } else {
      fallbackTex = new THREE.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1);
      fallbackTex.needsUpdate = true;
    }

    const drawSkillsMask = (width: number, height: number) => {
      if (!textCanvas || !textTex) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      textCanvas.width = Math.max(1, Math.round(width * dpr));
      textCanvas.height = Math.max(1, Math.round(height * dpr));
      const ctx2d = textCanvas.getContext('2d');
      if (!ctx2d) return;
      ctx2d.clearRect(0, 0, textCanvas.width, textCanvas.height);
      ctx2d.save();
      ctx2d.scale(dpr, dpr);
      const fontSize = Math.max(52, Math.min(152, width * 0.11));
      ctx2d.font = `700 ${fontSize}px "Space Grotesk", sans-serif`;
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillStyle = '#FFFFFF';
      if ('letterSpacing' in ctx2d) {
        (ctx2d as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = '-0.035em';
      }
      ctx2d.fillText('SKILLS', width / 2, height / 2);
      ctx2d.restore();
      textTex.needsUpdate = true;
    };

    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uMouseInfluence: { value: 0 },
      uCrimsonMode: { value: variant === 'crimson' ? 1.0 : 0.0 },
      uWhiteMode: { value: 0.0 },
      uEatMode: { value: isDissolve ? 1.0 : 0.0 },
      uEatProgress: { value: 0.0 },
      uTextTex: { value: textTex ?? fallbackTex },
      uDarkBand0: { value: new THREE.Vector4(0, 0, 0, 0) },
      uDarkBand1: { value: new THREE.Vector4(0, 0, 0, 0) },
      uDarkBand2: { value: new THREE.Vector4(0, 0, 0, 0) },
      uDarkCurve0: { value: new THREE.Vector3(0.5, 0, 0) },
      uDarkCurve1: { value: new THREE.Vector3(0.5, 0, 0) },
      uDarkCurve2: { value: new THREE.Vector3(0.5, 0, 0) },
    };

    const handleWhiteMorph = (e: Event) => {
      if (variant !== 'crimson') return;
      const detail = (e as CustomEvent<{ progress: number }>).detail;
      if (!detail) return;
      uniforms.uWhiteMode.value = Math.max(0, Math.min(1, detail.progress));
    };

    const handleDarkBands = (e: Event) => {
      if (variant !== 'crimson') return;
      const detail = (e as CustomEvent<{
        bands: [number, number, number, number][];
        curves: [number, number, number][];
      }>).detail;
      if (!detail?.bands || !detail?.curves) return;
      const bandUniforms = [uniforms.uDarkBand0, uniforms.uDarkBand1, uniforms.uDarkBand2];
      const curveUniforms = [uniforms.uDarkCurve0, uniforms.uDarkCurve1, uniforms.uDarkCurve2];
      for (let i = 0; i < 3; i++) {
        const b = detail.bands[i];
        const c = detail.curves[i];
        if (b) bandUniforms[i].value.set(b[0], b[1], b[2], b[3]);
        if (c) curveUniforms[i].value.set(c[0], c[1], c[2]);
      }
    };

    if (variant === 'crimson') {
      window.addEventListener('topo-white-morph', handleWhiteMorph);
      window.addEventListener('topo-dark-bands', handleDarkBands);
    }

    const handleObsidianEat = (e: Event) => {
      if (!isDissolve) return;
      const detail = (e as CustomEvent<{ progress: number }>).detail;
      if (!detail) return;
      uniforms.uEatProgress.value = Math.max(0, Math.min(1, detail.progress));
      renderer.render(scene, camera);
    };

    if (isDissolve) {
      window.addEventListener('topo-obsidian-eat', handleObsidianEat);
    }

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: isDissolve,
      depthWrite: false,
      depthTest: false,
    });

    const quad = new THREE.Mesh(geometry, material);
    scene.add(quad);

    const handleResize = () => {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;
      renderer.setSize(width, height, false);
      uniforms.uResolution.value.set(width, height);
      if (isDissolve) {
        drawSkillsMask(width, height);
      }
    };
    handleResize();

    let isDisposed = false;
    if (isDissolve && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (isDisposed) return;
        const width = container.clientWidth || window.innerWidth;
        const height = container.clientHeight || window.innerHeight;
        drawSkillsMask(width, height);
      });
    }

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Smooth cursor tracking
    const targetMouse = new THREE.Vector2(0.5, 0.5);
    const currentMouse = new THREE.Vector2(0.5, 0.5);
    let targetInfluence = 0;
    let currentInfluence = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (isTouch) return;
      targetMouse.set(
        e.clientX / Math.max(window.innerWidth, 1),
        1.0 - e.clientY / Math.max(window.innerHeight, 1)
      );
      targetInfluence = 1.0;
    };

    const handlePointerLeave = () => {
      targetInfluence = 0;
    };

    if (!isTouch && !prefersReducedMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      document.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    }

    // Pause render loop when Hero is off-screen
    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(container);

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const renderFrame = (now: number) => {
      rafId = requestAnimationFrame(renderFrame);

      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;

      if (!isVisible) return;
      if (isDissolve && uniforms.uEatProgress.value <= 0.001) return;

      elapsed += dt;
      uniforms.uTime.value = elapsed;

      // Damped cursor interpolation
      currentMouse.lerp(targetMouse, 0.06);
      currentInfluence += (targetInfluence - currentInfluence) * 0.04;
      uniforms.uMouse.value.copy(currentMouse);
      uniforms.uMouseInfluence.value = currentInfluence;

      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else {
      rafId = requestAnimationFrame(renderFrame);
    }

    return () => {
      isDisposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('topo-white-morph', handleWhiteMorph);
      window.removeEventListener('topo-dark-bands', handleDarkBands);
      window.removeEventListener('topo-obsidian-eat', handleObsidianEat);
      document.removeEventListener('pointerleave', handlePointerLeave);
      textTex?.dispose();
      fallbackTex?.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      id={id}
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 pointer-events-none select-none will-change-transform"
    />
  );
}
