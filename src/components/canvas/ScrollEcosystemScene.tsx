import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Edges, Line, Preload } from "@react-three/drei";
import * as THREE from "three";

// Primary 3D bar series (representing quarterly operational / quality KPI trends)
const BAR_SERIES = [
  { x: -2.6, z: 0.0, h: 0.9, color: "#31353F", edge: "#95D2C8" },
  { x: -1.9, z: 0.0, h: 1.45, color: "#1C2029", edge: "#95D2C8" },
  { x: -1.2, z: 0.0, h: 1.2, color: "#262A33", edge: "#D4C4B2" },
  { x: -0.5, z: 0.0, h: 1.95, color: "#095048", edge: "#95D2C8" },
  { x: 0.2, z: 0.0, h: 1.72, color: "#31353F", edge: "#F9BB68" },
  { x: 0.9, z: 0.0, h: 2.38, color: "#504538", edge: "#F9BB68" },
  { x: 1.6, z: 0.0, h: 2.1, color: "#262A33", edge: "#95D2C8" },
  { x: 2.3, z: 0.0, h: 2.85, color: "#D49B4B", edge: "#F9BB68" },
] as const;

// Secondary comparative depth row (quality benchmark comparison)
const COMPARE_SERIES = [
  { x: -2.6, z: -0.78, h: 0.65, color: "#181C25", edge: "#504538" },
  { x: -1.9, z: -0.78, h: 0.95, color: "#181C25", edge: "#504538" },
  { x: -1.2, z: -0.78, h: 1.05, color: "#181C25", edge: "#504538" },
  { x: -0.5, z: -0.78, h: 1.38, color: "#181C25", edge: "#95D2C8" },
  { x: 0.2, z: -0.78, h: 1.48, color: "#181C25", edge: "#504538" },
  { x: 0.9, z: -0.78, h: 1.82, color: "#181C25", edge: "#D49B4B" },
  { x: 1.6, z: -0.78, h: 1.75, color: "#181C25", edge: "#504538" },
  { x: 2.3, z: -0.78, h: 2.15, color: "#181C25", edge: "#95D2C8" },
] as const;

const DONUT_ARCS = [
  { start: 0, length: Math.PI * 0.72, color: "#F9BB68" },
  { start: Math.PI * 0.78, length: Math.PI * 0.56, color: "#95D2C8" },
  { start: Math.PI * 1.4, length: Math.PI * 0.34, color: "#ED8C6D" },
  { start: Math.PI * 1.79, length: Math.PI * 0.17, color: "#DFE2EF" },
];

