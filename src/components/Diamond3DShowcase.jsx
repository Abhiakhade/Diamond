import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  Lightformer,
  Float,
  ContactShadows,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";
import { useInView } from "../hooks/useInView";
import { useReducedMotion } from "../hooks/useReducedMotion";

const LIGHTING_PRESETS = {
  studio: {
    label: "Studio",
    rim: "#EDEAE4",
    accent: "#D9FF36",
    keyIntensity: 2.6,
    bgGlow: "rgba(237, 234, 228, 0.14)",
  },
  acid: {
    label: "Acid Rim",
    rim: "#D9FF36",
    accent: "#FFFFFF",
    keyIntensity: 2.4,
    bgGlow: "rgba(217, 255, 54, 0.16)",
  },
  warm: {
    label: "Warm",
    rim: "#F5E6C8",
    accent: "#EDEAE4",
    keyIntensity: 2.8,
    bgGlow: "rgba(245, 230, 200, 0.15)",
  },
};

/**
 * Custom faceted brilliant-cut diamond built procedurally with LatheGeometry.
 * Zero external .glb download required.
 *
 * TO USE A REAL .GLB MODEL LATER:
 * 1. Put your file in /public/assets/diamond.glb
 * 2. Import `useGLTF` from '@react-three/drei'
 * 3. Return `<primitive object={scene} scale={1.4} />` inside <DiamondModel />
 */
function createBrilliantCutGeometry() {
  // Profile points (radius, height) from culet tip -> girdle -> crown -> flat table
  const points = [
    new THREE.Vector2(0.0, -1.15), // Culet (bottom tip)
    new THREE.Vector2(0.55, -0.52), // Lower pavilion
    new THREE.Vector2(1.0, 0.0), // Girdle bottom
    new THREE.Vector2(1.0, 0.06), // Girdle top
    new THREE.Vector2(0.62, 0.48), // Crown facet
    new THREE.Vector2(0.56, 0.5), // Table edge
    new THREE.Vector2(0.0, 0.5), // Table center
  ];

  // 16 radial segments with flatShading creates sharp, realistic diamond facets
  const geom = new THREE.LatheGeometry(points, 16);
  geom.computeVertexNormals();
  return geom;
}

function DiamondModel({ preset, autoRotate }) {
  const groupRef = useRef(null);
  const geometry = useMemo(() => createBrilliantCutGeometry(), []);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    if (autoRotate) {
      groupRef.current.rotation.y += delta * 0.45;
    }
    // Subtle cursor-reactive tilt
    const targetX = state.pointer.y * 0.28 + 0.18;
    const targetZ = -state.pointer.x * 0.16;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      0.06,
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      targetZ,
      0.06,
    );
  });

  return (
    <Float
      speed={1.8}
      rotationIntensity={0.18}
      floatIntensity={0.35}
      floatingRange={[-0.08, 0.08]}
    >
      <group ref={groupRef} scale={1.32}>
        {/* Main Refractive Diamond Body */}
        <mesh geometry={geometry} castShadow>
          <meshPhysicalMaterial
            color="#FFFFFF"
            metalness={0.08}
            roughness={0.02}
            transmission={0.95}
            thickness={2.2}
            ior={2.417} // Real diamond refractive index
            clearcoat={1}
            clearcoatRoughness={0.01}
            reflectivity={1}
            flatShading
            envMapIntensity={1.6}
          />
        </mesh>

        {/* Razor-thin architectural edge wireframe for high-fashion crispness */}
        <mesh geometry={geometry} scale={1.003}>
          <meshBasicMaterial
            color={preset.accent}
            wireframe
            transparent
            opacity={0.14}
          />
        </mesh>
      </group>
    </Float>
  );
}

function StaticDiamondFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <svg
        viewBox="0 0 260 240"
        className="h-56 w-60 md:h-72 md:w-72"
        role="img"
        aria-label="Brilliant-cut diamond wireframe illustration"
      >
        <polygon
          points="75,45 185,45 230,98 130,215 30,98"
          fill="none"
          stroke="#EDEAE4"
          strokeWidth="1.5"
        />
        <line
          x1="30"
          y1="98"
          x2="230"
          y2="98"
          stroke="#EDEAE4"
          strokeWidth="1"
          opacity="0.55"
        />
        <polyline
          points="75,45 100,98 130,215 160,98 185,45"
          fill="none"
          stroke="#D9FF36"
          strokeWidth="1.5"
        />
        <line
          x1="100"
          y1="98"
          x2="130"
          y2="45"
          stroke="#EDEAE4"
          strokeWidth="1"
          opacity="0.4"
        />
        <line
          x1="160"
          y1="98"
          x2="130"
          y2="45"
          stroke="#EDEAE4"
          strokeWidth="1"
          opacity="0.4"
        />
      </svg>
    </div>
  );
}

export default function Diamond3DShowcase() {
  const reducedMotion = useReducedMotion();
  const { ref, isInView } = useInView({ threshold: 0.1, rootMargin: "150px" });
  const controlsRef = useRef(null);

  const [isLowEnd, setIsLowEnd] = useState(false);
  const [enable3D, setEnable3D] = useState(true);
  const [autoRotate, setAutoRotate] = useState(true);
  const [presetKey, setPresetKey] = useState("studio");

  const preset = LIGHTING_PRESETS[presetKey];

  useEffect(() => {
    const cores = navigator.hardwareConcurrency || 4;
    if (cores <= 2) {
      setIsLowEnd(true);
      setEnable3D(false);
    }
  }, []);

  const showCanvas = isInView && enable3D && !reducedMotion && !isLowEnd;

  const handleResetView = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  return (
    <section
      id="showcase-3d"
      ref={ref}
      aria-label="Interactive 3D Diamond Showcase"
      className="border-b border-warm/15 bg-ink px-5 py-20 text-warm md:px-10 md:py-28"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left Info & Studio Controls */}
        <div className="lg:col-span-5">
          <p className="mb-3 flex items-center gap-3 text-xs font-medium tracking-[0.2em] uppercase text-warm/60">
            <span
              className="inline-block h-1.5 w-6 bg-accent"
              aria-hidden="true"
            />
            <span>03 — 3D Optical Cut</span>
          </p>

          <h2 className="display-lg text-warm">
            Facet
            <br />
            Precision
          </h2>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-warm/75 md:text-base">
            Inspect our 16-sided brilliant-cut geometry rendered at a real
            diamond&apos;s refractive index (
            <span className="text-warm">2.417 IOR</span>). Drag to orbit or
            switch studio lighting moods below.
          </p>

          {/* Compact Technical Specs Strip */}
          <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-warm/15 py-4 text-xs">
            <div>
              <dt className="tracking-widest uppercase text-warm/50">
                Refraction
              </dt>
              <dd className="mt-1 font-display text-lg text-warm">2.417</dd>
            </div>
            <div>
              <dt className="tracking-widest uppercase text-warm/50">
                Profile
              </dt>
              <dd className="mt-1 font-display text-lg text-warm">Brilliant</dd>
            </div>
            <div>
              <dt className="tracking-widest uppercase text-warm/50">Facets</dt>
              <dd className="mt-1 font-display text-lg text-accent">16-Cut</dd>
            </div>
          </dl>

          {/* Lighting Preset Selector */}
          {showCanvas && (
            <div className="mt-6">
              <p className="mb-2.5 text-[11px] font-medium tracking-[0.2em] uppercase text-warm/50">
                Lighting Mood
              </p>
              <div className="flex flex-wrap gap-2">
                {Object.entries(LIGHTING_PRESETS).map(([key, cfg]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPresetKey(key)}
                    className={`border px-3.5 py-2 text-xs font-medium tracking-[0.14em] uppercase transition-colors ${
                      presetKey === key
                        ? "border-accent bg-accent text-ink"
                        : "border-warm/25 text-warm/80 hover:border-warm"
                    }`}
                  >
                    {cfg.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Action Controls */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {!reducedMotion && !isLowEnd && (
              <button
                type="button"
                onClick={() => setEnable3D((prev) => !prev)}
                className="border border-warm/30 px-4 py-2.5 text-xs font-medium tracking-[0.14em] uppercase transition-colors hover:border-accent hover:bg-accent hover:text-ink"
              >
                {enable3D ? "Static View" : "Enable 3D"}
              </button>
            )}

            {showCanvas && (
              <>
                <button
                  type="button"
                  onClick={() => setAutoRotate((prev) => !prev)}
                  className="border border-warm/30 px-4 py-2.5 text-xs font-medium tracking-[0.14em] uppercase transition-colors hover:border-warm"
                >
                  {autoRotate ? "Pause Spin" : "Auto Spin"}
                </button>
                <button
                  type="button"
                  onClick={handleResetView}
                  className="border border-warm/20 px-4 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-warm/70 transition-colors hover:border-warm hover:text-warm"
                >
                  Reset
                </button>
              </>
            )}
          </div>
        </div>

        {/* Right 3D Canvas Stage */}
        <div
          className="relative h-[400px] w-full overflow-hidden border border-warm/15 bg-ink sm:h-[480px] lg:col-span-7 lg:h-[560px]"
          style={{
            background: `radial-gradient(circle at 50% 45%, ${preset.bgGlow} 0%, #0B0B0B 68%)`,
          }}
        >
          {/* Architectural corner brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-10 h-4 w-4 border-l-2 border-t-2 border-accent"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 z-10 h-4 w-4 border-r-2 border-t-2 border-warm/30"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 z-10 h-4 w-4 border-b-2 border-l-2 border-warm/30"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 z-10 h-4 w-4 border-b-2 border-r-2 border-accent"
          />

          {/* Subtle top-left status label */}
          <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2 bg-ink/60 px-2.5 py-1 text-[10px] font-medium tracking-[0.2em] uppercase text-warm/70 backdrop-blur-sm">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
            <span>
              {showCanvas ? "Interactive 3D · Drag To Orbit" : "Static Preview"}
            </span>
          </div>

          {showCanvas ? (
            <Canvas
              camera={{ position: [0, 0.35, 4.9], fov: 40 }}
              dpr={[1, 1.5]}
              gl={{
                antialias: true,
                powerPreference: "high-performance",
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1.15,
              }}
            >
              <ambientLight intensity={0.35} />
              <directionalLight
                position={[5, 6, 4]}
                intensity={preset.keyIntensity}
                color="#FFFFFF"
              />
              <directionalLight
                position={[-5, -2, -3]}
                intensity={1.8}
                color={preset.rim}
              />
              <pointLight
                position={[0, -3, 2]}
                intensity={1.2}
                color={preset.accent}
              />

              <DiamondModel preset={preset} autoRotate={autoRotate} />

              {/* Subtle floating dust motes / sparkle ambience */}
              <Sparkles
                count={28}
                scale={4.5}
                size={1.6}
                speed={0.25}
                opacity={0.45}
                color={preset.accent}
              />

              {/* Soft grounded studio shadow */}
              <ContactShadows
                position={[0, -1.75, 0]}
                opacity={0.45}
                scale={6}
                blur={2.4}
                far={4}
                color={preset.accent}
              />

              {/* Procedural studio softbox reflections (zero external HDR download) */}
              <Environment resolution={256} frames={1}>
                <Lightformer
                  form="rect"
                  intensity={3.5}
                  position={[0, 6, 2]}
                  rotation={[Math.PI / 2, 0, 0]}
                  scale={[10, 4, 1]}
                  color="#FFFFFF"
                />
                <Lightformer
                  form="rect"
                  intensity={2.8}
                  position={[-6, 1, 2]}
                  rotation={[0, Math.PI / 2, 0]}
                  scale={[6, 6, 1]}
                  color={preset.rim}
                />
                <Lightformer
                  form="rect"
                  intensity={2.5}
                  position={[6, -1, -2]}
                  rotation={[0, -Math.PI / 2, 0]}
                  scale={[6, 6, 1]}
                  color={preset.accent}
                />
              </Environment>

              <OrbitControls
                ref={controlsRef}
                enableZoom={false}
                enablePan={false}
                minPolarAngle={Math.PI / 4}
                maxPolarAngle={Math.PI / 1.4}
              />
            </Canvas>
          ) : (
            <StaticDiamondFallback />
          )}
        </div>
      </div>
    </section>
  );
}
