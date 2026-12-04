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

    // Contour line extraction using screen-space derivatives (fwidth)
    float levels = 5.5;
    float scaled = elevation * levels;

    float df = max(fwidth(scaled), 0.0001);
    float minorDist = abs(fract(scaled - 0.5) - 0.5) / df;
    float minorLine = 1.0 - smoothstep(0.0, 1.25, minorDist);

    // Major contour every 4th elevation band
    float majorScaled = scaled * 0.25;
    float majorDf = max(fwidth(majorScaled), 0.0001);
    float majorDist = abs(fract(majorScaled - 0.5) - 0.5) / majorDf;
    float majorLine = 1.0 - smoothstep(0.0, 1.45, majorDist);

    // Dark-mode Folio 26 palette (#090909 base with subtle silver-graphite contours)
    vec3 bgColor = vec3(0.0353, 0.0353, 0.0353);
    vec3 minorColor = vec3(0.145, 0.145, 0.158);
    vec3 majorColor = vec3(0.225, 0.225, 0.245);

    // Subtle elevation shading between contour bands
    vec3 shadedBg = bgColor + vec3(0.008, 0.008, 0.01) * smoothstep(-0.6, 0.7, elevation);

    vec3 color = mix(shadedBg, minorColor, minorLine * 0.75);
    color = mix(color, majorColor, majorLine * 0.85);

    // Soft bottom & outer vignette so Hero blends seamlessly into #090909
    float edgeVignette = smoothstep(1.25, 0.25, length(vUv - 0.5));
    float bottomFade = smoothstep(0.0, 0.14, vUv.y);
    color = mix(bgColor, color, edgeVignette * bottomFade);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export default function TopographicShaderBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const renderer = new THREE.WebGLRenderer({
      alpha: false,
      antialias: false,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uMouseInfluence: { value: 0 },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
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
    };
    handleResize();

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
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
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
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 pointer-events-none select-none"
    />
  );
}
