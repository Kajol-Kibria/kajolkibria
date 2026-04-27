'use client';
import { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const PARTICLE_COUNT = 12000;

// ─── SHAPE GENERATORS ─────────────────────────────────────────────────────────

function createSphere() {
  const p = new Float32Array(PARTICLE_COUNT * 3);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 2 - 1);
    const r = 15 + Math.random() * 60;
    p[i*3]   = r * Math.sin(phi) * Math.cos(theta);
    p[i*3+1] = r * Math.sin(phi) * Math.sin(theta);
    p[i*3+2] = r * Math.cos(phi);
  }
  return p;
}

function createDNA() {
  const p = new Float32Array(PARTICLE_COUNT * 3);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const strand = Math.random() > 0.5;
    const t = (i / PARTICLE_COUNT) * Math.PI * 10;
    const off = strand ? 0 : Math.PI;
    const z = (t / (Math.PI * 10)) * 150 - 75;
    p[i*3]   = 25 * Math.cos(t + off) + (Math.random() * 4 - 2);
    p[i*3+1] = 25 * Math.sin(t + off) + (Math.random() * 4 - 2);
    p[i*3+2] = z;
  }
  return p;
}

function createRNA() {
  const p = new Float32Array(PARTICLE_COUNT * 3);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const t = (i / PARTICLE_COUNT) * Math.PI * 12;
    const r = 30 + Math.sin(t * 0.4) * 20;
    const z = (t / (Math.PI * 12)) * 140 - 70;
    p[i*3]   = r * Math.cos(t) + (Math.random() * 6 - 3);
    p[i*3+1] = r * Math.sin(t) + (Math.random() * 6 - 3);
    p[i*3+2] = z + Math.sin(t * 2) * 15;
  }
  return p;
}

function createChromosome() {
  const p = new Float32Array(PARTICLE_COUNT * 3);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const arm = Math.random() > 0.5;
    const t = (Math.random() * 2 - 1) * 45;
    const pinch = Math.max(0.3, Math.pow(Math.abs(t) / 45, 0.4));
    const r = Math.random() * 15 * pinch;
    const angle = Math.random() * Math.PI * 2;
    p[i*3]   = t * 0.5 + r * Math.cos(angle);
    p[i*3+1] = t * (arm ? 1 : -1) + r * Math.sin(angle);
    p[i*3+2] = (Math.random() - 0.5) * 10 + r * Math.sin(angle);
  }
  return p;
}

function createCellDivision() {
  const p = new Float32Array(PARTICLE_COUNT * 3);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const c1 = Math.random() > 0.5;
    const cx = c1 ? -30 : 30;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 2 - 1);
    const rx = 25 + Math.random() * 10;
    const ry = 30 + Math.random() * 12;
    const rz = 30 + Math.random() * 12;
    let px = rx * Math.sin(phi) * Math.cos(theta);
    let py = ry * Math.sin(phi) * Math.sin(theta);
    const pz = rz * Math.cos(phi);
    if ((c1 && px > 0) || (!c1 && px < 0)) { px *= 0.4; px += (c1 ? 15 : -15); }
    p[i*3] = cx + px; p[i*3+1] = py; p[i*3+2] = pz;
  }
  return p;
}

function createProtein() {
  const p = new Float32Array(PARTICLE_COUNT * 3);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const t = i / PARTICLE_COUNT;
    p[i*3]   = Math.sin(t*Math.PI*10)*Math.cos(t*Math.PI*5)*45 + (Math.random()*15-7.5);
    p[i*3+1] = Math.sin(t*Math.PI*8)*Math.sin(t*Math.PI*3)*45 + (Math.random()*15-7.5);
    p[i*3+2] = Math.cos(t*Math.PI*6)*45 + (Math.random()*15-7.5);
  }
  return p;
}

