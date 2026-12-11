import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  createFacetedBodyGeometry,
  createFacetedCrownGeometry,
  createFinialDomeGeometry,
} from './queenProfileData';

interface Queen3DCanvasProps {
  className?: string;
  style?: React.CSSProperties;
  onReady?: () => void;
  interactive?: boolean;
  listenToMorph?: boolean;
  children?: React.ReactNode;
}

export const Queen3DCanvas = React.forwardRef<HTMLDivElement, Queen3DCanvasProps>(
  function Queen3DCanvas(
    { className = '', style = {}, onReady, interactive = true, listenToMorph = true, children },
    forwardedRef
  ) {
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
      const isTouch = window.matchMedia('(pointer: coarse)').matches;
      const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        preserveDrawingBuffer: false,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isTouch ? 1.5 : 2));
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
        envMapIntensity: 1.2,
      });

      // Flat-shaded material for crisp geometric planar reflections across the entire faceted piece
      const facetedMaterial = lacquerMaterial.clone();
      facetedMaterial.flatShading = true;
      facetedMaterial.side = THREE.DoubleSide;

      // 7. High-Fidelity Unified Faceted Geometry Assembly
      const queenGroup = new THREE.Group();

      // (A) Faceted Lower Body: 8-sided chiseled base plinth, scotia, torus, waist, and double collar
      const lowerGeo = createFacetedBodyGeometry(8);
      const lowerMesh = new THREE.Mesh(lowerGeo, facetedMaterial);
      queenGroup.add(lowerMesh);

      // (B) 8-Point Diamond Faceted Coronet Crown with deep V-cuts and interior cavity depth
      const crownGeo = createFacetedCrownGeometry();
      const crownMesh = new THREE.Mesh(crownGeo, facetedMaterial);
      queenGroup.add(crownMesh);

      // (C) Faceted Central Finial Dome & Apex Orb rising from inside the crown cup
      const domeGeo = createFinialDomeGeometry(8);
      const domeMesh = new THREE.Mesh(domeGeo, facetedMaterial);
      queenGroup.add(domeMesh);

      const baseColor = new THREE.Color('#980018');
      const whiteColor = new THREE.Color('#F5F4F0');
      const baseSheen = new THREE.Color('#FF2255');
      const whiteSheen = new THREE.Color('#FFFFFF');
      const baseFillColor = new THREE.Color(0xd40026);
      const baseBounceColor = new THREE.Color(0xc80020);
      const warmWhiteLight = new THREE.Color(0xffffff);
      const baseRimColor = new THREE.Color(0xffb5cc);
      const coolRimColor = new THREE.Color(0xffffff);
      const baseAmbColor = new THREE.Color(0x040001);
      const whiteAmbColor = new THREE.Color(0xeaecef);

      const handleQueenMorph = (e: Event) => {
        const detail = (e as CustomEvent<{ progress: number }>).detail;
        if (!detail) return;
        const p = Math.max(0, Math.min(1, detail.progress));

        // Morph from glossy carmine lacquer -> crisp bright white with sculpted facet contrast
        facetedMaterial.color.lerpColors(baseColor, whiteColor, p);
        facetedMaterial.sheenColor.lerpColors(baseSheen, whiteSheen, p);
        facetedMaterial.sheen = THREE.MathUtils.lerp(0.85, 0.25, p);
        facetedMaterial.roughness = THREE.MathUtils.lerp(0.12, 0.48, p);
        facetedMaterial.clearcoat = THREE.MathUtils.lerp(1.0, 0.14, p);
        facetedMaterial.envMapIntensity = THREE.MathUtils.lerp(1.2, 0.3, p);

        // Balanced studio lighting: bright white lit planes + light-silver shadow planes
        keyLight.intensity = THREE.MathUtils.lerp(4.2, 2.25, p);
        rimLight.color.lerpColors(baseRimColor, coolRimColor, p);
        rimLight.intensity = THREE.MathUtils.lerp(2.6, 1.45, p);
        redFill.color.lerpColors(baseFillColor, warmWhiteLight, p);
        redFill.intensity = THREE.MathUtils.lerp(0.65, 0.55, p);
        groundBounce.color.lerpColors(baseBounceColor, warmWhiteLight, p);
        groundBounce.intensity = THREE.MathUtils.lerp(1.3, 0.4, p);
        ambLight.color.lerpColors(baseAmbColor, whiteAmbColor, p);
        ambLight.intensity = THREE.MathUtils.lerp(0.08, 0.32, p);
      };

      if (listenToMorph) {
        window.addEventListener('queen-morph', handleQueenMorph);
      }

      // Add assembled model to scene
      scene.add(queenGroup);

      // 8. Responsive Sizing & Resize Observer
      // Use layout dimensions (clientWidth/clientHeight) rather than getBoundingClientRect()
      // so CSS transforms never shrink the WebGL drawing buffer on Chrome.
      const handleResize = () => {
        if (!container || !canvas) return;
        const w = container.clientWidth || 300;
        const h = container.clientHeight || 400;

        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };

      const resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(container);
      handleResize();

      // 9. Interactive Mouse / Pointer 3D Parallax & Idle Circular Orbit and Spin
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

      // Pause WebGL render loop when off-screen
      let isVisible = true;
      const intersectionObserver = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.01 }
      );
      intersectionObserver.observe(container);

      // Render Loop
      const render = () => {
        animFrameId = requestAnimationFrame(render);
        if (!isVisible) return;

        if (!prefersReducedMotion) {
          if (interactive) {
            // Smooth mouse damping
            mouse.x += (mouse.targetX - mouse.x) * 0.065;
            mouse.y += (mouse.targetY - mouse.y) * 0.065;
          }

          // Continuous slow time progression for circular orbit and spin (reduced by 20%)
          idleAngle += 0.0128;

          // 1. Slow, elegant horizontal spin from one side to the other (~23° sweep)
          const spinY = Math.sin(idleAngle * 0.45) * 0.40;

          // 2. Gentle harmonic pitch and roll tilts linked to circular idle cadence
          const tiltX = Math.cos(idleAngle * 0.65) * 0.035;
          const tiltZ = -Math.sin(idleAngle * 0.65) * 0.025;

          // Apply combined 3D rotations: mouse parallax + slow horizontal spin + harmonic tilt
          queenGroup.rotation.y = mouse.x * 0.28 + spinY;
          queenGroup.rotation.x = -mouse.y * 0.16 + tiltX;
          queenGroup.rotation.z = -mouse.x * 0.08 + tiltZ;

          // Keep 3D piece centered in canvas for 100% pixel-perfect mask alignment
          queenGroup.position.set(0, 0, 0);
        }

        renderer.render(scene, camera);
      };

      render();
      onReady?.();

      // 10. Strict Cleanup
      return () => {
        cancelAnimationFrame(animFrameId);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('queen-morph', handleQueenMorph);
        intersectionObserver.disconnect();
        resizeObserver.disconnect();

        // Dispose geometries & materials
        lowerGeo.dispose();
        crownGeo.dispose();
        domeGeo.dispose();
        lacquerMaterial.dispose();
        facetedMaterial.dispose();
        bumpTexture.dispose();
        envTexture.dispose();
        renderer.dispose();
      };
    }, [interactive, listenToMorph, onReady]);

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
        {children}
      </div>
    );
  }
);
export default Queen3DCanvas;

