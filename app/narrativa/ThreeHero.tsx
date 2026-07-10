"use client";

import { useEffect, useRef } from "react";

/**
 * Superfície de "água subterrânea": grade de partículas ondulando em Three.js.
 * Geometria 100% procedural — nenhum asset externo.
 * Fallback: se prefers-reduced-motion ou WebGL indisponível, fica o gradiente CSS do pai.
 */
export default function ThreeHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let disposed = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      const THREE = await import("three");
      if (disposed) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: false,
          powerPreference: "low-power",
        });
      } catch {
        return; // sem WebGL, fica o gradiente
      }

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x03070f, 0.055);
      const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
      camera.position.set(0, 2.2, 7);
      camera.lookAt(0, 0, 0);

      // grade de partículas
      const COLS = 90;
      const ROWS = 45;
      const positions = new Float32Array(COLS * ROWS * 3);
      let i = 0;
      for (let x = 0; x < COLS; x++) {
        for (let z = 0; z < ROWS; z++) {
          positions[i++] = (x / (COLS - 1) - 0.5) * 22;
          positions[i++] = 0;
          positions[i++] = (z / (ROWS - 1) - 0.5) * 14;
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const mat = new THREE.PointsMaterial({
        color: 0x5fa8d3,
        size: 0.035,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const points = new THREE.Points(geo, mat);
      scene.add(points);

      const pos = geo.attributes.position as InstanceType<
        typeof THREE.BufferAttribute
      >;

      function resize() {
        const w = canvas!.clientWidth;
        const h = canvas!.clientHeight;
        renderer.setSize(w, h, false);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      resize();
      window.addEventListener("resize", resize);

      // pausa quando o hero sai da tela
      let visivel = true;
      const io = new IntersectionObserver(
        ([e]) => {
          visivel = e.isIntersecting;
        },
        { threshold: 0 }
      );
      io.observe(canvas);

      const t0 = performance.now();
      function frame(now: number) {
        raf = requestAnimationFrame(frame);
        if (!visivel) return;
        const t = (now - t0) / 1000;
        let j = 0;
        for (let x = 0; x < COLS; x++) {
          for (let z = 0; z < ROWS; z++) {
            const px = positions[j * 3];
            const pz = positions[j * 3 + 2];
            pos.setY(
              j,
              Math.sin(px * 0.55 + t * 0.9) * 0.35 +
                Math.cos(pz * 0.7 + t * 0.6) * 0.25 +
                Math.sin((px + pz) * 0.3 + t * 0.4) * 0.15
            );
            j++;
          }
        }
        pos.needsUpdate = true;
        points.rotation.y = Math.sin(t * 0.05) * 0.08;
        renderer.render(scene, camera);
      }
      raf = requestAnimationFrame(frame);

      cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", resize);
        io.disconnect();
        geo.dispose();
        mat.dispose();
        renderer.dispose();
      };
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="absolute inset-0 h-full w-full"
    />
  );
}
