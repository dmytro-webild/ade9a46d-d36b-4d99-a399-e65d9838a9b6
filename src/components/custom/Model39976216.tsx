/* eslint-disable */
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';

function createSolarCellTexture(): {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const width = 512;
  const height = 1024;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = width;
  colorCanvas.height = height;
  const ctx = colorCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = width;
  roughCanvas.height = height;
  const rCtx = roughCanvas.getContext('2d')!;

  // Base dark backing
  ctx.fillStyle = '#071124';
  ctx.fillRect(0, 0, width, height);

  rCtx.fillStyle = '#222222';
  rCtx.fillRect(0, 0, width, height);

  const cols = 4;
  const rows = 10;
  const pad = 8;
  const cellW = (width - pad * (cols + 1)) / cols;
  const cellH = (height - pad * (rows + 1)) / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = pad + c * (cellW + pad);
      const y = pad + r * (cellH + pad);

      // Photovoltaic silicon gradient
      const grad = ctx.createLinearGradient(x, y, x + cellW, y + cellH);
      grad.addColorStop(0, '#0a2352');
      grad.addColorStop(0.5, '#103778');
      grad.addColorStop(1, '#081b40');

      // Chamfered cell shape
      const cut = 8;
      ctx.beginPath();
      ctx.moveTo(x + cut, y);
      ctx.lineTo(x + cellW - cut, y);
      ctx.lineTo(x + cellW, y + cut);
      ctx.lineTo(x + cellW, y + cellH - cut);
      ctx.lineTo(x + cellW - cut, y + cellH);
      ctx.lineTo(x + cut, y + cellH);
      ctx.lineTo(x, y + cellH - cut);
      ctx.lineTo(x, y + cut);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // Glossy cell roughness
      rCtx.fillStyle = '#141414';
      rCtx.fillRect(x, y, cellW, cellH);

      // Fine horizontal micro-grid lines
      ctx.strokeStyle = 'rgba(130, 195, 255, 0.18)';
      ctx.lineWidth = 1;
      for (let i = 1; i < 6; i++) {
        const ly = y + (cellH / 6) * i;
        ctx.beginPath();
        ctx.moveTo(x + 2, ly);
        ctx.lineTo(x + cellW - 2, ly);
        ctx.stroke();
      }

      // Vertical silver busbars
      ctx.strokeStyle = 'rgba(205, 230, 255, 0.55)';
      ctx.lineWidth = 2;
      for (const bx of [x + cellW * 0.28, x + cellW * 0.72]) {
        ctx.beginPath();
        ctx.moveTo(bx, y + 2);
        ctx.lineTo(bx, y + cellH - 2);
        ctx.stroke();

        rCtx.fillStyle = '#555555';
        rCtx.fillRect(bx - 1, y, 2, cellH);
      }
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  const bumpMap = new THREE.CanvasTexture(roughCanvas);

  return { map, roughnessMap, bumpMap };
}

function createHullBumpTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  // Subtle aerospace panel seams
  ctx.strokeStyle = '#383838';
  ctx.lineWidth = 3;
  for (let i = 64; i < size; i += 128) {
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.stroke();
  }

  // Micro rivets/fasteners
  ctx.fillStyle = '#a8a8a8';
  for (let y = 64; y < size; y += 128) {
    for (let x = 64; x < size; x += 128) {
      ctx.beginPath();
      ctx.arc(x + 12, y + 12, 2.5, 0, Math.PI * 2);
      ctx.arc(x - 12, y + 12, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function createFoilBumpTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#777777';
  ctx.fillRect(0, 0, size, size);

  // Crinkled multi-layer thermal insulation pattern
  for (let i = 0; i < 280; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 8 + Math.random() * 22;
    const shade = Math.floor(85 + Math.random() * 110);
    const grad = ctx.createRadialGradient(x, y, 1, x, y, r);
    grad.addColorStop(0, `rgba(${shade}, ${shade}, ${shade}, 0.45)`);
    grad.addColorStop(1, 'rgba(120, 120, 120, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

interface SolarWingProps {
  side: 1 | -1;
  materials: {
    frame: THREE.MeshStandardMaterial;
    darkMetal: THREE.MeshStandardMaterial;
    solarCell: THREE.MeshPhysicalMaterial;
    blueGlow: THREE.MeshStandardMaterial;
    chrome: THREE.MeshPhysicalMaterial;
  };
}

function SolarWing({ side, materials }: SolarWingProps) {
  const panelCount = 3;
  const panelWidth = 0.78;
  const panelHeight = 1.52;
  const panelGap = 0.08;
  const rootOffset = 0.92;

  return (
    <group position={[side * 0.65, 0, 0]}>
      {/* Motorized rotary gimbal joint attached to hull */}
      <mesh
        rotation={[0, 0, Math.PI / 2]}
        position={[side * 0.12, 0, 0]}
        material={materials.darkMetal}
      >
        <cylinderGeometry args={[0.14, 0.16, 0.24, 24]} />
      </mesh>

      {/* Glowing blue gimbal collar */}
      <mesh
        rotation={[0, 0, Math.PI / 2]}
        position={[side * 0.18, 0, 0]}
        material={materials.blueGlow}
      >
        <torusGeometry args={[0.145, 0.014, 12, 32]} />
      </mesh>

      {/* Central deployment boom */}
      <mesh
        rotation={[0, 0, Math.PI / 2]}
        position={[side * 0.42, 0, 0]}
        material={materials.chrome}
      >
        <cylinderGeometry args={[0.042, 0.042, 0.62, 16]} />
      </mesh>

      {/* Yoke struts connecting boom to first solar panel */}
      {[-1, 1].map((dir) => (
        <mesh
          key={dir}
          position={[side * 0.68, dir * 0.26, 0]}
          rotation={[0, 0, side * dir * -0.68]}
          material={materials.frame}
        >
          <cylinderGeometry args={[0.02, 0.02, 0.58, 12]} />
        </mesh>
      ))}

      {/* Articulated panel array tilted slightly toward viewer */}
      <group rotation={[0.28, 0, 0]}>
        {/* Longitudinal spine bar behind panels */}
        <mesh
          rotation={[0, 0, Math.PI / 2]}
          position={[
            side * (rootOffset + (panelCount * (panelWidth + panelGap)) / 2 - 0.05),
            0,
            -0.04,
          ]}
          material={materials.darkMetal}
        >
          <cylinderGeometry
            args={[0.024, 0.024, panelCount * (panelWidth + panelGap) + 0.1, 12]}
          />
        </mesh>

        {Array.from({ length: panelCount }).map((_, idx) => {
          const xPos =
            side * (rootOffset + panelWidth / 2 + idx * (panelWidth + panelGap));
          const hingeX =
            side * (rootOffset + idx * (panelWidth + panelGap) - panelGap / 2);

          return (
            <group key={idx}>
              {/* Inter-panel hinges */}
              {idx > 0 &&
                [-0.52, 0.52].map((hy, hIdx) => (
                  <group key={hIdx} position={[hingeX, hy, 0]}>
                    <mesh
                      rotation={[0, 0, Math.PI / 2]}
                      material={materials.chrome}
                    >
                      <cylinderGeometry args={[0.022, 0.022, 0.11, 12]} />
                    </mesh>
                    <mesh material={materials.blueGlow}>
                      <sphereGeometry args={[0.024, 12, 12]} />
                    </mesh>
                  </group>
                ))}

              {/* Metallic panel frame */}
              <group position={[xPos, 0, 0]}>
                <RoundedBox
                  args={[panelWidth, panelHeight, 0.036]}
                  radius={0.014}
                  smoothness={4}
                  material={materials.frame}
                />

                {/* Front photovoltaic cell surface */}
                <mesh position={[0, 0, 0.019]} material={materials.solarCell}>
                  <planeGeometry args={[panelWidth - 0.055, panelHeight - 0.065]} />
                </mesh>

                {/* Rear photovoltaic cell surface */}
                <mesh
                  position={[0, 0, -0.019]}
                  rotation={[0, Math.PI, 0]}
                  material={materials.solarCell}
                >
                  <planeGeometry args={[panelWidth - 0.055, panelHeight - 0.065]} />
                </mesh>

                {/* Top & bottom glowing blue energy bus strips */}
                {[-1, 1].map((edge) => (
                  <mesh
                    key={edge}
                    position={[0, edge * (panelHeight / 2 - 0.016), 0]}
                    material={materials.blueGlow}
                  >
                    <boxGeometry args={[panelWidth - 0.08, 0.014, 0.042]} />
                  </mesh>
                ))}
              </group>
            </group>
          );
        })}

        {/* Wingtip navigation beacon */}
        <mesh
          position={[
            side *
              (rootOffset +
                panelCount * (panelWidth + panelGap) -
                panelGap +
                0.03),
            0,
            0,
          ]}
          material={materials.blueGlow}
        >
          <capsuleGeometry args={[0.018, 0.36, 8, 16]} />
        </mesh>
      </group>
    </group>
  );
}

export function Model39976216() {
  const glowMaterialRef = useRef<THREE.MeshStandardMaterial | null>(null);

  const materials = useMemo(() => {
    const solarTex = createSolarCellTexture();
    const hullBump = createHullBumpTexture();
    const foilBump = createFoilBumpTexture();

    const hullTitanium = new THREE.MeshPhysicalMaterial({
      name: 'satellite_hull_titanium',
      color: new THREE.Color('#cfd7e2'),
      metalness: 0.92,
      roughness: 0.22,
      clearcoat: 0.35,
      clearcoatRoughness: 0.2,
      bumpMap: hullBump,
      bumpScale: 0.008,
    });

    const chrome = new THREE.MeshPhysicalMaterial({
      name: 'satellite_polished_chrome',
      color: new THREE.Color('#eef4fc'),
      metalness: 0.98,
      roughness: 0.09,
      reflectivity: 1,
    });

    const darkMetal = new THREE.MeshStandardMaterial({
      name: 'satellite_dark_alloy',
      color: new THREE.Color('#1d2430'),
      metalness: 0.85,
      roughness: 0.36,
    });

    const frame = new THREE.MeshStandardMaterial({
      name: 'solar_panel_frame_aluminum',
      color: new THREE.Color('#aeb9c7'),
      metalness: 0.9,
      roughness: 0.26,
    });

    const thermalGold = new THREE.MeshPhysicalMaterial({
      name: 'thermal_insulation_gold_foil',
      color: new THREE.Color('#e8a938'),
      metalness: 0.96,
      roughness: 0.24,
      bumpMap: foilBump,
      bumpScale: 0.018,
      clearcoat: 0.25,
    });

    const solarCell = new THREE.MeshPhysicalMaterial({
      name: 'photovoltaic_solar_cells',
      map: solarTex.map,
      roughnessMap: solarTex.roughnessMap,
      bumpMap: solarTex.bumpMap,
      bumpScale: 0.004,
      metalness: 0.45,
      roughness: 0.16,
      clearcoat: 0.85,
      clearcoatRoughness: 0.08,
    });

    const blueGlow = new THREE.MeshStandardMaterial({
      name: 'glowing_blue_plasma_accents',
      color: new THREE.Color('#38b6ff'),
      emissive: new THREE.Color('#00a2ff'),
      emissiveIntensity: 2.6,
      metalness: 0.1,
      roughness: 0.15,
    });

    const sensorLens = new THREE.MeshPhysicalMaterial({
      name: 'optical_sensor_sapphire_lens',
      color: new THREE.Color('#061a38'),
      emissive: new THREE.Color('#004c99'),
      emissiveIntensity: 0.7,
      metalness: 0.2,
      roughness: 0.04,
      clearcoat: 1,
      clearcoatRoughness: 0.02,
    });

    const dishReflector = new THREE.MeshPhysicalMaterial({
      name: 'parabolic_dish_reflector',
      color: new THREE.Color('#dfe6f0'),
      metalness: 0.94,
      roughness: 0.16,
      side: THREE.DoubleSide,
    });

    return {
      hullTitanium,
      chrome,
      darkMetal,
      frame,
      thermalGold,
      solarCell,
      blueGlow,
      sensorLens,
      dishReflector,
    };
  }, []);

  glowMaterialRef.current = materials.blueGlow;

  // Parabolic dish lathe profile
  const dishGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [];
    const radius = 0.62;
    const segments = 24;
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const r = t * radius;
      const y = 0.36 * (r * r);
      points.push(new THREE.Vector2(r, y));
    }
    return new THREE.LatheGeometry(points, 48);
  }, []);

  useFrame(({ clock }) => {
    if (glowMaterialRef.current) {
      glowMaterialRef.current.emissiveIntensity =
        2.4 + Math.sin(clock.getElapsedTime() * 2.4) * 0.45;
    }
  });

  const octagonalAngles = useMemo(
    () => Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4),
    []
  );

  return (
    <group rotation={[0.16, -0.35, -0.08]}>
      {/* ==================== CENTRAL SPACECRAFT BUS ==================== */}
      <group>
        {/* Main sleek octagonal titanium fuselage */}
        <mesh
          rotation={[Math.PI / 2, 0, Math.PI / 8]}
          material={materials.hullTitanium}
        >
          <cylinderGeometry args={[0.68, 0.68, 1.48, 8]} />
        </mesh>

        {/* Recessed thermal gold foil insulation band in mid-bay */}
        <mesh
          rotation={[Math.PI / 2, 0, Math.PI / 8]}
          material={materials.thermalGold}
        >
          <cylinderGeometry args={[0.655, 0.655, 0.56, 16]} />
        </mesh>

        {/* Fore and aft beveled structural bulkheads */}
        {[-0.76, 0.76].map((zPos, i) => (
          <group key={i} position={[0, 0, zPos]}>
            <mesh
              rotation={[Math.PI / 2, 0, Math.PI / 8]}
              material={materials.darkMetal}
            >
              <cylinderGeometry
                args={[
                  i === 1 ? 0.56 : 0.68,
                  i === 1 ? 0.68 : 0.56,
                  0.14,
                  8,
                ]}
              />
            </mesh>
            {/* Glowing blue bulkhead ring */}
            <mesh material={materials.blueGlow}>
              <torusGeometry args={[0.63, 0.014, 12, 48]} />
            </mesh>
          </group>
        ))}

        {/* Longitudinal glowing blue energy conduits & structural ribs */}
        {octagonalAngles.map((angle, idx) => {
          const r = 0.675;
          const x = Math.cos(angle) * r;
          const y = Math.sin(angle) * r;
          return (
            <group key={idx} position={[x, y, 0]} rotation={[0, 0, angle]}>
              <mesh material={materials.chrome}>
                <boxGeometry args={[0.045, 0.055, 1.46]} />
              </mesh>
              <mesh position={[0.016, 0, 0]} material={materials.blueGlow}>
                <boxGeometry args={[0.018, 0.022, 1.38]} />
              </mesh>
            </group>
          );
        })}

        {/* Upper & lower avionics modules */}
        {[1, -1].map((dir) => (
          <group key={dir} position={[0, dir * 0.69, 0.05]}>
            <RoundedBox
              args={[0.52, 0.14, 0.74]}
              radius={0.03}
              smoothness={4}
              material={materials.hullTitanium}
            />
            {/* Heat radiator fins */}
            {[-0.22, -0.11, 0, 0.11, 0.22].map((fz, fIdx) => (
              <mesh
                key={fIdx}
                position={[0, dir * 0.075, fz]}
                material={materials.darkMetal}
              >
                <boxGeometry args={[0.42, 0.03, 0.03]} />
              </mesh>
            ))}
            {/* Glowing status strip */}
            <mesh
              position={[0, dir * 0.072, 0.31]}
              material={materials.blueGlow}
            >
              <boxGeometry args={[0.32, 0.018, 0.024]} />
            </mesh>
          </group>
        ))}

        {/* Optical earth-observation / star-tracker turret on ventral hull */}
        <group position={[0.32, -0.58, 0.36]} rotation={[0.35, 0.2, -0.3]}>
          <mesh material={materials.darkMetal}>
            <cylinderGeometry args={[0.13, 0.16, 0.22, 24]} />
          </mesh>
          <mesh position={[0, -0.11, 0]} material={materials.chrome}>
            <cylinderGeometry args={[0.135, 0.135, 0.04, 24]} />
          </mesh>
          <mesh
            position={[0, -0.125, 0]}
            rotation={[Math.PI, 0, 0]}
            material={materials.sensorLens}
          >
            <sphereGeometry args={[0.105, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2.5]} />
          </mesh>
          <mesh
            position={[0, -0.11, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            material={materials.blueGlow}
          >
            <torusGeometry args={[0.12, 0.009, 12, 32]} />
          </mesh>
        </group>
      </group>

      {/* ==================== HIGH-GAIN PARABOLIC DISH (FORE) ==================== */}
      <group position={[0, 0, 0.86]}>
        {/* Forward mounting collar */}
        <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.chrome}>
          <cylinderGeometry args={[0.36, 0.46, 0.14, 32]} />
        </mesh>

        {/* Gold foil thermal hub behind dish */}
        <mesh
          position={[0, 0, 0.08]}
          rotation={[Math.PI / 2, 0, 0]}
          material={materials.thermalGold}
        >
          <cylinderGeometry args={[0.22, 0.26, 0.12, 24]} />
        </mesh>

        {/* Main parabolic dish reflector */}
        <group position={[0, 0, 0.14]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh geometry={dishGeometry} material={materials.dishReflector} />

          {/* Outer rim ring */}
          <mesh
            position={[0, 0.36 * 0.62 * 0.62, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            material={materials.chrome}
          >
            <torusGeometry args={[0.62, 0.018, 16, 48]} />
          </mesh>

          {/* Glowing blue inner telemetry ring */}
          <mesh
            position={[0, 0.36 * 0.42 * 0.42 + 0.006, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            material={materials.blueGlow}
          >
            <torusGeometry args={[0.42, 0.009, 12, 48]} />
          </mesh>

          {/* Central dish feed base */}
          <mesh position={[0, 0.04, 0]} material={materials.darkMetal}>
            <cylinderGeometry args={[0.11, 0.14, 0.08, 24]} />
          </mesh>

          {/* Tripod feed-horn struts */}
          {[0, (2 * Math.PI) / 3, (4 * Math.PI) / 3].map((ang, sIdx) => {
            const rMid = 0.27;
            return (
              <group key={sIdx} rotation={[0, ang, 0]}>
                <mesh
                  position={[rMid, 0.25, 0]}
                  rotation={[0, 0, 0.56]}
                  material={materials.chrome}
                >
                  <cylinderGeometry args={[0.012, 0.012, 0.52, 10]} />
                </mesh>
              </group>
            );
          })}

          {/* Focal transceiver receiver capsule & glowing blue emitter */}
          <group position={[0, 0.48, 0]}>
            <mesh material={materials.darkMetal}>
              <cylinderGeometry args={[0.065, 0.085, 0.12, 24]} />
            </mesh>
            <mesh position={[0, -0.065, 0]} material={materials.blueGlow}>
              <sphereGeometry args={[0.048, 16, 16]} />
            </mesh>
            <mesh position={[0, 0.11, 0]} material={materials.chrome}>
              <cylinderGeometry args={[0.008, 0.018, 0.16, 12]} />
            </mesh>
            <mesh position={[0, 0.19, 0]} material={materials.blueGlow}>
              <sphereGeometry args={[0.02, 12, 12]} />
            </mesh>
          </group>
        </group>

        {/* Auxiliary comms whip antennas around forward rim */}
        {[Math.PI / 4, (5 * Math.PI) / 4].map((ang, aIdx) => (
          <group
            key={aIdx}
            position={[Math.cos(ang) * 0.56, Math.sin(ang) * 0.56, -0.05]}
            rotation={[-0.25 * Math.sin(ang), 0.25 * Math.cos(ang), 0]}
          >
            <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.darkMetal}>
              <cylinderGeometry args={[0.028, 0.035, 0.08, 12]} />
            </mesh>
            <mesh
              position={[0, 0, 0.26]}
              rotation={[Math.PI / 2, 0, 0]}
              material={materials.chrome}
            >
              <cylinderGeometry args={[0.006, 0.014, 0.48, 10]} />
            </mesh>
            <mesh position={[0, 0, 0.51]} material={materials.blueGlow}>
              <sphereGeometry args={[0.018, 12, 12]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ==================== ION PROPULSION THRUSTER (AFT) ==================== */}
      <group position={[0, 0, -0.86]}>
        {/* Aft engine housing */}
        <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.darkMetal}>
          <cylinderGeometry args={[0.46, 0.38, 0.18, 24]} />
        </mesh>

        {/* Main magnetic Hall-effect ion thruster bell */}
        <mesh
          position={[0, 0, -0.18]}
          rotation={[Math.PI / 2, 0, 0]}
          material={materials.hullTitanium}
        >
          <cylinderGeometry args={[0.28, 0.36, 0.24, 32, 1, true]} />
        </mesh>

        {/* Concentric glowing blue Hall-effect ion rings inside thruster */}
        <mesh position={[0, 0, -0.22]} material={materials.blueGlow}>
          <torusGeometry args={[0.22, 0.024, 16, 48]} />
        </mesh>
        <mesh position={[0, 0, -0.2]} material={materials.blueGlow}>
          <torusGeometry args={[0.11, 0.018, 16, 36]} />
        </mesh>
        <mesh
          position={[0, 0, -0.18]}
          rotation={[Math.PI / 2, 0, 0]}
          material={materials.blueGlow}
        >
          <cylinderGeometry args={[0.05, 0.05, 0.08, 16]} />
        </mesh>

        {/* Four attitude-control RCS micro-thruster clusters */}
        {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((ang, idx) => (
          <group
            key={idx}
            position={[Math.cos(ang) * 0.48, Math.sin(ang) * 0.48, 0.02]}
            rotation={[0, 0, ang]}
          >
            <mesh material={materials.darkMetal}>
              <boxGeometry args={[0.1, 0.08, 0.12]} />
            </mesh>
            <mesh
              position={[0.07, 0, 0]}
              rotation={[0, 0, -Math.PI / 2]}
              material={materials.chrome}
            >
              <coneGeometry args={[0.028, 0.06, 12]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ==================== DEPLOYED SOLAR PANEL WINGS ==================== */}
      <SolarWing side={1} materials={materials} />
      <SolarWing side={-1} materials={materials} />
    </group>
  );
}

export default Model39976216;
