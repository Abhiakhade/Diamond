import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * Scroll-driven editorial callouts + synced gemstone & metal palettes.
 * Stone color morphs across 4 hues; ring metal transitions cleanly from Gold -> Silver.
 */
const SCROLL_BEATS = [
  {
    id: "01",
    range: [0.06, 0.28],
    metal: "#E5B49A", // 18K Rose Gold
    stone: {
      color: "#E382AF",
      table: "#F5A1C7",
      emissive: "#480D29",
      attenuation: "#C64D86",
    },
    left: {
      eyebrow: "01 — Center Stone",
      title: "Pink Sapphire",
      body: "Rectangular emerald step-cut calibrated for deep, balanced pink light return.",
    },
    right: {
      eyebrow: "Metal",
      title: "18K Rose Gold",
      body: "Hand-polished table cap set in warm recycled 18K rose gold.",
    },
  },
  {
    id: "02",
    range: [0.3, 0.52],
    metal: "#E8C670", // 18K Yellow Gold
    stone: {
      color: "#F76244", // Vivid Coral / Padparadscha Orange
      table: "#FF9B85", // Soft coral-peach table glint
      emissive: "#4A160B", // Deep warm ember core glow
      attenuation: "#C93D22", // Rich internal refraction depth
    },
    left: {
      eyebrow: "02 — Architecture",
      title: "Coral Sapphire",
      body: "Fiery coral-orange step-cut facets framed by twenty-eight round melee diamonds.",
    },
    right: {
      eyebrow: "Metal",
      title: "18K Yellow Gold",
      body: "Rounded yellow-gold claw prongs engineered to hug every chamfered corner.",
    },
  },
  {
    id: "03",
    range: [0.54, 0.76],
    metal: "#E3DFD3", // Warm White Gold (Gold -> Silver bridge)
    stone: {
      color: "#36D996",
      table: "#7DF2C1",
      emissive: "#0A3825",
      attenuation: "#1A9E69",
    },
    left: {
      eyebrow: "03 — Under-Gallery",
      title: "Emerald Hue",
      body: "Open cathedral basket lifting the crown so ambient light enters from below.",
    },
    right: {
      eyebrow: "Metal",
      title: "18K White Gold",
      body: "Transitional satin-bright white gold alloy finished to a mirror polish.",
    },
  },
  {
    id: "04",
    range: [0.78, 0.98],
    metal: "#E8ECEF", // Crisp 950 Platinum / Silver
    stone: {
      color: "#4B82FF",
      table: "#8EB2FF",
      emissive: "#0D1E4D",
      attenuation: "#2353C4",
    },
    left: {
      eyebrow: "04 — Shank",
      title: "Royal Sapphire",
      body: "Graduated diamonds set along both upper shoulders for uninterrupted sparkle.",
    },
    right: {
      eyebrow: "Metal",
      title: "950 Platinum",
      body: "Pure cool-toned silver-platinum finish built for lifetime wear.",
    },
  },
];

// Pre-allocated THREE.Color instances so useFrame creates zero GC garbage
const STONE_PALETTES = SCROLL_BEATS.map((beat) => ({
  metal: new THREE.Color(beat.metal),
  color: new THREE.Color(beat.stone.color),
  table: new THREE.Color(beat.stone.table),
  emissive: new THREE.Color(beat.stone.emissive),
  attenuation: new THREE.Color(beat.stone.attenuation),
}));

function createOctagonShape(hw, hl, chamfer) {
  const shape = new THREE.Shape();
  shape.moveTo(-hw + chamfer, -hl);
  shape.lineTo(hw - chamfer, -hl);
  shape.lineTo(hw, -hl + chamfer);
  shape.lineTo(hw, hl - chamfer);
  shape.lineTo(hw - chamfer, hl);
  shape.lineTo(-hw + chamfer, hl);
  shape.lineTo(-hw, hl - chamfer);
  shape.lineTo(-hw, -hl + chamfer);
  shape.closePath();
  return shape;
}

