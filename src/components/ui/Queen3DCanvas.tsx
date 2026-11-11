import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  QUEEN_BODY_PROFILE,
  QUEEN_FINIAL_PROFILE,
  applyQueenCrownCarvings,
  createCoronetPearls,
} from './queenProfileData';

interface Queen3DCanvasProps {
  className?: string;
  style?: React.CSSProperties;
  onReady?: () => void;
  interactive?: boolean;
}

export const Queen3DCanvas = React.forwardRef<HTMLDivElement, Queen3DCanvasProps>(
  function Queen3DCanvas({ className = '', style = {}, onReady, interactive = true }, forwardedRef) {
    const internalRef = useRef<HTMLDivElement>(null);
    const containerRef = (forwardedRef as React.RefObject<HTMLDivElement>) || internalRef;
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (!container || !canvas) return;

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // 1. Scene & Studio Camera Setup
      const scene = new THREE.Scene();
      scene.background = null;

      // Studio telephoto lens (FOV 20 deg) matching macro product photography
      // Perfectly balances vertical coverage and suppresses wide-angle base distortion
      const camera = new THREE.PerspectiveCamera(20, 1, 0.1, 100);
      camera.position.set(0, -0.0903, 11.45);
      camera.lookAt(0, -0.0903, 0);

      // 2. WebGL Renderer with High-Fidelity Settings & HDR ACES Color Space
      const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      // 3. Photographic Studio Equirectangular Reflection Environment
      // Synthesizes the exact studio softbox reflections from public/queen.png:
      // Left vertical softbox strip (u ~ 0.90), right edge rim strip (u ~ 0.53),
      // and warm red floor bounce gradient along the bottom
      const envCanvas = document.createElement('canvas');
      envCanvas.width = 1024;
      envCanvas.height = 512;
      const envCtx = envCanvas.getContext('2d');
      if (envCtx) {
        envCtx.fillStyle = '#010001';
        envCtx.fillRect(0, 0, 1024, 512);

        // Left Studio Softbox: centered at x = 915 (reflecting along left flank)
        const softboxGrad = envCtx.createLinearGradient(830, 0, 990, 0);
        softboxGrad.addColorStop(0.0, 'rgba(255, 230, 240, 0.0)');
        softboxGrad.addColorStop(0.25, 'rgba(255, 230, 245, 0.55)');
        softboxGrad.addColorStop(0.5, 'rgba(255, 255, 255, 1.0)');
        softboxGrad.addColorStop(0.75, 'rgba(255, 230, 245, 0.55)');
        softboxGrad.addColorStop(1.0, 'rgba(255, 230, 240, 0.0)');
        envCtx.fillStyle = softboxGrad;
        envCtx.fillRect(830, 15, 160, 480);

        // Right Rim Strip: centered at x = 540 (reflecting along right silhouette edge)
        const rimGrad = envCtx.createLinearGradient(510, 0, 570, 0);
        rimGrad.addColorStop(0.0, 'rgba(255, 200, 220, 0.0)');
        rimGrad.addColorStop(0.5, 'rgba(255, 230, 240, 0.95)');
        rimGrad.addColorStop(1.0, 'rgba(255, 200, 220, 0.0)');
        envCtx.fillStyle = rimGrad;
        envCtx.fillRect(510, 30, 60, 450);

        // Warm floor reflection gradient along bottom of environment
        const floorGrad = envCtx.createLinearGradient(0, 420, 0, 512);
        floorGrad.addColorStop(0.0, 'rgba(140, 0, 15, 0.0)');
        floorGrad.addColorStop(1.0, 'rgba(180, 0, 25, 0.5)');
        envCtx.fillStyle = floorGrad;
        envCtx.fillRect(0, 420, 1024, 92);
      }

      const envTexture = new THREE.CanvasTexture(envCanvas);
      envTexture.mapping = THREE.EquirectangularReflectionMapping;
      envTexture.colorSpace = THREE.SRGBColorSpace;
      scene.environment = envTexture;

      // 4. Calibrated Studio Direct Directional Lights
      // Key directional light: sharp left grazing for deep specular streak
      const keyLight = new THREE.DirectionalLight(0xffffff, 4.2);
      keyLight.position.set(-5.5, 2.5, 0.2);
      scene.add(keyLight);

      // Diffuse carmine fill from left-front for rich midtone depth
      const redFill = new THREE.DirectionalLight(0xd40026, 0.65);
      redFill.position.set(-4.0, 0.5, 1.0);
      scene.add(redFill);

      // Right edge rim light
      const rimLight = new THREE.DirectionalLight(0xffb5cc, 2.6);
      rimLight.position.set(5.5, 1.0, -1.8);
      scene.add(rimLight);

      // Ground/floor bounce light for rich pedestal base illumination
      const groundBounce = new THREE.DirectionalLight(0xc80020, 1.3);
      groundBounce.position.set(-1.0, -4.5, 1.5);
      scene.add(groundBounce);

      // Velvety low ambient for deep crimson-black shadow core
      const ambLight = new THREE.AmbientLight(0x040001, 0.08);
      scene.add(ambLight);

      // 5. Micro-Surface Lathe Turning Grooves (faint horizontal anisotropic texture)
      const bumpCanvas = document.createElement('canvas');
      bumpCanvas.width = 512;
      bumpCanvas.height = 1024;
      const bCtx = bumpCanvas.getContext('2d');
      if (bCtx) {
        bCtx.fillStyle = '#808080';
        bCtx.fillRect(0, 0, 512, 1024);
        bCtx.fillStyle = '#838383';
        for (let y = 0; y < 1024; y += 4) {
          bCtx.fillRect(0, y, 512, 1);
        }
      }
      const bumpTexture = new THREE.CanvasTexture(bumpCanvas);
      bumpTexture.wrapS = THREE.RepeatWrapping;
      bumpTexture.wrapT = THREE.RepeatWrapping;
      bumpTexture.repeat.set(1, 4);

      // 6. Deep Carmine Red Piano Lacquer PBR Material with Subsurface Transmission
      const lacquerMaterial = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#980018'),
        emissive: new THREE.Color('#0A0002'),
        roughness: 0.12,
        metalness: 0.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.035,
        ior: 1.54,
        sheen: 0.85,
        sheenColor: new THREE.Color('#FF2255'),
        sheenRoughness: 0.18,
        bumpMap: bumpTexture,
        bumpScale: 0.0012,
        transmission: 0.03,
        thickness: 0.35,
        attenuationColor: new THREE.Color('#E00025'),
        attenuationDistance: 0.6,
        envMapIntensity: 1.2,
      });

      // 7. High-Fidelity Geometry Assembly from queen.png Lathe Profile Curves
      const queenGroup = new THREE.Group();

      // (A) Turned Lathe Body: 223 points tracing base plinth, scotia, torus, skirt, waist,
      //     double-collar rings, neck bead, and hollow crown cup interior cavity
      const bodyPoints = QUEEN_BODY_PROFILE.map(([r, y]) => new THREE.Vector2(Math.max(0.001, r), y));
      const bodyGeo = new THREE.LatheGeometry(bodyPoints, 128);

      // Apply authentic Staunton architectural crown carvings:
      // 8-point scalloped coronet crenellations, 8 fluted relief channels, and 16-point neck bead notches
      applyQueenCrownCarvings(bodyGeo);

      const bodyMesh = new THREE.Mesh(bodyGeo, lacquerMaterial);
      queenGroup.add(bodyMesh);

      // (B) Turned Finial Apex: 23 points tracing flared pedestal stem, spherical orb, and apex tip
      const finialPoints = QUEEN_FINIAL_PROFILE.map(([r, y]) => new THREE.Vector2(Math.max(0.001, r), y));
      const finialGeo = new THREE.LatheGeometry(finialPoints, 128);
      const finialMesh = new THREE.Mesh(finialGeo, lacquerMaterial);
      queenGroup.add(finialMesh);

      // (C) 8 Coronet Pearls perched on the 8 scalloped petal tips
      const { group: pearlsGroup, geometry: pearlGeo } = createCoronetPearls(lacquerMaterial);
      queenGroup.add(pearlsGroup);

      // Add assembled model to scene
      scene.add(queenGroup);

      // 8. Responsive Sizing & Resize Observer
      const handleResize = () => {
        if (!container || !canvas) return;
        const rect = container.getBoundingClientRect();
        const w = rect.width || 300;
        const h = rect.height || 400;

        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };

      const resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(container);
      handleResize();

      // 9. Interactive Mouse / Pointer 3D Parallax & Idle Floating
      const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
      let idleAngle = 0;
      let animFrameId: number;

      const onPointerMove = (e: PointerEvent) => {
        if (!interactive || prefersReducedMotion) return;
        const normX = (e.clientX / window.innerWidth - 0.5) * 2;
        const normY = (e.clientY / window.innerHeight - 0.5) * 2;
        mouse.targetX = normX;
        mouse.targetY = normY;
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });

      // Render Loop
      const render = () => {
        animFrameId = requestAnimationFrame(render);

        if (!prefersReducedMotion && interactive) {
          // Smooth mouse damping
          mouse.x += (mouse.targetX - mouse.x) * 0.065;
          mouse.y += (mouse.targetY - mouse.y) * 0.065;

          idleAngle += 0.018;

          // Organic subtle float & pitch/yaw/roll tilt
          const idleTiltY = Math.sin(idleAngle * 0.8) * 0.025;
          const idleTiltX = Math.cos(idleAngle * 0.6) * 0.015;

          queenGroup.rotation.y = mouse.x * 0.28 + idleTiltY;
          queenGroup.rotation.x = -mouse.y * 0.16 + idleTiltX;
          queenGroup.rotation.z = -mouse.x * 0.08;
        }

        renderer.render(scene, camera);
      };

      render();
      onReady?.();

      // 10. Strict Cleanup
      return () => {
        cancelAnimationFrame(animFrameId);
        window.removeEventListener('pointermove', onPointerMove);
        resizeObserver.disconnect();

        // Dispose geometries & materials
        bodyGeo.dispose();
        finialGeo.dispose();
        pearlGeo.dispose();
        lacquerMaterial.dispose();
        bumpTexture.dispose();
        envTexture.dispose();
        renderer.dispose();
      };
    }, [interactive, onReady]);

    return (
      <div
        ref={containerRef}
        className={`relative overflow-visible select-none pointer-events-none will-change-transform ${className}`}
        style={style}
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full object-contain pointer-events-none select-none block"
        />
      </div>
    );
  }
);
export default Queen3DCanvas;