const ScrollDataVizScene = () => {
  const { size } = useThree();
  const isMobile = size.width < 640;
  const isTablet = size.width >= 640 && size.width < 1024;

  const scrollTarget = useRef(0);
  const scrollSmooth = useRef(0);

  const chartGroupRef = useRef<THREE.Group>(null);
  const barRefs = useRef<(THREE.Mesh | null)[]>([]);
  const compareRefs = useRef<(THREE.Mesh | null)[]>([]);
  const donutRef = useRef<THREE.Group>(null);

  const { gridLines, primaryTrendPts, secondaryTrendPts, areaGeometry } =
    useMemo(() => {
      const lines: [number, number, number][][] = [];
      for (let x = -3.2; x <= 3.0; x += 0.7) {
        lines.push([
          [x, 0, 0.7],
          [x, 0, -1.5],
        ]);
        lines.push([
          [x, 0, -1.5],
          [x, 3.2, -1.5],
        ]);
      }
      for (let z = -1.5; z <= 0.7; z += 0.55) {
        lines.push([
          [-3.2, 0, z],
          [3.0, 0, z],
        ]);
      }
      for (let y = 0; y <= 3.2; y += 0.64) {
        lines.push([
          [-3.2, y, -1.5],
          [3.0, y, -1.5],
        ]);
      }

      const rawPrimary = BAR_SERIES.map(
        (b) => new THREE.Vector3(b.x, b.h + 0.32, 0.36)
      );
      const pPts = new THREE.CatmullRomCurve3(rawPrimary)
        .getPoints(48)
        .map((pt): [number, number, number] => [pt.x, pt.y, pt.z]);

      const rawSecondary = COMPARE_SERIES.map(
        (b) => new THREE.Vector3(b.x, b.h + 0.28, -0.45)
      );
      const sPts = new THREE.CatmullRomCurve3(rawSecondary)
        .getPoints(40)
        .map((pt): [number, number, number] => [pt.x, pt.y, pt.z]);

      const shape = new THREE.Shape();
      shape.moveTo(pPts[0][0], 0);
      pPts.forEach(([x, y]) => shape.lineTo(x, y));
      shape.lineTo(pPts[pPts.length - 1][0], 0);
      shape.closePath();

      return {
        gridLines: lines,
        primaryTrendPts: pPts,
        secondaryTrendPts: sPts,
        areaGeometry: new THREE.ShapeGeometry(shape),
      };
    }, []);

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      scrollTarget.current =
        maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });

    const observer = new ResizeObserver(updateScroll);
    observer.observe(document.body);

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      observer.disconnect();
      areaGeometry.dispose();
    };
  }, [areaGeometry]);

  useFrame(({ camera }, delta) => {
    const dt = Math.min(delta, 0.05);
    scrollSmooth.current = THREE.MathUtils.lerp(
      scrollSmooth.current,
      scrollTarget.current,
      1 - Math.exp(-dt * 6.5)
    );
    const p = scrollSmooth.current;

    // Responsive camera framing for mobile, tablet, and desktop
    const baseZ = isMobile ? 10.4 : isTablet ? 9.0 : 7.8;
    const baseX = isMobile ? 0.5 : isTablet ? 1.8 : 2.7;
    camera.position.x = THREE.MathUtils.lerp(baseX, -baseX * 0.65, p);
    camera.position.y = THREE.MathUtils.lerp(2.4, 0.9, p);
    camera.position.z = THREE.MathUtils.lerp(baseZ, baseZ - 1.3, p);
    camera.lookAt(isMobile ? 0 : 0.65, THREE.MathUtils.lerp(0.9, 0.45, p), -0.3);

    // Single 3D analytics graph rotates & shifts smoothly across the full page scroll
    if (chartGroupRef.current) {
      const targetScale = isMobile ? 0.66 : isTablet ? 0.84 : 1.0;
      chartGroupRef.current.scale.setScalar(targetScale);
      chartGroupRef.current.position.x = isMobile ? 0 : isTablet ? 0.85 : 1.65;
      chartGroupRef.current.position.y = THREE.MathUtils.lerp(-0.95, -0.35, p);
      chartGroupRef.current.rotation.y = -0.36 + p * 0.92;
      chartGroupRef.current.rotation.x = 0.08 - p * 0.14;
    }

    // Bars scale along the scroll timeline
    barRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const base = BAR_SERIES[idx];
      const growth = 0.7 + Math.min(Math.max(p * 1.45 - idx * 0.06, 0), 0.45);
      mesh.scale.y = growth;
      mesh.position.y = (base.h * growth) / 2;
    });

    compareRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const base = COMPARE_SERIES[idx];
      const growth = 0.76 + Math.min(Math.max(p * 1.25 - idx * 0.05, 0), 0.36);
      mesh.scale.y = growth;
      mesh.position.y = (base.h * growth) / 2;
    });

    if (donutRef.current) {
      donutRef.current.rotation.z = -p * Math.PI * 1.35;
      donutRef.current.rotation.y = -0.25 + p * 0.65;
    }
  });

  return (
    <group ref={chartGroupRef} position={[1.65, -0.95, -0.3]}>
      {gridLines.map((pts, idx) => (
        <Line
          key={`grid-${idx}`}
          points={pts}
          color="#D4C4B2"
          lineWidth={0.8}
          transparent
          opacity={0.14}
        />
      ))}

      {BAR_SERIES.map((bar, idx) => (
        <mesh
          key={`bar-${idx}`}
          ref={(el) => {
            barRefs.current[idx] = el;
          }}
          position={[bar.x, bar.h / 2, bar.z]}
        >
          <boxGeometry args={[0.42, bar.h, 0.42]} />
          <meshPhysicalMaterial
            color={bar.color}
            roughness={0.28}
            metalness={0.32}
            transparent
            opacity={0.84}
            clearcoat={0.5}
          />
          <Edges scale={1.002} color={bar.edge} threshold={15} />
        </mesh>
      ))}

      {COMPARE_SERIES.map((bar, idx) => (
        <mesh
          key={`cmp-${idx}`}
          ref={(el) => {
            compareRefs.current[idx] = el;
          }}
          position={[bar.x, bar.h / 2, bar.z]}
        >
          <boxGeometry args={[0.38, bar.h, 0.36]} />
          <meshStandardMaterial
            color={bar.color}
            roughness={0.45}
            metalness={0.25}
            transparent
            opacity={0.72}
          />
          <Edges scale={1.002} color={bar.edge} threshold={15} />
        </mesh>
      ))}

      <mesh geometry={areaGeometry} position={[0, 0, 0.35]}>
        <meshBasicMaterial
          color="#95D2C8"
          transparent
          opacity={0.09}
          side={THREE.DoubleSide}
        />
      </mesh>

      <Line
        points={primaryTrendPts}
        color="#F9BB68"
        lineWidth={2}
        transparent
        opacity={0.92}
      />
      {BAR_SERIES.map((b, idx) => (
        <mesh key={`node-p-${idx}`} position={[b.x, b.h + 0.32, 0.37]}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshBasicMaterial
            color={idx === BAR_SERIES.length - 1 ? "#F9BB68" : "#DFE2EF"}
          />
        </mesh>
      ))}

      <Line
        points={secondaryTrendPts}
        color="#95D2C8"
        lineWidth={1.4}
        transparent
        opacity={0.7}
      />

      <group ref={donutRef} position={[-2.15, 2.55, -0.55]} scale={0.9}>
        {DONUT_ARCS.map((arc, idx) => (
          <mesh key={`arc-${idx}`} rotation={[0, 0, arc.start]}>
            <torusGeometry args={[0.62, 0.085, 14, 36, arc.length]} />
            <meshStandardMaterial
              color={arc.color}
              roughness={0.3}
              metalness={0.35}
              transparent
              opacity={0.86}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
};

const ScrollEcosystemScene = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-72 sm:opacity-82"
    >
      <Canvas
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "low-power",
          preserveDrawingBuffer: false,
        }}
        camera={{ fov: 40, near: 0.1, far: 80, position: [2.7, 2.4, 7.8] }}
      >
        <ambientLight intensity={0.85} />
        <directionalLight position={[5, 8, 5]} intensity={1.3} color="#DFE2EF" />
        <pointLight position={[-4, 3, 4]} intensity={0.85} color="#F9BB68" />
        <pointLight position={[4, -1, 3]} intensity={0.8} color="#95D2C8" />
        <Suspense fallback={null}>
          <ScrollDataVizScene />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default ScrollEcosystemScene;