function createFacetedCenterStone() {
  const shape = createOctagonShape(0.35, 0.49, 0.09);
  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.09,
    bevelEnabled: true,
    bevelThickness: 0.16,
    bevelSize: 0.085,
    bevelSegments: 4,
  });
  geom.center();
  geom.rotateX(Math.PI / 2);
  geom.computeVertexNormals();
  return geom;
}

function createTableCap() {
  const shape = createOctagonShape(0.25, 0.37, 0.06);
  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.015,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.032,
    bevelSegments: 2,
  });
  geom.center();
  geom.rotateX(Math.PI / 2);
  geom.computeVertexNormals();
  return geom;
}

function createHaloFrameGeo() {
  const shape = createOctagonShape(0.57, 0.73, 0.14);
  const hole = createOctagonShape(0.36, 0.51, 0.09);
  shape.holes.push(hole);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.11,
    bevelEnabled: true,
    bevelThickness: 0.024,
    bevelSize: 0.018,
    bevelSegments: 3,
  });
  geom.center();
  geom.rotateX(Math.PI / 2);
  geom.computeVertexNormals();
  return geom;
}

function createGalleryRailGeo() {
  const shape = createOctagonShape(0.45, 0.61, 0.11);
  const hole = createOctagonShape(0.37, 0.52, 0.09);
  shape.holes.push(hole);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.042,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.01,
    bevelSegments: 2,
  });
  geom.center();
  geom.rotateX(Math.PI / 2);
  geom.computeVertexNormals();
  return geom;
}

