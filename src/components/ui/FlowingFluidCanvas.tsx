import { useEffect, useRef } from 'react';

export default function FlowingFluidCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    });

    if (!gl) return;

    let animationFrameId: number;
    let isVisible = true;
    const startTime = performance.now();

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Full-screen quad vertex shader
    const vsSource = `
      attribute vec2 a_position;
      varying vec2 v_uv;
      void main() {
        v_uv = (a_position + 1.0) * 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    // Monochromatic fluid ink-in-water fragment shader
    // Utilizes curl-noise advection and domain warping for authentic fluid deformation
    const fsSource = `
      precision highp float;
      varying vec2 v_uv;
      uniform vec2 u_resolution;
      uniform float u_time;

      // Hash function
      vec2 hash(vec2 p) {
        p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
        return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
      }

      // 2D Simplex-style Gradient Noise
      float snoise(vec2 p) {
        const float K1 = 0.366025404; // (sqrt(3)-1)/2
        const float K2 = 0.211324865; // (3-sqrt(3))/6
        vec2 i = floor(p + (p.x + p.y) * K1);
        vec2 a = p - i + (i.x + i.y) * K2;
        float m = step(a.y, a.x);
        vec2 o = vec2(m, 1.0 - m);
        vec2 b = a - o + K2;
        vec2 c = a - 1.0 + 2.0 * K2;
        vec3 h = max(0.5 - vec3(dot(a, a), dot(b, b), dot(c, c)), 0.0);
        vec3 n = h * h * h * h * vec3(dot(a, hash(i)), dot(b, hash(i + o)), dot(c, hash(i + 1.0)));
        return dot(n, vec3(70.0));
      }

      // Analytical Divergence-Free Curl Noise
      // Ensures volume preservation, fluid vortices, and filaments without blobby expansion
      vec2 curl(vec2 p, float t) {
        float eps = 0.01;
        float n1 = snoise(p + vec2(0.0, eps) + vec2(t * 0.04, t * 0.02));
        float n2 = snoise(p - vec2(0.0, eps) + vec2(t * 0.04, t * 0.02));
        float n3 = snoise(p + vec2(eps, 0.0) + vec2(t * 0.04, t * 0.02));
        float n4 = snoise(p - vec2(eps, 0.0) + vec2(t * 0.04, t * 0.02));
        return vec2((n1 - n2) / (2.0 * eps), -(n3 - n4) / (2.0 * eps));
      }

      void main() {
        vec2 aspect = vec2(u_resolution.x / u_resolution.y, 1.0);
        vec2 uv = v_uv * aspect;
        float t = u_time * 0.12;

        // Domain warping advection pass 1: Primary deep directional flow
        vec2 flow1 = curl(uv * 0.9, t);
        vec2 p1 = uv + flow1 * 0.42;

        // Domain warping advection pass 2: Secondary internal vortex shear
        vec2 flow2 = curl(p1 * 1.6 + vec2(0.5, -0.3), t * 1.35);
        vec2 p2 = p1 + flow2 * 0.28;

        // Domain warping advection pass 3: Micro-eddies and pigment stretching
        vec2 flow3 = curl(p2 * 2.8 + vec2(-0.8, 0.6), t * 0.85);
        vec2 p3 = p2 + flow3 * 0.15;

        // Evaluate fluid density distribution
        float d1 = snoise(p1 * 1.1 + vec2(t * 0.03, -t * 0.02));
        float d2 = snoise(p2 * 2.2 - vec2(t * 0.02, t * 0.04));
        float d3 = snoise(p3 * 4.4 + vec2(-t * 0.05, t * 0.01));

        float ink = (d1 * 0.5 + d2 * 0.35 + d3 * 0.15);
        ink = smoothstep(-0.35, 0.75, ink);

        // Filament highlights (subtle delicate ribbons of ink caught in current)
        float filament = pow(abs(d2), 2.8) * 0.35;
        ink += filament;

        // Palette mapping: Monochromatic deep #090909 base with subtle graphite/charcoal plumes
        vec3 baseColor = vec3(0.035, 0.035, 0.035); // #090909
        vec3 midColor  = vec3(0.075, 0.075, 0.082); // Deep fluid ink
        vec3 highColor = vec3(0.125, 0.125, 0.138); // Subtle veil highlight

        vec3 color = mix(baseColor, midColor, clamp(ink * 1.1, 0.0, 1.0));
        color = mix(color, highColor, clamp((ink - 0.5) * 0.85, 0.0, 1.0));

        // Subtle vignette around viewport edges to keep focus on center
        float vignette = 1.0 - length((v_uv - 0.5) * vec2(1.0, 0.9)) * 0.5;
        color *= clamp(vignette, 0.75, 1.0);

        gl_FragColor = vec4(color, 1.0);
      }
    `;

    // Compile shader helper
    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('Shader compile error:', gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, vsSource);
    const fs = compileShader(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('Program link error:', gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    // Quad geometry: full-screen triangle strip
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPosition = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    const uResolution = gl.getUniformLocation(program, 'u_resolution');
    const uTime = gl.getUniformLocation(program, 'u_time');

    const handleResize = () => {
      // Clamped scale: 0.5x on mobile, 0.75x on desktop for 60fps performance without quality loss
      const scale = window.innerWidth < 768 ? 0.5 : 0.75;
      const w = Math.max(320, Math.floor(window.innerWidth * scale));
      const h = Math.max(320, Math.floor(window.innerHeight * scale));

      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uResolution, w, h);

      if (prefersReducedMotion) {
        gl.uniform1f(uTime, 1.5);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    };

    const handleVisibility = () => {
      isVisible = !document.hidden;
    };

    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibility);
    handleResize();

    const render = (now: number) => {
      if (!isVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const elapsed = (now - startTime) * 0.001;
      gl.uniform1f(uTime, elapsed);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      animationFrameId = requestAnimationFrame(render);
    };

    if (!prefersReducedMotion) {
      animationFrameId = requestAnimationFrame(render);
    } else {
      gl.uniform1f(uTime, 1.5);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);

      if (positionBuffer) gl.deleteBuffer(positionBuffer);
      if (program) gl.deleteProgram(program);
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0 object-cover"
      aria-hidden="true"
    />
  );
}