function createNeural() {
  const p = new Float32Array(PARTICLE_COUNT * 3);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const n = Math.floor(Math.random() * 12);
    const nx = Math.sin(n * 123) * 55, ny = Math.cos(n * 321) * 55, nz = Math.sin(n * 555) * 55;
    const t = Math.random();
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 2 - 1);
    p[i*3]   = nx + Math.sin(phi)*Math.cos(theta)*t*35;
    p[i*3+1] = ny + Math.sin(phi)*Math.sin(theta)*t*35;
    p[i*3+2] = nz + Math.cos(phi)*t*35;
  }
  return p;
}

function createVirusCapsid() {
  const p = new Float32Array(PARTICLE_COUNT * 3);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 2 - 1);
    const spike = Math.pow(Math.max(0, Math.sin(phi*6)*Math.cos(theta*6)), 5);
    const r = 35 + spike * 30;
    p[i*3]   = r*Math.sin(phi)*Math.cos(theta) + (Math.random()-0.5)*1.5;
    p[i*3+1] = r*Math.sin(phi)*Math.sin(theta) + (Math.random()-0.5)*1.5;
    p[i*3+2] = r*Math.cos(phi) + (Math.random()-0.5)*1.5;
  }
  return p;
}

function createCircos() {
  const p = new Float32Array(PARTICLE_COUNT * 3);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const theta = Math.random() * Math.PI * 2;
    const rChoice = Math.random();
    const r = rChoice < 0.33 ? 45 : rChoice < 0.66 ? 60 : 75;
    p[i*3]   = r*Math.cos(theta) + (Math.random()*5-2.5);
    p[i*3+1] = r*Math.sin(theta) + (Math.random()*5-2.5);
    p[i*3+2] = Math.random()*15 - 7.5;
  }
  return p;
}

function createTorus() {
  const p = new Float32Array(PARTICLE_COUNT * 3);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const u = Math.random() * Math.PI * 2;
    const v = Math.random() * Math.PI * 2;
    const R = 50, r2 = 18;
    p[i*3]   = (R + r2*Math.cos(v))*Math.cos(u) + (Math.random()-0.5)*3;
    p[i*3+1] = (R + r2*Math.cos(v))*Math.sin(u) + (Math.random()-0.5)*3;
    p[i*3+2] = r2*Math.sin(v) + (Math.random()-0.5)*3;
  }
  return p;
}

// ─── PER-PARTICLE COLOR GENERATION ───────────────────────────────────────────
// Each shape gets a unique color signature: base hue + tip highlight color
const SHAPE_COLORS = [
  { base: [0.06, 0.73, 0.51], tip: [0.13, 0.85, 0.87] },  // sphere: emerald→cyan
  { base: [0.38, 0.49, 1.0],  tip: [0.13, 0.85, 0.87] },  // DNA: indigo→cyan
  { base: [0.89, 0.42, 0.99], tip: [0.38, 0.49, 1.0] },   // RNA: violet→indigo
  { base: [0.98, 0.27, 0.58], tip: [0.89, 0.42, 0.99] },  // chromosome: rose→violet
  { base: [0.06, 0.73, 0.51], tip: [0.13, 0.85, 0.87] },  // cell: emerald→cyan
  { base: [1.0,  0.65, 0.13], tip: [0.98, 0.27, 0.58] },  // protein: amber→rose
  { base: [0.13, 0.85, 0.87], tip: [0.38, 0.49, 1.0] },   // neural: cyan→indigo
  { base: [0.98, 0.27, 0.58], tip: [1.0, 0.65, 0.13] },   // virus: rose→amber
  { base: [0.13, 0.85, 0.87], tip: [0.06, 0.73, 0.51] },  // circcos: cyan→emerald
  { base: [0.38, 0.49, 1.0],  tip: [0.89, 0.42, 0.99] },  // torus: indigo→violet
];

