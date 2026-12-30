import React, { Suspense, useEffect, useMemo } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { Line, OrbitControls, Preload, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

import CanvasLoader from "../layout/Loader";

type TBarDef = {
  x: number;
  baseHeight: number;
  color: string;
  emissive: string;
  phase: number;
};

const LEFT_BARS: TBarDef[] = [
  { x: -1.78, baseHeight: 0.72, color: "#95D2C8", emissive: "#095048", phase: 0.0 },
  { x: -1.48, baseHeight: 1.18, color: "#F9BB68", emissive: "#69420A", phase: 0.6 },
  { x: -1.18, baseHeight: 0.88, color: "#DFE2EF", emissive: "#31353F", phase: 1.2 },
  { x: -0.88, baseHeight: 0.68, color: "#504538", emissive: "#262A33", phase: 1.8 },
  { x: -0.58, baseHeight: 0.78, color: "#ED8C6D", emissive: "#5A1B05", phase: 2.4 },
];

const RIGHT_BARS: TBarDef[] = [
  { x: 0.14, baseHeight: 0.64, color: "#31353F", emissive: "#181C25", phase: 0.3 },
  { x: 0.44, baseHeight: 1.22, color: "#95D2C8", emissive: "#095048", phase: 0.9 },
  { x: 0.74, baseHeight: 1.02, color: "#D4C4B2", emissive: "#504538", phase: 1.5 },
  { x: 1.04, baseHeight: 1.38, color: "#D49B4B", emissive: "#543500", phase: 2.1 },
  { x: 1.34, baseHeight: 0.92, color: "#ED8C6D", emissive: "#5A1B05", phase: 2.7 },
  { x: 1.64, baseHeight: 1.62, color: "#F9BB68", emissive: "#69420A", phase: 3.3 },
];

const DONUT_SEGMENTS = [
  { start: 0, length: Math.PI * 0.62, color: "#F9BB68", emissive: "#543500" },
  { start: Math.PI * 0.66, length: Math.PI * 0.42, color: "#DFE2EF", emissive: "#31353F" },
  { start: Math.PI * 1.12, length: Math.PI * 0.38, color: "#ED8C6D", emissive: "#5A1B05" },
  { start: Math.PI * 1.54, length: Math.PI * 0.42, color: "#95D2C8", emissive: "#095048" },
];

function createLabelTexture(
  title: string,
  value: string,
  accent: string,
  dark = false
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 144;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Card background
    const grad = ctx.createLinearGradient(0, 0, 256, 144);
    if (dark) {
      grad.addColorStop(0, "rgba(24, 28, 37, 0.96)");
      grad.addColorStop(1, "rgba(15, 19, 28, 0.96)");
    } else {
      grad.addColorStop(0, "rgba(241, 224, 206, 0.97)");
      grad.addColorStop(1, "rgba(212, 196, 178, 0.95)");
    }

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(6, 6, 244, 132, 22);
    ctx.fill();

    // Accent strip
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.roundRect(24, 24, 48, 8, 4);
    ctx.fill();

    // Title
    ctx.fillStyle = dark ? "#94a3b8" : "#64748b";
    ctx.font = "600 22px Arial, Helvetica, sans-serif";
    ctx.fillText(title, 24, 64);

    // Value
    ctx.fillStyle = dark ? "#f8fafc" : "#0f172a";
    ctx.font = "800 46px Arial, Helvetica, sans-serif";
    ctx.fillText(value, 24, 114);

    // Subtle border
    ctx.strokeStyle = dark ? "rgba(148,163,184,0.35)" : "rgba(255,255,255,0.9)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(6, 6, 244, 132, 22);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function createBadgeTexture(text: string, bg: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(8, 8, 240, 80, 40);
    ctx.fill();

    ctx.strokeStyle = "rgba(255,255,255,0.65)";
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "700 40px Arial, Helvetica, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 128, 50);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createDashboardPanelTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 680;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Midnight-slate glass dashboard face
    const grad = ctx.createLinearGradient(0, 0, 1024, 680);
    grad.addColorStop(0, "rgba(28, 32, 41, 0.96)");
    grad.addColorStop(0.55, "rgba(24, 28, 37, 0.95)");
    grad.addColorStop(1, "rgba(15, 19, 28, 0.96)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 680);

    ctx.fillStyle = "rgba(223, 226, 239, 0.05)";
    ctx.fillRect(0, 0, 1024, 72);

    ["#F9BB68", "#DFE2EF", "#95D2C8"].forEach((color, idx) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(46 + idx * 28, 36, 8, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = "rgba(223, 226, 239, 0.08)";
    ctx.beginPath();
    ctx.roundRect(690, 18, 220, 36, 18);
    ctx.fill();
    ctx.fillStyle = "#D4C4B2";
    ctx.font = "500 18px monospace";
    ctx.fillText("KPI Search", 714, 42);

    ctx.fillStyle = "#ED8C6D";
    ctx.beginPath();
    ctx.arc(954, 36, 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(212, 196, 178, 0.14)";
    ctx.lineWidth = 2;
    [
      [40, 98, 290, 210],
      [356, 98, 300, 210],
      [682, 98, 302, 210],
    ].forEach(([x, y, w, h]) => {
      ctx.fillStyle = "rgba(223, 226, 239, 0.03)";
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 18);
      ctx.fill();
      ctx.stroke();
    });

    ctx.strokeStyle = "rgba(212, 196, 178, 0.1)";
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 6; i++) {
      const y = 340 + i * 50;
      ctx.beginPath();
      ctx.moveTo(46, y);
      ctx.lineTo(978, y);
      ctx.stroke();
    }

    ctx.fillStyle = "#DFE2EF";
    ctx.font = "600 19px monospace";
    ctx.fillText("PERFORMANCE & QUALITY TREND", 52, 368);

    ctx.fillStyle = "#095048";
    ctx.beginPath();
    ctx.roundRect(780, 94, 184, 34, 17);
    ctx.fill();
    ctx.fillStyle = "#95D2C8";
    ctx.font = "600 15px monospace";
    ctx.textAlign = "center";
    ctx.fillText("OPERATIONS", 872, 116);
    ctx.textAlign = "left";
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

const AnimatedBar: React.FC<{ bar: TBarDef; zOffset: number }> = ({
  bar,
  zOffset,
}) => {
  return (
    <group position={[bar.x, -0.02, zOffset]}>
      <RoundedBox
        args={[0.23, bar.baseHeight, 0.23]}
        radius={0.03}
        smoothness={4}
        position={[0, bar.baseHeight / 2, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={bar.color}
          emissive={bar.emissive}
          emissiveIntensity={0.32}
          roughness={0.22}
          metalness={0.2}
        />
      </RoundedBox>
    </group>
  );
};

const SegmentedDonut: React.FC<{
  position: [number, number, number];
  scale?: number;
}> = ({ position, scale = 1 }) => {
  return (
    <group position={position} scale={scale}>
      {DONUT_SEGMENTS.map((seg, idx) => (
        <mesh
          key={`donut-seg-${idx}`}
          rotation={[0, 0, seg.start]}
          castShadow
        >
          <torusGeometry args={[0.38, 0.11, 20, 36, seg.length]} />
          <meshStandardMaterial
            color={seg.color}
            emissive={seg.emissive}
            emissiveIntensity={0.28}
            roughness={0.22}
            metalness={0.25}
          />
        </mesh>
      ))}
    </group>
  );
};

const FloatingRing: React.FC<{
  position: [number, number, number];
  colorA: string;
  colorB: string;
  radius?: number;
  tube?: number;
  speed?: number;
}> = ({ position, colorA, colorB, radius = 0.26, tube = 0.065 }) => {
  return (
    <group position={position} rotation={[0.48, 0.32, 0]}>
      <mesh rotation={[0, 0, 0]}>
        <torusGeometry args={[radius, tube, 16, 32, Math.PI * 1.15]} />
        <meshStandardMaterial
          color={colorA}
          emissive={colorA}
          emissiveIntensity={0.25}
          roughness={0.22}
          metalness={0.3}
        />
      </mesh>
      <mesh rotation={[0, 0, Math.PI * 1.2]}>
        <torusGeometry args={[radius, tube, 16, 32, Math.PI * 0.72]} />
        <meshStandardMaterial
          color={colorB}
          emissive={colorB}
          emissiveIntensity={0.25}
          roughness={0.22}
          metalness={0.3}
        />
      </mesh>
    </group>
  );
};

const AreaTrendChart: React.FC<{ position: [number, number, number] }> = ({
  position,
}) => {
  const points = useMemo<[number, number, number][]>(
    () => [
      [-1.05, 0.08, 0],
      [-0.72, 0.38, 0],
      [-0.4, 0.28, 0],
      [-0.08, 0.54, 0],
      [0.24, 0.42, 0],
      [0.56, 0.68, 0],
      [0.88, 0.48, 0],
    ],
    []
  );

  const areaGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(points[0][0], 0);
    points.forEach(([x, y]) => shape.lineTo(x, y));
    shape.lineTo(points[points.length - 1][0], 0);
    shape.closePath();

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.03,
      bevelEnabled: false,
    });
  }, [points]);

  useEffect(() => {
    return () => {
      areaGeometry.dispose();
    };
  }, [areaGeometry]);

  return (
    <group position={position}>
      <mesh geometry={areaGeometry}>
        <meshStandardMaterial
          color="#95D2C8"
          emissive="#095048"
          emissiveIntensity={0.45}
          transparent
          opacity={0.38}
          roughness={0.35}
        />
      </mesh>
      <Line
        points={points.map(([x, y]) => [x, y, 0.04])}
        color="#F9BB68"
        lineWidth={3}
      />
      {points.map(([x, y], idx) => (
        <mesh key={`node-${idx}`} position={[x, y, 0.045]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? "#DFE2EF" : "#F9BB68"}
            emissive={idx % 2 === 0 ? "#95D2C8" : "#D49B4B"}
            emissiveIntensity={0.65}
          />
        </mesh>
      ))}
    </group>
  );
};

const DashboardScene: React.FC<{ compact?: boolean }> = ({
  compact = false,
}) => {
  const { size } = useThree();
  const isNarrow = compact || size.width < 640;
  const panelTexture = useMemo(() => createDashboardPanelTexture(), []);
  const kpiTeamTexture = useMemo(
    () => createLabelTexture("TEAM LED", "20+", "#F9BB68", true),
    []
  );
  const kpiExpTexture = useMemo(
    () => createLabelTexture("EXPERIENCE", "5+ Yrs", "#095048", false),
    []
  );
  const kpiQaTexture = useMemo(
    () => createLabelTexture("QA FOCUS", "2 Yrs", "#D49B4B", false),
    []
  );
  const badgeTexture = useMemo(
    () => createBadgeTexture("+KPI", "#D49B4B"),
    []
  );

  useEffect(() => {
    return () => {
      panelTexture.dispose();
      kpiTeamTexture.dispose();
      kpiExpTexture.dispose();
      kpiQaTexture.dispose();
      badgeTexture.dispose();
    };
  }, [panelTexture, kpiTeamTexture, kpiExpTexture, kpiQaTexture, badgeTexture]);

  const particles = useMemo(
    () =>
      [
        { pos: [-2.65, 1.35, -0.2], color: "#F9BB68", r: 0.055 },
        { pos: [2.75, 1.45, -0.35], color: "#95D2C8", r: 0.06 },
        { pos: [-2.85, -0.45, 0.35], color: "#DFE2EF", r: 0.05 },
        { pos: [2.65, -0.65, 0.25], color: "#ED8C6D", r: 0.05 },
        { pos: [0.35, 1.92, -0.15], color: "#95D2C8", r: 0.045 },
        { pos: [-1.15, 1.72, 0.2], color: "#D4C4B2", r: 0.045 },
      ] as const,
    []
  );

  return (
    <group
      scale={isNarrow ? 0.68 : 0.82}
      position={isNarrow ? [0, 0.05, 0] : [0.25, -0.62, 0]}
      rotation={[-0.08, -0.18, 0]}
    >
      {/* Back left layered glass slab */}
      <RoundedBox
        args={[3.95, 2.55, 0.07]}
        radius={0.14}
        smoothness={4}
        position={[-0.78, -0.34, -0.62]}
        rotation={[0.04, 0.12, 0.12]}
      >
        <meshStandardMaterial
          color="#27272A"
          roughness={0.35}
          metalness={0.3}
          transparent
          opacity={0.72}
        />
      </RoundedBox>

      {/* Back right layered glass slab */}
      <RoundedBox
        args={[3.4, 2.35, 0.07]}
        radius={0.14}
        smoothness={4}
        position={[0.88, -0.18, -0.42]}
        rotation={[-0.03, -0.14, -0.07]}
      >
        <meshStandardMaterial
          color="#3F3F46"
          roughness={0.32}
          metalness={0.32}
          transparent
          opacity={0.58}
        />
      </RoundedBox>

      {/* Main hero frosted-glass dashboard slab */}
      <group rotation={[-0.1, 0.04, 0.02]}>
        <RoundedBox
          args={[4.35, 2.86, 0.1]}
          radius={0.16}
          smoothness={5}
          receiveShadow
          castShadow
        >
          <meshStandardMaterial
            color="#1F2126"
            roughness={0.28}
            metalness={0.28}
            transparent
            opacity={0.94}
          />
        </RoundedBox>

        {/* Crisp Dashboard UI Face */}
        <mesh position={[0, 0, 0.055]}>
          <planeGeometry args={[4.18, 2.7]} />
          <meshStandardMaterial
            map={panelTexture}
            roughness={0.32}
            metalness={0.05}
            transparent
            opacity={0.95}
          />
        </mesh>

        {/* Crimson bottom rim accent */}
        <RoundedBox
          args={[4.12, 0.05, 0.04]}
          radius={0.02}
          position={[0, -1.42, 0.02]}
        >
          <meshStandardMaterial
            color="#D49B4B"
            emissive="#543500"
            emissiveIntensity={0.5}
            roughness={0.25}
          />
        </RoundedBox>

        {/* Bar chart base shelf */}
        <RoundedBox
          args={[3.72, 0.07, 0.42]}
          radius={0.025}
          position={[-0.07, -0.04, 0.24]}
          receiveShadow
        >
          <meshStandardMaterial
            color="#0B0B0C"
            roughness={0.32}
            metalness={0.4}
          />
        </RoundedBox>

        {/* Left 3D Bar Graph cluster (rising forward in 3D space) */}
        {LEFT_BARS.map((bar, idx) => (
          <AnimatedBar key={`left-bar-${idx}`} bar={bar} zOffset={0.25} />
        ))}

        {/* Right 3D Bar Graph cluster (ascending KPI bars) */}
        {RIGHT_BARS.map((bar, idx) => (
          <AnimatedBar key={`right-bar-${idx}`} bar={bar} zOffset={0.25} />
        ))}

        {/* Translucent 3D Area & Trend Line Graph (lower-left) */}
        <AreaTrendChart position={[-0.74, -1.16, 0.14]} />

        {/* Hero 3D Segmented Donut Chart (lower-right) */}
        <SegmentedDonut position={[1.05, -0.74, 0.28]} scale={0.95} />

        {/* Small floating toggle pills on right side */}
        <group position={[2.46, 0.56, 0.18]}>
          <RoundedBox args={[0.56, 0.2, 0.12]} radius={0.1} smoothness={4}>
            <meshStandardMaterial
              color="#95D2C8"
              emissive="#095048"
              emissiveIntensity={0.35}
              roughness={0.25}
            />
          </RoundedBox>
          <mesh position={[0.16, 0, 0.07]}>
            <sphereGeometry args={[0.085, 20, 20]} />
            <meshStandardMaterial color="#DFE2EF" roughness={0.15} />
          </mesh>
        </group>

        <group position={[2.52, -0.45, 0.22]}>
          <RoundedBox args={[0.62, 0.2, 0.12]} radius={0.1} smoothness={4}>
            <meshStandardMaterial
              color="#D49B4B"
              emissive="#543500"
              emissiveIntensity={0.35}
              roughness={0.25}
            />
          </RoundedBox>
          <mesh position={[-0.18, 0, 0.07]}>
            <sphereGeometry args={[0.085, 20, 20]} />
            <meshStandardMaterial color="#DFE2EF" roughness={0.15} />
          </mesh>
        </group>
      </group>

      {/* Floating KPI Badge (+KPI) near top-right bar */}
      <group position={[1.95, 1.02, 0.65]} rotation={[-0.08, -0.15, 0]}>
        <RoundedBox args={[0.78, 0.3, 0.08]} radius={0.12} smoothness={4}>
          <meshStandardMaterial color="#D49B4B" roughness={0.25} />
        </RoundedBox>
        <mesh position={[0, 0, 0.044]}>
          <planeGeometry args={[0.74, 0.27]} />
          <meshBasicMaterial map={badgeTexture} transparent />
        </mesh>
      </group>

      {/* Three KPI glass cards (bottom-right) */}
      <group position={[1.38, -1.62, 0.68]} rotation={[-0.25, -0.12, 0.04]}>
        <RoundedBox args={[0.84, 0.48, 0.07]} radius={0.08} smoothness={4}>
          <meshStandardMaterial color="#181C25" roughness={0.28} />
        </RoundedBox>
        <mesh position={[0, 0, 0.04]}>
          <planeGeometry args={[0.8, 0.44]} />
          <meshBasicMaterial map={kpiTeamTexture} transparent />
        </mesh>
      </group>

      <group position={[2.28, -1.5, 0.54]} rotation={[-0.25, -0.18, 0.02]}>
        <RoundedBox args={[0.84, 0.48, 0.07]} radius={0.08} smoothness={4}>
          <meshStandardMaterial color="#DFE2EF" roughness={0.25} />
        </RoundedBox>
        <mesh position={[0, 0, 0.04]}>
          <planeGeometry args={[0.8, 0.44]} />
          <meshBasicMaterial map={kpiExpTexture} transparent />
        </mesh>
      </group>

      <group position={[2.98, -1.26, 0.34]} rotation={[-0.25, -0.24, 0]}>
        <RoundedBox args={[0.78, 0.45, 0.07]} radius={0.08} smoothness={4}>
          <meshStandardMaterial color="#DFE2EF" roughness={0.25} />
        </RoundedBox>
        <mesh position={[0, 0, 0.04]}>
          <planeGeometry args={[0.74, 0.41]} />
          <meshBasicMaterial map={kpiQaTexture} transparent />
        </mesh>
      </group>

      {/* Left toggle pill */}
      <group position={[-2.58, 0.72, 0.28]} rotation={[0.1, 0.22, 0.1]}>
        <RoundedBox args={[0.56, 0.2, 0.12]} radius={0.1} smoothness={4}>
          <meshStandardMaterial
            color="#ED8C6D"
            emissive="#5A1B05"
            emissiveIntensity={0.35}
            roughness={0.25}
          />
        </RoundedBox>
        <mesh position={[0.16, 0, 0.07]}>
          <sphereGeometry args={[0.085, 20, 20]} />
          <meshStandardMaterial color="#DFE2EF" roughness={0.15} />
        </mesh>
      </group>

      {/* Orbiting 3D torus/donut rings */}
      <FloatingRing
        position={[0.78, 1.88, 0.15]}
        colorA="#F9BB68"
        colorB="#DFE2EF"
        radius={0.28}
        tube={0.07}
        speed={0.95}
      />
      <FloatingRing
        position={[0.05, 1.56, 0.42]}
        colorA="#95D2C8"
        colorB="#DFE2EF"
        radius={0.22}
        tube={0.055}
        speed={1.2}
      />
      <FloatingRing
        position={[-2.42, 0.12, 0.48]}
        colorA="#95D2C8"
        colorB="#504538"
        radius={0.22}
        tube={0.055}
        speed={0.85}
      />
      <FloatingRing
        position={[0.85, -1.78, 0.35]}
        colorA="#ED8C6D"
        colorB="#95D2C8"
        radius={0.24}
        tube={0.058}
        speed={1.05}
      />

      {/* Ambient static accent spheres */}
      {particles.map((pt, idx) => (
        <mesh
          key={`pt-${idx}`}
          position={[pt.pos[0], pt.pos[1], pt.pos[2]]}
        >
          <sphereGeometry args={[pt.r, 16, 16]} />
          <meshStandardMaterial
            color={pt.color}
            emissive={pt.color}
            emissiveIntensity={0.75}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
};

const AnalyticsDashboardCanvas: React.FC<{ compact?: boolean }> = ({
  compact = false,
}) => {
  return (
    <Canvas
      frameloop="demand"
      shadows={false}
      dpr={[1, 1.5]}
      camera={{
        position: compact ? [0.25, 0.45, 9.2] : [0.3, 0.75, 8.8],
        fov: compact ? 38 : 36,
      }}
      gl={{ preserveDrawingBuffer: false, antialias: true, alpha: true, powerPreference: "low-power" }}
    >
      <ambientLight intensity={0.9} />
      <hemisphereLight intensity={0.75} color="#DFE2EF" groundColor="#0A0E17" />
      <directionalLight
        position={[5, 8, 6]}
        intensity={1.65}
        color="#F9BB68"
      />
      <pointLight position={[-5, 3, 4]} intensity={1.0} color="#D49B4B" />
      <pointLight position={[5, -1, 4]} intensity={0.95} color="#95D2C8" />
      <pointLight position={[0, 4, -3]} intensity={0.55} color="#DFE2EF" />

      <Suspense fallback={<CanvasLoader />}>
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          enableDamping
          dampingFactor={0.07}
        />
        <DashboardScene compact={compact} />
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

export default AnalyticsDashboardCanvas;
