import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import Atmosphere from './Atmosphere.jsx';
import EarthAxis from './EarthAxis.jsx';
import LatitudeLongitudeGrid from './LatitudeLongitudeGrid.jsx';

export const EARTH_VISUAL_RADIUS = 2;

export default function Earth() {
  const earthRef = useRef();
  const earthTexture = useMemo(() => createEarthTexture(), []);

  useFrame((_, delta) => {
    earthRef.current.rotation.y += delta * 0.08;
  });

  return (
    <group>
      <mesh ref={earthRef}>
        <sphereGeometry args={[EARTH_VISUAL_RADIUS, 96, 96]} />
        <meshStandardMaterial
          map={earthTexture}
          roughness={0.88}
          metalness={0.02}
          emissive="#07111f"
          emissiveIntensity={0.18}
        />
      </mesh>
      <Atmosphere radius={EARTH_VISUAL_RADIUS} />
      <LatitudeLongitudeGrid radius={EARTH_VISUAL_RADIUS + 0.01} />
      <EarthAxis radius={EARTH_VISUAL_RADIUS} />
    </group>
  );
}

function createEarthTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  const ocean = ctx.createLinearGradient(0, 0, 0, canvas.height);
  ocean.addColorStop(0, '#102d5c');
  ocean.addColorStop(0.5, '#0a3a6c');
  ocean.addColorStop(1, '#06172f');
  ctx.fillStyle = ocean;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.globalAlpha = 0.9;
  ctx.fillStyle = '#2f7d63';
  for (let i = 0; i < 28; i += 1) {
    const x = (Math.sin(i * 2.2) * 0.5 + 0.5) * canvas.width;
    const y = (Math.cos(i * 1.7) * 0.35 + 0.5) * canvas.height;
    const w = 70 + (i % 5) * 32;
    const h = 20 + (i % 7) * 18;
    ctx.beginPath();
    ctx.ellipse(x, y, w, h, i * 0.4, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.globalAlpha = 0.28;
  ctx.fillStyle = '#c7dbe8';
  for (let i = 0; i < 46; i += 1) {
    const x = (i * 97) % canvas.width;
    const y = (Math.sin(i * 1.31) * 0.48 + 0.5) * canvas.height;
    ctx.beginPath();
    ctx.ellipse(x, y, 38, 6, i, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}