// GLSL shaders – vertex coloring, size variation, depth fog
const vertexShader = `
  precision highp float;
  attribute float size;
  attribute vec3 color;
  attribute float phase;
  
  uniform float time;
  uniform float burstStrength;

  varying vec3 vColor;
  varying float vDepth;

  void main() {
    vColor = color;

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mvPosition.z;

    // Pulsing size modulated per particle by its phase
    float pulse = 1.0 + 0.35 * sin(time * 2.0 + phase * 6.28318);
    float burstScale = 1.0 + burstStrength * 2.0;

    gl_PointSize = size * pulse * burstScale * (550.0 / max(1.0, -mvPosition.z));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = `
  precision highp float;
  varying vec3 vColor;
  varying float vDepth;

  uniform float fogNear;
  uniform float fogFar;

  void main() {
    // Soft circular particle shape
    vec2 uv = gl_PointCoord - 0.5;
    float dist = length(uv);
    if (dist > 0.5) discard;

    // Glow falloff – brighter center
    float alpha = 1.0 - smoothstep(0.0, 0.5, dist);
    alpha = pow(alpha, 1.8);

    // Depth-based fog
    float fogFactor = smoothstep(fogNear, fogFar, vDepth);
    alpha *= (1.0 - fogFactor * 0.7);

    gl_FragColor = vec4(vColor, alpha);
  }
