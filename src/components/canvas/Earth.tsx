import { Suspense, useEffect, useMemo } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Line, OrbitControls, Preload } from "@react-three/drei";
import * as THREE from "three";

import CanvasLoader from "../layout/Loader";

const GLOBE_RADIUS = 2.05;
const TOTAL_DOTS = 2600;

/**
 * Deterministic spherical land-mass approximation so the dotted globe shows
 * realistic clusters (Americas, Europe/Africa, Asia/India, Australia) with no
 * external texture dependencies.
 */
function isLandMask(lat: number, lon: number): number {
  const radLat = (lat * Math.PI) / 180;
  const radLon = (lon * Math.PI) / 180;

  // Macro blobs roughly positioned like Earth's continents
  const regions: [number, number, number, number][] = [
    // [centerLat, centerLon, latSpread, lonSpread]
    [45, -100, 26, 36], // North America
    [-16, -60, 24, 18], // South America
    [50, 18, 18, 26],   // Europe
    [6, 20, 28, 20],    // Africa
    [40, 88, 28, 48],   // Asia / India
    [-25, 134, 14, 20], // Australia
    [72, -40, 10, 18],  // Greenland
  ];

  let weight = 0;
  for (const [cLat, cLon, sLat, sLon] of regions) {
    const dLat = (lat - cLat) / sLat;
    let rawDLon = lon - cLon;
    if (rawDLon > 180) rawDLon -= 360;
    if (rawDLon < -180) rawDLon += 360;
    const dLon = rawDLon / sLon;
    const distSq = dLat * dLat + dLon * dLon;
    if (distSq < 1.25) {
      weight = Math.max(weight, 1 - distSq * 0.72);
    }
  }

  // Organic coastline modulation
  const ripple =
    Math.sin(radLat * 7 + radLon * 4) * 0.14 +
    Math.cos(radLat * 11 - radLon * 6) * 0.1 +
    Math.sin(radLon * 9 + radLat * 3) * 0.08;

  return weight + ripple;
}

function latLonToVec3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function buildArcPoints(
  from: [number, number],
  to: [number, number],
  segments = 42
): [number, number, number][] {
  const start = latLonToVec3(from[0], from[1], GLOBE_RADIUS + 0.02);
  const end = latLonToVec3(to[0], to[1], GLOBE_RADIUS + 0.02);
  const distance = start.distanceTo(end);
  const peakHeight = GLOBE_RADIUS + 0.25 + distance * 0.16;

  const mid = start
    .clone()
    .add(end)
    .multiplyScalar(0.5)
    .normalize()
    .multiplyScalar(peakHeight);

  const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
  return curve.getPoints(segments).map((pt) => [pt.x, pt.y, pt.z]);
}

// Strategic operations nodes (India hub linked with global regions)
const HUB_NODES: {
  lat: number;
  lon: number;
  color: string;
  size: number;
}[] = [
  { lat: 30.7, lon: 76.7, color: "#F9BB68", size: 0.075 },
  { lat: 51.5, lon: -0.1, color: "#95D2C8", size: 0.055 },
  { lat: 40.7, lon: -74.0, color: "#95D2C8", size: 0.055 },
  { lat: 1.35, lon: 103.8, color: "#DFE2EF", size: 0.05 },
  { lat: 25.2, lon: 55.3, color: "#ED8C6D", size: 0.05 },
  { lat: -33.9, lon: 151.2, color: "#95D2C8", size: 0.05 },
];

const HUB_ARCS: { from: [number, number]; to: [number, number]; color: string }[] = [
  { from: [30.7, 76.7], to: [51.5, -0.1], color: "#95D2C8" },
  { from: [30.7, 76.7], to: [40.7, -74.0], color: "#F9BB68" },
  { from: [30.7, 76.7], to: [1.35, 103.8], color: "#DFE2EF" },
  { from: [30.7, 76.7], to: [25.2, 55.3], color: "#ED8C6D" },
  { from: [1.35, 103.8], to: [-33.9, 151.2], color: "#95D2C8" },
];