function HaloRingMesh({ scrollProgressRef }) {
  const groupRef = useRef(null);
  const centerMatRef = useRef(null);
  const tableMatRef = useRef(null);

  // Single shared metal material so the entire ring transitions Gold -> Silver in sync
  const ringMetalMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#E5B49A",
        metalness: 1.0,
        roughness: 0.08,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        envMapIntensity: 2.0,
      }),
    [],
  );

  const centerStoneGeo = useMemo(() => createFacetedCenterStone(), []);
  const tableCapGeo = useMemo(() => createTableCap(), []);
  const haloFrameGeo = useMemo(() => createHaloFrameGeo(), []);
  const galleryRailGeo = useMemo(() => createGalleryRailGeo(), []);
  const meleeGeo = useMemo(() => new THREE.OctahedronGeometry(0.052, 1), []);
  const beadGeo = useMemo(() => new THREE.SphereGeometry(0.016, 12, 12), []);

  const haloPositions = useMemo(() => {
    const pts = [];
    const xLimit = 0.485;
    const zLimit = 0.635;

    for (let i = -3; i <= 3; i++) {
      const x = (i / 3) * (xLimit - 0.085);
      pts.push([x, 0.082, -zLimit]);
      pts.push([x, 0.082, zLimit]);
    }
    for (let i = -4; i <= 4; i++) {
      const z = (i / 4) * (zLimit - 0.095);
      pts.push([-xLimit, 0.082, z]);
      pts.push([xLimit, 0.082, z]);
    }
    return pts;
  }, []);

  const bandStones = useMemo(() => {
    const items = [];
    const ringRadius = 1.035;
    const countPerSide = 10;

    for (let i = 1; i <= countPerSide; i++) {
      const angle = 0.45 + i * 0.125;
      items.push({
        pos: [
          Math.sin(angle) * ringRadius,
          Math.cos(angle) * ringRadius - 1.01,
          0,
        ],
        rotZ: -angle,
      });
      items.push({
        pos: [
          -Math.sin(angle) * ringRadius,
          Math.cos(angle) * ringRadius - 1.01,
          0,
        ],
        rotZ: angle,
      });
    }
    return items;
  }, []);

  const prongCoords = [
    [-0.305, 0.155, -0.44],
    [0.305, 0.155, -0.44],
    [-0.305, 0.155, 0.44],
    [0.305, 0.155, 0.44],
  ];

  const strutCoords = [
    [-0.33, -0.14, -0.41],
    [0.33, -0.14, -0.41],
    [-0.33, -0.14, 0.41],
    [0.33, -0.14, 0.41],
  ];

  useEffect(() => {
    return () => {
      ringMetalMaterial.dispose();
      centerStoneGeo.dispose();
      tableCapGeo.dispose();
      haloFrameGeo.dispose();
      galleryRailGeo.dispose();
      meleeGeo.dispose();
      beadGeo.dispose();
    };
  }, [
    ringMetalMaterial,
    centerStoneGeo,
    tableCapGeo,
    haloFrameGeo,
    galleryRailGeo,
    meleeGeo,
    beadGeo,
  ]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const p = scrollProgressRef.current;

    const targetY = p * Math.PI * 2;
    const targetX = 0.22 + Math.sin(p * Math.PI) * 0.12;
    const targetZ = 0;

    const lerp = Math.min(1, delta * 4.5);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY,
      lerp,
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      lerp,
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      targetZ,
      lerp,
    );

    groupRef.current.position.x = 0;
    groupRef.current.position.y =
      0.3 + Math.sin(state.clock.elapsedTime * 0.1) * 0.025;

    // Pick active beat index based on scroll progress & morph stone + metal colors smoothly
    const activeIdx = Math.min(
      STONE_PALETTES.length - 1,
      Math.max(0, Math.floor(p * STONE_PALETTES.length)),
    );
    const palette = STONE_PALETTES[activeIdx];
    const colorLerp = Math.min(1, delta * 3.8);

    // Smoothly transition ring metal from Gold -> White Gold -> Silver/Platinum
    ringMetalMaterial.color.lerp(palette.metal, colorLerp);

    if (centerMatRef.current) {
      centerMatRef.current.color.lerp(palette.color, colorLerp);
      centerMatRef.current.emissive.lerp(palette.emissive, colorLerp);
      centerMatRef.current.attenuationColor.lerp(
        palette.attenuation,
        colorLerp,
      );
    }
    if (tableMatRef.current) {
      tableMatRef.current.color.lerp(palette.table, colorLerp);
    }
  });

  const diamondMat = {
    color: "#FFFFFF",
    metalness: 0.12,
    roughness: 0.01,
    transmission: 0.95,
    thickness: 0.38,
    ior: 2.417,
    reflectivity: 1,
    clearcoat: 1,
    clearcoatRoughness: 0.01,
    flatShading: true,
    envMapIntensity: 3.1,
  };

  return (
    <group ref={groupRef} scale={1}>
      <mesh
        position={[0, -1.01, 0]}
        material={ringMetalMaterial}
        castShadow
        receiveShadow
      >
        <torusGeometry args={[0.97, 0.082, 48, 128]} />
      </mesh>

      <mesh
        geometry={haloFrameGeo}
        material={ringMetalMaterial}
        position={[0, 0.03, 0]}
        castShadow
        receiveShadow
      />

      <mesh
        geometry={galleryRailGeo}
        material={ringMetalMaterial}
        position={[0, -0.21, 0]}
        castShadow
      />

      {strutCoords.map((pos, idx) => (
        <mesh
          key={`strut-${idx}`}
          material={ringMetalMaterial}
          position={pos}
          castShadow
        >
          <boxGeometry args={[0.042, 0.26, 0.042]} />
        </mesh>
      ))}

      {/* Main Center Gemstone (color morphs automatically on scroll) */}
      <mesh geometry={centerStoneGeo} position={[0, 0.14, 0]} castShadow>
        <meshPhysicalMaterial
          ref={centerMatRef}
          color="#E382AF"
          emissive="#480D29"
          emissiveIntensity={0.28}
          metalness={0.05}
          roughness={0.012}
          transmission={0.86}
          thickness={1.8}
          attenuationColor="#C64D86"
          attenuationDistance={0.9}
          ior={1.77}
          clearcoat={1}
          clearcoatRoughness={0.01}
          reflectivity={1}
          flatShading
          envMapIntensity={2.8}
        />
      </mesh>

      {/* Top Table Step Cap (synced tint) */}
      <mesh geometry={tableCapGeo} position={[0, 0.285, 0]}>
        <meshPhysicalMaterial
          ref={tableMatRef}
          color="#F5A1C7"
          metalness={0.05}
          roughness={0.01}
          transmission={0.9}
          ior={1.77}
          clearcoat={1}
          clearcoatRoughness={0.01}
          flatShading
          envMapIntensity={2.9}
        />
      </mesh>

      {prongCoords.map((pos, idx) => (
        <mesh
          key={`prong-${idx}`}
          material={ringMetalMaterial}
          position={pos}
          castShadow
        >
          <capsuleGeometry args={[0.04, 0.24, 14, 24]} />
        </mesh>
      ))}

      {haloPositions.map((pos, idx) => (
        <group key={`halo-${idx}`} position={pos}>
          <mesh geometry={meleeGeo}>
            <meshPhysicalMaterial {...diamondMat} />
          </mesh>
          <mesh
            geometry={beadGeo}
            material={ringMetalMaterial}
            position={[0.036, -0.02, 0.036]}
          />
        </group>
      ))}

      {bandStones.map((stone, idx) => (
        <mesh
          key={`band-${idx}`}
          geometry={meleeGeo}
          position={stone.pos}
          rotation={[0, 0, stone.rotZ]}
          scale={0.82}
        >
          <meshPhysicalMaterial {...diamondMat} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Computes smooth fade-in / hold / fade-out opacity for a scroll range [start, end].
 */
function getBeatOpacity(progress, start, end) {
  if (progress < start || progress > end) return 0;
  const fade = Math.min(0.05, (end - start) * 0.25);
  if (progress < start + fade) return (progress - start) / fade;
  if (progress > end - fade) return (end - progress) / fade;
  return 1;
}

export default function Model() {
  const reducedMotion = useReducedMotion();
  const wrapperRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const leftRefs = useRef([]);
  const rightRefs = useRef([]);

  useEffect(() => {
    if (reducedMotion) return;
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    let rafId = 0;

    const update = () => {
      const rect = wrapper.getBoundingClientRect();
      const scrollable = wrapper.offsetHeight - window.innerHeight;
      const raw = scrollable > 0 ? -rect.top / scrollable : 0;
      const progress = Math.min(1, Math.max(0, raw));
      scrollProgressRef.current = progress;

      SCROLL_BEATS.forEach((beat, idx) => {
        const opacity = getBeatOpacity(progress, beat.range[0], beat.range[1]);
        const offsetY = (1 - opacity) * 20;

        const leftEl = leftRefs.current[idx];
        const rightEl = rightRefs.current[idx];

        if (leftEl) {
          leftEl.style.opacity = opacity.toFixed(3);
          leftEl.style.transform = `translate3d(0, ${offsetY.toFixed(1)}px, 0)`;
        }
        if (rightEl) {
          rightEl.style.opacity = opacity.toFixed(3);
          rightEl.style.transform = `translate3d(0, ${offsetY.toFixed(1)}px, 0)`;
        }
      });
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reducedMotion]);

  return (
    <section
      id="ring-model"
      ref={wrapperRef}
      aria-label="3D Halo Ring"
      className={`relative w-screen bg-ink ${reducedMotion ? "h-screen" : "h-[380vh]"}`}
    >
      <div
        className={
          reducedMotion
            ? "relative h-screen w-screen overflow-hidden"
            : "sticky top-0 h-screen w-screen overflow-hidden"
        }
      >
        {/* 3D Canvas Layer */}
        <Canvas
          camera={{ position: [0, 1.35, 3.6], fov: 38 }}
          dpr={[1, 2]}
          shadows
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.24,
          }}
        >
          <color attach="background" args={["#0B0B0B"]} />

          <ambientLight intensity={0.22} />
          <spotLight
            position={[-4, 6.5, 4.5]}
            angle={0.45}
            penumbra={0.8}
            intensity={4.2}
            color="#FFFFFF"
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <directionalLight
            position={[5, 4, 3]}
            intensity={2.4}
            color="#FFE4D6"
          />
          <directionalLight
            position={[0, 2, -5]}
            intensity={1.8}
            color="#E8F1FF"
          />
          <pointLight
            position={[0, 2.5, 2.8]}
            intensity={2.0}
            color="#FFD6E7"
          />

          <HaloRingMesh scrollProgressRef={scrollProgressRef} />

          <ContactShadows
            position={[0, -1.65, 0]}
            opacity={0.45}
            scale={7}
            blur={2.8}
            far={4.5}
            color="#000000"
          />

          <Environment resolution={512} frames={1}>
            <Lightformer
              form="rect"
              intensity={4.8}
              position={[0, 6, 3]}
              rotation={[Math.PI / 2.2, 0, 0]}
              scale={[10, 6, 1]}
              color="#FFFFFF"
            />
            <Lightformer
              form="rect"
              intensity={3.5}
              position={[-6, 3, 2]}
              rotation={[0, Math.PI / 2.2, 0]}
              scale={[7, 9, 1]}
              color="#FFE6D8"
            />
            <Lightformer
              form="rect"
              intensity={3.6}
              position={[6, 2, 1]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={[4, 10, 1]}
              color="#F0F6FF"
            />
            <Lightformer
              form="ring"
              intensity={2.4}
              position={[0, -3, 3]}
              rotation={[-Math.PI / 2.5, 0, 0]}
              scale={6}
              color="#F7D4E5"
            />
          </Environment>
        </Canvas>

        {/* Scroll-Triggered Left & Right Side Callout Text (Synced with Stone & Metal) */}
        {!reducedMotion &&
          SCROLL_BEATS.map((beat, idx) => (
            <div key={beat.id} className="pointer-events-none">
              {/* Left Black Margin Text */}
              <div
                ref={(el) => {
                  leftRefs.current[idx] = el;
                }}
                style={{ opacity: 0, transform: "translate3d(0, 20px, 0)" }}
                className="absolute bottom-24 left-6 z-10 max-w-[230px] text-left will-change-transform md:bottom-auto md:left-12 md:top-1/2 md:-translate-y-1/2 md:max-w-[260px]"
              >
                <p
                  className="text-[11px] font-medium tracking-[0.2em] uppercase"
                  style={{ color: beat.stone.color }}
                >
                  {beat.left.eyebrow}
                </p>
                <h3 className="mt-2 font-display text-2xl tracking-tight uppercase text-warm md:text-4xl">
                  {beat.left.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-warm/70 md:text-sm">
                  {beat.left.body}
                </p>
              </div>

              {/* Right Black Margin Text */}
              <div
                ref={(el) => {
                  rightRefs.current[idx] = el;
                }}
                style={{ opacity: 0, transform: "translate3d(0, 20px, 0)" }}
                className="absolute bottom-6 right-6 z-10 max-w-[230px] text-right will-change-transform md:bottom-auto md:right-12 md:top-1/2 md:-translate-y-1/2 md:max-w-[260px]"
              >
                <p
                  className="text-[11px] font-medium tracking-[0.2em] uppercase"
                  style={{ color: beat.metal }}
                >
                  {beat.right.eyebrow}
                </p>
                <h3 className="mt-2 font-display text-2xl tracking-tight uppercase text-warm md:text-4xl">
                  {beat.right.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-warm/70 md:text-sm">
                  {beat.right.body}
                </p>
              </div>
            </div>
          ))}
      </div>
    </section>
  );
}
