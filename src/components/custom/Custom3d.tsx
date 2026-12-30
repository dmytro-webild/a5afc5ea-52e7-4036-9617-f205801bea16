/* eslint-disable */
import React, { useMemo } from 'react';
import * as THREE from 'three';

function createTravertineTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#efe6d5';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle horizontal travertine veins
  for (let y = 0; y < 512; y += 2) {
    const variation = Math.sin(y * 0.08) * 6 + (Math.random() - 0.5) * 8;
    const r = Math.min(255, Math.max(0, 239 + variation));
    const g = Math.min(255, Math.max(0, 230 + variation));
    const b = Math.min(255, Math.max(0, 213 + variation));
    ctx.fillStyle = `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
    ctx.fillRect(0, y, 512, 2);
  }

  // Ashlar stone block mortar lines
  ctx.strokeStyle = 'rgba(180, 162, 134, 0.35)';
  ctx.lineWidth = 2;
  const rowHeight = 32;
  const colWidth = 64;
  for (let row = 0; row < 512 / rowHeight; row++) {
    const y = row * rowHeight;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();

    const offset = (row % 2) * (colWidth / 2);
    for (let x = offset; x < 512; x += colWidth) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + rowHeight);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMashrabiyaTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Warm glowing window background
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#ffcf75');
  grad.addColorStop(0.5, '#ffb84d');
  grad.addColorStop(1, '#d98218');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Intricate Islamic geometric lattice overlay
  ctx.strokeStyle = '#4a3219';
  ctx.lineWidth = 5;

  const step = 32;
  for (let x = 0; x <= 256; x += step) {
    for (let y = 0; y <= 256; y += step) {
      ctx.beginPath();
      ctx.moveTo(x - step / 2, y);
      ctx.lineTo(x, y - step / 2);
      ctx.lineTo(x + step / 2, y);
      ctx.lineTo(x, y + step / 2);
      ctx.closePath();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(x, y, step * 0.28, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // Outer window frame border
  ctx.strokeStyle = '#3b2612';
  ctx.lineWidth = 14;
  ctx.strokeRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMarblePlazaTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#f5f1ea';
  ctx.fillRect(0, 0, 512, 512);

  // Geometric courtyard inlay border
  ctx.strokeStyle = '#c5a367';
  ctx.lineWidth = 6;
  ctx.strokeRect(24, 24, 464, 464);

  ctx.strokeStyle = '#5c4b37';
  ctx.lineWidth = 3;
  ctx.strokeRect(36, 36, 440, 440);

  // Subtle tile grid
  ctx.strokeStyle = 'rgba(160, 148, 130, 0.3)';
  ctx.lineWidth = 1.5;
  for (let i = 64; i < 448; i += 48) {
    ctx.beginPath();
    ctx.moveTo(i, 40);
    ctx.lineTo(i, 472);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(40, i);
    ctx.lineTo(472, i);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPointedArchShape(width: number, height: number, archStartRatio = 0.58): THREE.Shape {
  const shape = new THREE.Shape();
  const hw = width / 2;
  const springY = height * archStartRatio;

  shape.moveTo(-hw, 0);
  shape.lineTo(hw, 0);
  shape.lineTo(hw, springY);
  shape.quadraticCurveTo(hw * 0.95, height * 0.88, 0, height);
  shape.quadraticCurveTo(-hw * 0.95, height * 0.88, -hw, springY);
  shape.closePath();
  return shape;
}

function createArchFrameGeometry(
  outerW: number,
  outerH: number,
  innerW: number,
  innerH: number,
  depth: number
): THREE.ExtrudeGeometry {
  const outer = createPointedArchShape(outerW, outerH);
  const hole = createPointedArchShape(innerW, innerH);
  outer.holes.push(hole);

  const geom = new THREE.ExtrudeGeometry(outer, {
    depth,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.012,
    bevelThickness: 0.012,
  });
  geom.translate(0, 0, -depth / 2);
  return geom;
}

function createCrescentGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const outerR = 0.14;
  const innerR = 0.11;
  const offset = 0.055;

  // Crescent via outer arc and inner offset arc
  const startAngle = -Math.PI * 0.72;
  const endAngle = Math.PI * 0.72;
  shape.absarc(0, 0, outerR, startAngle, endAngle, false);

  // Connect smoothly back along inner circle shifted up
  const pts: THREE.Vector2[] = [];
  const segments = 24;
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const angle = endAngle - t * (endAngle - startAngle);
    const x = Math.cos(angle) * innerR;
    const y = Math.sin(angle) * innerR + offset;
    pts.push(new THREE.Vector2(x, y));
  }
  for (const pt of pts) {
    shape.lineTo(pt.x, pt.y);
  }
  shape.closePath();

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.03,
    bevelEnabled: true,
    bevelSize: 0.006,
    bevelThickness: 0.006,
    bevelSegments: 2,
  });
  geom.translate(0, 0, -0.015);
  // Rotate upright so horns point upward
  geom.rotateZ(Math.PI / 2);
  return geom;
}

interface ArchedWindowProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  width?: number;
  height?: number;
  stoneMat: THREE.Material;
  windowGlowMat: THREE.Material;
  brassMat: THREE.Material;
}

function ArchedWindow({
  position,
  rotation = [0, 0, 0],
  width = 0.28,
  height = 0.46,
  stoneMat,
  windowGlowMat,
  brassMat,
}: ArchedWindowProps) {
  const frameGeom = useMemo(
    () => createArchFrameGeometry(width, height, width * 0.74, height * 0.84, 0.05),
    [width, height]
  );

  const paneGeom = useMemo(() => {
    const shape = createPointedArchShape(width * 0.76, height * 0.86);
    const g = new THREE.ExtrudeGeometry(shape, { depth: 0.02, bevelEnabled: false });
    g.translate(0, 0, -0.01);
    return g;
  }, [width, height]);

  return (
    <group position={position} rotation={rotation}>
      <mesh geometry={frameGeom} material={stoneMat} />
      <mesh geometry={paneGeom} material={windowGlowMat} position={[0, 0, -0.012]} />
      {/* Window sill */}
      <mesh material={brassMat} position={[0, -0.015, 0.02]}>
        <boxGeometry args={[width * 1.12, 0.03, 0.08]} />
      </mesh>
    </group>
  );
}

function DatePalm({
  position,
  trunkMat,
  frondMat,
  planterMat,
  brassMat,
}: {
  position: [number, number, number];
  trunkMat: THREE.Material;
  frondMat: THREE.Material;
  planterMat: THREE.Material;
  brassMat: THREE.Material;
}) {
  const fronds = useMemo(() => {
    const items: { angle: number; tilt: number; scale: number }[] = [];
    for (let i = 0; i < 10; i++) {
      items.push({
        angle: (i / 10) * Math.PI * 2,
        tilt: 0.45 + (i % 2) * 0.22,
        scale: 0.9 + (i % 3) * 0.08,
      });
    }
    return items;
  }, []);

  return (
    <group position={position}>
      {/* Octagonal marble planter */}
      <mesh material={planterMat} position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.18, 0.15, 0.16, 8]} />
      </mesh>
      <mesh material={brassMat} position={[0, 0.165, 0]}>
        <cylinderGeometry args={[0.19, 0.19, 0.02, 8]} />
      </mesh>

      {/* Segmented trunk */}
      {[0, 1, 2, 3, 4, 5].map((seg) => (
        <mesh key={seg} material={trunkMat} position={[0, 0.22 + seg * 0.11, 0]}>
          <cylinderGeometry args={[0.038 - seg * 0.002, 0.048 - seg * 0.002, 0.12, 7]} />
        </mesh>
      ))}

      {/* Crown of fronds */}
      <group position={[0, 0.88, 0]}>
        {fronds.map((f, idx) => (
          <group key={idx} rotation={[0, f.angle, 0]}>
            <mesh
              material={frondMat}
              position={[0.16 * f.scale, 0.03, 0]}
              rotation={[0, 0, -f.tilt]}
              scale={[1, 0.15, 0.35]}
            >
              <sphereGeometry args={[0.22 * f.scale, 8, 6]} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

export function Custom3d() {
  const travertineTex = useMemo(() => createTravertineTexture(), []);
  const mashrabiyaTex = useMemo(() => createMashrabiyaTexture(), []);
  const marblePlazaTex = useMemo(() => createMarblePlazaTexture(), []);

  const materials = useMemo(() => {
    const facadeLimestone = new THREE.MeshStandardMaterial({
      name: 'facade_limestone',
      map: travertineTex,
      color: '#f5ecdc',
      roughness: 0.65,
      metalness: 0.05,
    });

    const darkTravertine = new THREE.MeshStandardMaterial({
      name: 'plinth_travertine',
      color: '#d8c7ab',
      roughness: 0.55,
      metalness: 0.08,
    });

    const courtyardMarble = new THREE.MeshPhysicalMaterial({
      name: 'courtyard_marble',
      map: marblePlazaTex,
      roughness: 0.2,
      metalness: 0.05,
      clearcoat: 0.5,
      clearcoatRoughness: 0.2,
    });

    const gildedBrass = new THREE.MeshStandardMaterial({
      name: 'gilded_brass_trim',
      color: '#d4a84f',
      roughness: 0.26,
      metalness: 0.88,
    });

    const domeGold = new THREE.MeshPhysicalMaterial({
      name: 'dome_gilded_bronze',
      color: '#dfb256',
      roughness: 0.22,
      metalness: 0.9,
      clearcoat: 0.4,
      clearcoatRoughness: 0.18,
    });

    const roshanTeak = new THREE.MeshStandardMaterial({
      name: 'hijazi_roshan_teak',
      color: '#5a3a20',
      roughness: 0.5,
      metalness: 0.15,
    });

    const mashrabiyaGlow = new THREE.MeshStandardMaterial({
      name: 'mashrabiya_window_glow',
      map: mashrabiyaTex,
      emissive: new THREE.Color('#ffaa3b'),
      emissiveMap: mashrabiyaTex,
      emissiveIntensity: 0.75,
      roughness: 0.35,
      metalness: 0.2,
    });

    const lobbySanctuaryGlow = new THREE.MeshStandardMaterial({
      name: 'grand_lobby_glow',
      color: '#ffe2a8',
      emissive: new THREE.Color('#ffb347'),
      emissiveIntensity: 1.1,
      roughness: 0.2,
      metalness: 0.1,
    });

    const emeraldAccent = new THREE.MeshPhysicalMaterial({
      name: 'emerald_tile_accent',
      color: '#17594a',
      roughness: 0.25,
      metalness: 0.15,
      clearcoat: 0.6,
    });

    const palmTrunk = new THREE.MeshStandardMaterial({
      name: 'date_palm_trunk',
      color: '#6e4e32',
      roughness: 0.85,
      metalness: 0.02,
    });

    const palmFrond = new THREE.MeshStandardMaterial({
      name: 'date_palm_fronds',
      color: '#2e6939',
      roughness: 0.55,
      metalness: 0.05,
    });

    return {
      facadeLimestone,
      darkTravertine,
      courtyardMarble,
      gildedBrass,
      domeGold,
      roshanTeak,
      mashrabiyaGlow,
      lobbySanctuaryGlow,
      emeraldAccent,
      palmTrunk,
      palmFrond,
    };
  }, [travertineTex, mashrabiyaTex, marblePlazaTex]);

  const grandPortalArchGeom = useMemo(
    () => createArchFrameGeometry(0.92, 1.22, 0.66, 1.02, 0.28),
    []
  );

  const grandPortalInnerGeom = useMemo(() => {
    const shape = createPointedArchShape(0.68, 1.04);
    const g = new THREE.ExtrudeGeometry(shape, { depth: 0.06, bevelEnabled: false });
    g.translate(0, 0, -0.03);
    return g;
  }, []);

  const crescentGeom = useMemo(() => createCrescentGeometry(), []);

  // Floor Y levels for hotel guestroom stories
  const wingFloors = [1.45, 2.08, 2.71, 3.34];
  const wingWindowX = [-1.32, -0.92, 0.92, 1.32];
  const sideWindowZ = [-0.46, 0, 0.46];

  return (
    <group position={[0, -2.55, 0]}>
      {/* ==================== GRAND MARBLE COURTYARD PLAZA ==================== */}
      <mesh material={materials.darkTravertine} position={[0, 0.08, 0.15]}>
        <boxGeometry args={[4.4, 0.16, 3.2]} />
      </mesh>
      <mesh material={materials.courtyardMarble} position={[0, 0.18, 0.15]}>
        <boxGeometry args={[4.2, 0.05, 3.0]} />
      </mesh>
      {/* Brass perimeter inlay trim */}
      <mesh material={materials.gildedBrass} position={[0, 0.165, 0.15]}>
        <boxGeometry args={[4.26, 0.02, 3.06]} />
      </mesh>

      {/* Grand entrance steps */}
      {[0, 1, 2].map((step) => (
        <mesh
          key={step}
          material={materials.courtyardMarble}
          position={[0, 0.22 + step * 0.045, 1.28 - step * 0.1]}
        >
          <boxGeometry args={[1.5 - step * 0.12, 0.045, 0.36]} />
        </mesh>
      ))}

      {/* ==================== PODIUM / GROUND LOBBY LEVEL ==================== */}
      <mesh material={materials.darkTravertine} position={[0, 0.72, 0]}>
        <boxGeometry args={[3.56, 1.04, 1.96]} />
      </mesh>
      {/* Emerald glazed tile frieze band along podium top */}
      <mesh material={materials.emeraldAccent} position={[0, 1.18, 0]}>
        <boxGeometry args={[3.6, 0.09, 2.0]} />
      </mesh>
      <mesh material={materials.gildedBrass} position={[0, 1.24, 0]}>
        <boxGeometry args={[3.66, 0.04, 2.06]} />
      </mesh>

      {/* Podium ground-floor arcade windows (left & right of grand portal) */}
      {[-1.36, -0.94, 0.94, 1.36].map((x, idx) => (
        <ArchedWindow
          key={`podium-front-${idx}`}
          position={[x, 0.34, 0.99]}
          width={0.32}
          height={0.68}
          stoneMat={materials.facadeLimestone}
          windowGlowMat={materials.mashrabiyaGlow}
          brassMat={materials.gildedBrass}
        />
      ))}
      {[-1.36, -0.94, 0, 0.94, 1.36].map((x, idx) => (
        <ArchedWindow
          key={`podium-back-${idx}`}
          position={[x, 0.34, -0.99]}
          rotation={[0, Math.PI, 0]}
          width={0.32}
          height={0.68}
          stoneMat={materials.facadeLimestone}
          windowGlowMat={materials.mashrabiyaGlow}
          brassMat={materials.gildedBrass}
        />
      ))}

      {/* ==================== GRAND PORTICO & ENTRANCE ARCH ==================== */}
      <group position={[0, 0.2, 1.08]}>
        {/* Projecting monumental Pishtaq portal frame */}
        <mesh material={materials.facadeLimestone} position={[0, 0.68, 0]}>
          <boxGeometry args={[1.18, 1.36, 0.26]} />
        </mesh>
        {/* Brass geometric crown trim on portal */}
        <mesh material={materials.gildedBrass} position={[0, 1.38, 0]}>
          <boxGeometry args={[1.26, 0.05, 0.32]} />
        </mesh>
        <mesh material={materials.emeraldAccent} position={[0, 1.28, 0.135]}>
          <boxGeometry args={[1.04, 0.08, 0.02]} />
        </mesh>

        {/* Carved pointed Islamic arch */}
        <mesh
          geometry={grandPortalArchGeom}
          material={materials.gildedBrass}
          position={[0, 0.02, 0.08]}
        />
        {/* Glowing hotel lobby sanctuary interior */}
        <mesh
          geometry={grandPortalInnerGeom}
          material={materials.lobbySanctuaryGlow}
          position={[0, 0.02, 0.02]}
        />

        {/* Ornate double brass entrance doors mullions */}
        <mesh material={materials.roshanTeak} position={[0, 0.38, 0.055]}>
          <boxGeometry args={[0.035, 0.74, 0.03]} />
        </mesh>
        <mesh material={materials.gildedBrass} position={[-0.05, 0.36, 0.075]}>
          <sphereGeometry args={[0.018, 10, 10]} />
        </mesh>
        <mesh material={materials.gildedBrass} position={[0.05, 0.36, 0.075]}>
          <sphereGeometry args={[0.018, 10, 10]} />
        </mesh>

        {/* Flanking marble colonnettes */}
        {[-0.5, 0.5].map((cx, i) => (
          <group key={i} position={[cx, 0, 0.16]}>
            <mesh material={materials.courtyardMarble} position={[0, 0.48, 0]}>
              <cylinderGeometry args={[0.045, 0.052, 0.88, 16]} />
            </mesh>
            <mesh material={materials.gildedBrass} position={[0, 0.94, 0]}>
              <cylinderGeometry args={[0.07, 0.048, 0.07, 8]} />
            </mesh>
            <mesh material={materials.gildedBrass} position={[0, 0.03, 0]}>
              <cylinderGeometry args={[0.058, 0.068, 0.06, 8]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ==================== MAIN HOTEL TOWER BODY ==================== */}
      {/* Symmetrical flanking wings */}
      <mesh material={materials.facadeLimestone} position={[0, 2.66, 0]}>
        <boxGeometry args={[3.36, 2.8, 1.74]} />
      </mesh>

      {/* Central projecting grand tower bay */}
      <mesh material={materials.facadeLimestone} position={[0, 2.78, 0]}>
        <boxGeometry args={[1.18, 3.04, 1.9]} />
      </mesh>

      {/* Corner vertical architectural pilasters */}
      {[
        [-1.68, 0.87],
        [1.68, 0.87],
        [-1.68, -0.87],
        [1.68, -0.87],
        [-0.59, 0.95],
        [0.59, 0.95],
        [-0.59, -0.95],
        [0.59, -0.95],
      ].map(([px, pz], idx) => (
        <mesh key={`pilaster-${idx}`} material={materials.darkTravertine} position={[px, 2.66, pz]}>
          <boxGeometry args={[0.1, 2.82, 0.1]} />
        </mesh>
      ))}

      {/* Horizontal string-course mouldings between hotel stories */}
      {[1.96, 2.59, 3.22].map((fy, idx) => (
        <mesh key={`band-${idx}`} material={materials.darkTravertine} position={[0, fy, 0]}>
          <boxGeometry args={[3.42, 0.04, 1.79]} />
        </mesh>
      ))}

      {/* ==================== HIJAZI ROSHAN (CARVED MASHRABIYA ORIEL BAY) ==================== */}
      {/* Iconic Makkah wooden/brass projecting Roshan spanning central upper stories */}
      {[0.96, -0.96].map((zSide, sIdx) => {
        const dir = zSide > 0 ? 1 : -1;
        return (
          <group
            key={`roshan-${sIdx}`}
            position={[0, 2.65, zSide]}
            rotation={[0, dir > 0 ? 0 : Math.PI, 0]}
          >
            {/* Carved teak corbel bracket base */}
            <mesh material={materials.roshanTeak} position={[0, -0.98, 0.07]}>
              <boxGeometry args={[0.78, 0.1, 0.18]} />
            </mesh>
            <mesh material={materials.gildedBrass} position={[0, -1.05, 0.05]}>
              <boxGeometry args={[0.64, 0.06, 0.14]} />
            </mesh>

            {/* Main projecting Roshan lattice box */}
            <mesh material={materials.roshanTeak} position={[0, 0, 0.08]}>
              <boxGeometry args={[0.74, 1.86, 0.18]} />
            </mesh>

            {/* Glowing mashrabiya lattice panels on 3 stories */}
            {[-0.56, 0, 0.56].map((ry, rIdx) => (
              <group key={rIdx} position={[0, ry, 0.175]}>
                <mesh material={materials.mashrabiyaGlow}>
                  <planeGeometry args={[0.6, 0.44]} />
                </mesh>
                <mesh material={materials.gildedBrass} position={[0, -0.24, 0.01]}>
                  <boxGeometry args={[0.68, 0.03, 0.03]} />
                </mesh>
              </group>
            ))}

            {/* Ornate Roshan canopy hood */}
            <mesh material={materials.roshanTeak} position={[0, 0.96, 0.09]}>
              <boxGeometry args={[0.84, 0.08, 0.22]} />
            </mesh>
            <mesh material={materials.gildedBrass} position={[0, 1.02, 0.09]}>
              <boxGeometry args={[0.76, 0.04, 0.18]} />
            </mesh>
          </group>
        );
      })}

      {/* ==================== ARCHED GUESTROOM WINDOWS ==================== */}
      {/* Front & Back wing windows */}
      {wingFloors.map((fy, fIdx) =>
        wingWindowX.map((wx, wIdx) => (
          <React.Fragment key={`wing-win-${fIdx}-${wIdx}`}>
            <ArchedWindow
              position={[wx, fy, 0.88]}
              width={0.27}
              height={0.46}
              stoneMat={materials.darkTravertine}
              windowGlowMat={materials.mashrabiyaGlow}
              brassMat={materials.gildedBrass}
            />
            <ArchedWindow
              position={[wx, fy, -0.88]}
              rotation={[0, Math.PI, 0]}
              width={0.27}
              height={0.46}
              stoneMat={materials.darkTravertine}
              windowGlowMat={materials.mashrabiyaGlow}
              brassMat={materials.gildedBrass}
            />
          </React.Fragment>
        ))
      )}

      {/* Left & Right side elevation windows */}
      {wingFloors.map((fy, fIdx) =>
        sideWindowZ.map((sz, zIdx) => (
          <React.Fragment key={`side-win-${fIdx}-${zIdx}`}>
            <ArchedWindow
              position={[1.69, fy, sz]}
              rotation={[0, Math.PI / 2, 0]}
              width={0.27}
              height={0.46}
              stoneMat={materials.darkTravertine}
              windowGlowMat={materials.mashrabiyaGlow}
              brassMat={materials.gildedBrass}
            />
            <ArchedWindow
              position={[-1.69, fy, sz]}
              rotation={[0, -Math.PI / 2, 0]}
              width={0.27}
              height={0.46}
              stoneMat={materials.darkTravertine}
              windowGlowMat={materials.mashrabiyaGlow}
              brassMat={materials.gildedBrass}
            />
          </React.Fragment>
        ))
      )}

      {/* ==================== MAIN CORNICE & ISLAMIC CRENELLATIONS ==================== */}
      <mesh material={materials.darkTravertine} position={[0, 4.08, 0]}>
        <boxGeometry args={[3.5, 0.1, 1.88]} />
      </mesh>
      <mesh material={materials.gildedBrass} position={[0, 4.15, 0]}>
        <boxGeometry args={[3.56, 0.04, 1.94]} />
      </mesh>
      {/* Central bay higher cornice */}
      <mesh material={materials.darkTravertine} position={[0, 4.3, 0]}>
        <boxGeometry args={[1.3, 0.1, 2.02]} />
      </mesh>
      <mesh material={materials.gildedBrass} position={[0, 4.36, 0]}>
        <boxGeometry args={[1.36, 0.04, 2.08]} />
      </mesh>

      {/* Stepped Islamic merlons along wing roof parapet */}
      {[-1.58, -1.36, -1.14, -0.92, -0.7, 0.7, 0.92, 1.14, 1.36, 1.58].map((mx, idx) => (
        <React.Fragment key={`merlon-${idx}`}>
          <mesh material={materials.facadeLimestone} position={[mx, 4.23, 0.9]}>
            <boxGeometry args={[0.12, 0.12, 0.06]} />
          </mesh>
          <mesh material={materials.facadeLimestone} position={[mx, 4.23, -0.9]}>
            <boxGeometry args={[0.12, 0.12, 0.06]} />
          </mesh>
        </React.Fragment>
      ))}

      {/* Corner rooftop lantern turrets */}
      {[
        [-1.62, 0.82],
        [1.62, 0.82],
        [-1.62, -0.82],
        [1.62, -0.82],
      ].map(([tx, tz], idx) => (
        <group key={`turret-${idx}`} position={[tx, 4.17, tz]}>
          <mesh material={materials.facadeLimestone} position={[0, 0.12, 0]}>
            <cylinderGeometry args={[0.1, 0.11, 0.24, 8]} />
          </mesh>
          <mesh material={materials.domeGold} position={[0, 0.26, 0]}>
            <sphereGeometry args={[0.1, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
          </mesh>
          <mesh material={materials.gildedBrass} position={[0, 0.39, 0]}>
            <cylinderGeometry args={[0.008, 0.02, 0.1, 8]} />
          </mesh>
        </group>
      ))}

      {/* ==================== ROYAL PENTHOUSE & GILDED DOME CROWN ==================== */}
      <group position={[0, 4.38, 0]}>
        {/* Setback Royal Suite Pavilion */}
        <mesh material={materials.facadeLimestone} position={[0, 0.28, 0]}>
          <boxGeometry args={[2.06, 0.56, 1.24]} />
        </mesh>
        <mesh material={materials.emeraldAccent} position={[0, 0.52, 0]}>
          <boxGeometry args={[2.1, 0.06, 1.28]} />
        </mesh>
        <mesh material={materials.gildedBrass} position={[0, 0.57, 0]}>
          <boxGeometry args={[2.16, 0.04, 1.34]} />
        </mesh>

        {/* Penthouse arched colonnade windows */}
        {[-0.72, -0.36, 0, 0.36, 0.72].map((px, idx) => (
          <React.Fragment key={`pent-win-${idx}`}>
            <ArchedWindow
              position={[px, 0.06, 0.63]}
              width={0.22}
              height={0.38}
              stoneMat={materials.darkTravertine}
              windowGlowMat={materials.mashrabiyaGlow}
              brassMat={materials.gildedBrass}
            />
            <ArchedWindow
              position={[px, 0.06, -0.63]}
              rotation={[0, Math.PI, 0]}
              width={0.22}
              height={0.38}
              stoneMat={materials.darkTravertine}
              windowGlowMat={materials.mashrabiyaGlow}
              brassMat={materials.gildedBrass}
            />
          </React.Fragment>
        ))}

        {/* Octagonal Dome Drum */}
        <mesh material={materials.facadeLimestone} position={[0, 0.74, 0]}>
          <cylinderGeometry args={[0.48, 0.52, 0.3, 8]} />
        </mesh>
        <mesh material={materials.emeraldAccent} position={[0, 0.87, 0]}>
          <cylinderGeometry args={[0.5, 0.5, 0.05, 8]} />
        </mesh>
        <mesh material={materials.gildedBrass} position={[0, 0.91, 0]}>
          <cylinderGeometry args={[0.52, 0.5, 0.03, 16]} />
        </mesh>

        {/* Glowing clerestory windows around octagonal drum */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((side) => {
          const angle = (side / 8) * Math.PI * 2 + Math.PI / 8;
          return (
            <mesh
              key={`drum-win-${side}`}
              material={materials.lobbySanctuaryGlow}
              position={[Math.sin(angle) * 0.47, 0.73, Math.cos(angle) * 0.47]}
              rotation={[0, angle, 0]}
            >
              <boxGeometry args={[0.16, 0.14, 0.03]} />
            </mesh>
          );
        })}

        {/* Grand Ribbed Gilded Dome */}
        <mesh material={materials.domeGold} position={[0, 0.92, 0]} scale={[1, 1.15, 1]}>
          <sphereGeometry args={[0.48, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        </mesh>

        {/* Spire Finial (Jamur) with Three Brass Orbs & Crescent */}
        <group position={[0, 1.46, 0]}>
          <mesh material={materials.gildedBrass} position={[0, 0.14, 0]}>
            <cylinderGeometry args={[0.012, 0.04, 0.32, 12]} />
          </mesh>
          <mesh material={materials.gildedBrass} position={[0, 0.06, 0]}>
            <sphereGeometry args={[0.052, 12, 12]} />
          </mesh>
          <mesh material={materials.gildedBrass} position={[0, 0.16, 0]}>
            <sphereGeometry args={[0.038, 12, 12]} />
          </mesh>
          <mesh material={materials.gildedBrass} position={[0, 0.24, 0]}>
            <sphereGeometry args={[0.026, 12, 12]} />
          </mesh>
          <mesh
            geometry={crescentGeom}
            material={materials.gildedBrass}
            position={[0, 0.39, 0]}
          />
        </group>
      </group>

      {/* ==================== COURTYARD DATE PALMS & LANTERN BOLLARDS ==================== */}
      <DatePalm
        position={[-1.42, 0.2, 1.24]}
        trunkMat={materials.palmTrunk}
        frondMat={materials.palmFrond}
        planterMat={materials.courtyardMarble}
        brassMat={materials.gildedBrass}
      />
      <DatePalm
        position={[1.42, 0.2, 1.24]}
        trunkMat={materials.palmTrunk}
        frondMat={materials.palmFrond}
        planterMat={materials.courtyardMarble}
        brassMat={materials.gildedBrass}
      />

      {/* Warm brass courtyard welcoming lanterns flanking the steps */}
      {[-0.86, 0.86].map((lx, idx) => (
        <group key={`lantern-${idx}`} position={[lx, 0.2, 1.38]}>
          <mesh material={materials.gildedBrass} position={[0, 0.12, 0]}>
            <cylinderGeometry args={[0.025, 0.04, 0.24, 8]} />
          </mesh>
          <mesh material={materials.lobbySanctuaryGlow} position={[0, 0.28, 0]}>
            <cylinderGeometry args={[0.045, 0.035, 0.1, 6]} />
          </mesh>
          <mesh material={materials.gildedBrass} position={[0, 0.35, 0]}>
            <coneGeometry args={[0.06, 0.06, 6]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default Custom3d;