const DottedGlobe = () => {
  const { size } = useThree();
  const globeScale = size.width < 380 ? 0.8 : size.width < 520 ? 0.9 : 1;
  const { dotGeometry, arcs, hubs } = useMemo(() => {
    const positions: number[] = [];
    const colors: number[] = [];

    const cream = new THREE.Color("#DFE2EF");
    const lightGray = new THREE.Color("#D4C4B2");
    const dimGray = new THREE.Color("#31353F");
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < TOTAL_DOTS; i++) {
      const y = 1 - (i / (TOTAL_DOTS - 1)) * 2;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;

      const x = Math.cos(theta) * rAtY;
      const z = Math.sin(theta) * rAtY;

      const lat = (Math.asin(y) * 180) / Math.PI;
      const lon = (Math.atan2(z, -x) * 180) / Math.PI - 180;
      const wrappedLon = lon < -180 ? lon + 360 : lon;

      const land = isLandMask(lat, wrappedLon);

      // Keep crisp high-density dots on continents, subtle sparse grid on oceans
      const isLand = land > 0.34;
      if (!isLand && i % 4 !== 0) continue;

      const r = GLOBE_RADIUS + (isLand ? 0.015 : 0);
      positions.push(x * r, y * r, z * r);

      const c = isLand ? (land > 0.62 ? cream : lightGray) : dimGray;
      colors.push(c.r, c.g, c.b);
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );
    geom.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));

    const builtArcs = HUB_ARCS.map((arc) => ({
      points: buildArcPoints(arc.from, arc.to),
      color: arc.color,
    }));

    const builtHubs = HUB_NODES.map((node) => ({
      ...node,
      position: latLonToVec3(node.lat, node.lon, GLOBE_RADIUS + 0.03),
    }));

    return { dotGeometry: geom, arcs: builtArcs, hubs: builtHubs };
  }, []);

  useEffect(() => {
    return () => {
      dotGeometry.dispose();
    };
  }, [dotGeometry]);

  return (
    <group scale={globeScale} rotation={[0.18, -1.9, 0.08]}>
      {/* Dark matte obsidian inner sphere for clean hemisphere occlusion */}
      <mesh>
        <sphereGeometry args={[GLOBE_RADIUS - 0.02, 48, 48]} />
        <meshStandardMaterial
          color="#181C25"
          roughness={0.85}
          metalness={0.18}
        />
      </mesh>

      {/* Subtle wireframe latitude/longitude rim */}
      <mesh>
        <sphereGeometry args={[GLOBE_RADIUS + 0.002, 24, 16]} />
        <meshBasicMaterial
          color="#F4EFE6"
          wireframe
          transparent
          opacity={0.045}
        />
      </mesh>

      {/* Dotted monochrome surface */}
      <points geometry={dotGeometry}>
        <pointsMaterial
          size={0.052}
          vertexColors
          sizeAttenuation
          transparent
          opacity={0.95}
          depthWrite={false}
        />
      </points>

      {/* Great-circle connection arcs (minimal red / blue / cream touch) */}
      {arcs.map((arc, idx) => (
        <Line
          key={`arc-${idx}`}
          points={arc.points}
          color={arc.color}
          lineWidth={1.3}
          transparent
          opacity={0.62}
        />
      ))}

      {/* Strategic hub markers */}
      {hubs.map((hub, idx) => (
        <group key={`hub-${idx}`} position={hub.position}>
          <mesh>
            <sphereGeometry args={[hub.size, 14, 14]} />
            <meshBasicMaterial color={hub.color} />
          </mesh>
          <mesh>
            <sphereGeometry args={[hub.size * 1.9, 14, 14]} />
            <meshBasicMaterial
              color={hub.color}
              transparent
              opacity={0.22}
            />
          </mesh>
        </group>
      ))}

      {/* Outer tilted monochrome orbital ring */}
      <mesh rotation={[Math.PI / 2.25, 0.25, 0]}>
        <torusGeometry args={[GLOBE_RADIUS + 0.42, 0.012, 16, 128]} />
        <meshBasicMaterial color="#A6A29A" transparent opacity={0.35} />
      </mesh>

      {/* Subtle atmospheric halo ring */}
      <mesh rotation={[Math.PI / 2.1, -0.35, 0]}>
        <torusGeometry args={[GLOBE_RADIUS + 0.62, 0.008, 16, 128]} />
        <meshBasicMaterial color="#95D2C8" transparent opacity={0.3} />
      </mesh>
    </group>
  );
};

const EarthCanvas = () => {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.5]}
      gl={{ preserveDrawingBuffer: false, antialias: true, alpha: true, powerPreference: "low-power" }}
      camera={{
        fov: 42,
        near: 0.1,
        far: 100,
        position: [0, 0.55, 6.6],
      }}
    >
      <ambientLight intensity={0.75} />
      <directionalLight position={[5, 4, 5]} intensity={1.15} color="#DFE2EF" />
      <pointLight position={[-4, -2, 3]} intensity={0.65} color="#95D2C8" />
      <pointLight position={[4, 2, -2]} intensity={0.55} color="#F9BB68" />

      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          enableDamping
          dampingFactor={0.07}
        />
        <DottedGlobe />
        <Preload all />
      </Suspense>
    </Canvas>
  );
};

export default EarthCanvas;