`;

// ─── PARTICLE FIELD COMPONENT ─────────────────────────────────────────────────
function ParticleField({ theme, mousePos }) {
  const meshRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const burstRef = useRef(0);        // burst strength 0→1→0
  const lastShapeRef = useRef(0);
  const timeRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min(Math.max(window.scrollY / (total || 1), 0), 1);
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const shapes = useMemo(() => [
    createSphere(), createDNA(), createChromosome(), createCellDivision(),
    createRNA(), createNeural(), createVirusCapsid(), createProtein(),
    createCircos(), createTorus(),
  ], []);

  // Per-particle attributes computed once
  const { positions, colors, sizes, phases } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors    = new Float32Array(PARTICLE_COUNT * 3);
    const sizes     = new Float32Array(PARTICLE_COUNT);
    const phases    = new Float32Array(PARTICLE_COUNT);

    const col = SHAPE_COLORS[0];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // start at shape 0
      positions[i*3]   = shapes[0][i*3];
      positions[i*3+1] = shapes[0][i*3+1];
      positions[i*3+2] = shapes[0][i*3+2];

      // color gradient based on particle index
      const t = i / PARTICLE_COUNT;
      colors[i*3]   = col.base[0] + (col.tip[0] - col.base[0]) * t;
      colors[i*3+1] = col.base[1] + (col.tip[1] - col.base[1]) * t;
      colors[i*3+2] = col.base[2] + (col.tip[2] - col.base[2]) * t;

      sizes[i]  = 0.3 + Math.random() * 0.9;   // varied sizes
      phases[i] = Math.random();               // random pulse phase
    }
    return { positions, colors, sizes, phases };
  }, [shapes]);

  const uniforms = useMemo(() => ({
    time:         { value: 0 },
    burstStrength:{ value: 0 },
    fogNear:      { value: 60 },
    fogFar:       { value: 180 },
  }), []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    timeRef.current = time;

    const geo = meshRef.current.geometry;
    const posArr = geo.attributes.position.array;
    const colArr = geo.attributes.color.array;

    const sections = shapes.length - 1;
    const targetIndex = Math.round(scrollProgress * sections);
    const targetShape = shapes[targetIndex];
    const targetColDef = SHAPE_COLORS[targetIndex];

    // Detect shape change → trigger burst
    if (lastShapeRef.current !== targetIndex) {
      burstRef.current = 1.0;
      lastShapeRef.current = targetIndex;
    }

    // Decay burst
    burstRef.current = Math.max(0, burstRef.current - delta * 1.5);
    uniforms.burstStrength.value = burstRef.current;
    uniforms.time.value = time;

    // Mouse repulsion (world-space, z=0 plane)
    const mx = (mousePos.current.x / window.innerWidth  * 2 - 1) * 80;
    const my = -(mousePos.current.y / window.innerHeight * 2 - 1) * 80;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;

      // Color lerp toward target shape color
      const t = i / PARTICLE_COUNT;
      const tc0 = targetColDef.base[0] + (targetColDef.tip[0] - targetColDef.base[0]) * t;
      const tc1 = targetColDef.base[1] + (targetColDef.tip[1] - targetColDef.base[1]) * t;
      const tc2 = targetColDef.base[2] + (targetColDef.tip[2] - targetColDef.base[2]) * t;
      colArr[i3]   += (tc0 - colArr[i3])   * delta * 1.5;
      colArr[i3+1] += (tc1 - colArr[i3+1]) * delta * 1.5;
      colArr[i3+2] += (tc2 - colArr[i3+2]) * delta * 1.5;

      // Swarm noise
      const noise = Math.sin(time * 0.4 + i * 0.05) * 0.6;
      const targetX = targetShape[i3]   + noise * 1.2;
      const targetY = targetShape[i3+1] + noise * 1.2;
      const targetZ = targetShape[i3+2] + noise * 0.8;

      // Idle drift
      const idle = Math.cos(time * 0.5 + i * 0.3) * 0.06;

      // Burst scatter – particles fly outward momentarily
      const burstX = posArr[i3]   * burstRef.current * 0.15;
      const burstY = posArr[i3+1] * burstRef.current * 0.15;
      const burstZ = posArr[i3+2] * burstRef.current * 0.1;

      // Mouse repulsion (XY plane only)
      const dx = posArr[i3]   - mx;
      const dy = posArr[i3+1] - my;
      const dSq = dx*dx + dy*dy;
      const repelRadius = 700; // squared radius
      let repX = 0, repY = 0;
      if (dSq < repelRadius && dSq > 0.01) {
        const strength = (1 - dSq / repelRadius) * 3.5;
        const dInv = 1 / Math.sqrt(dSq);
        repX = dx * dInv * strength;
        repY = dy * dInv * strength;
      }

      const speed = 2.8 + idle;
      posArr[i3]   += ((targetX + burstX + repX) - posArr[i3])   * delta * speed;
      posArr[i3+1] += ((targetY + burstY + repY) - posArr[i3+1]) * delta * speed;
      posArr[i3+2] += ((targetZ + burstZ)        - posArr[i3+2]) * delta * speed;
    }

    geo.attributes.position.needsUpdate = true;
    geo.attributes.color.needsUpdate    = true;

    // Slow global rotation
    meshRef.current.rotation.x -= delta * 0.025;
    meshRef.current.rotation.y -= delta * 0.04;
  });

  const blending = theme === 'light' ? THREE.NormalBlending : THREE.AdditiveBlending;

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <points ref={meshRef} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} usage={THREE.DynamicDrawUsage} />
          <bufferAttribute attach="attributes-color"    args={[colors,    3]} usage={THREE.DynamicDrawUsage} />
          <bufferAttribute attach="attributes-size"     args={[sizes,     1]} />
          <bufferAttribute attach="attributes-phase"    args={[phases,    1]} />
        </bufferGeometry>
        <shaderMaterial
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={blending}
        />
      </points>
    </group>
  );
}

// ─── EXPORT ───────────────────────────────────────────────────────────────────
export default function ParticleBackground({ theme }) {
  const mousePos = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const onMove = (e) => { mousePos.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const wrapperClass = theme === 'light'
    ? 'fixed inset-0 z-0 pointer-events-none opacity-70 mix-blend-multiply'
    : 'fixed inset-0 z-0 pointer-events-none opacity-60 mix-blend-screen';

  return (
    <div className={wrapperClass}>
      <Canvas
        camera={{ position: [0, 0, 90], fov: 60 }}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
      >
        <ParticleField theme={theme} mousePos={mousePos} />
      </Canvas>
    </div>
  );
}
