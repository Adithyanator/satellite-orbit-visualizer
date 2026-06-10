import { useMemo } from 'react';
import * as THREE from 'three';
import { EARTH_RADIUS_KM, toRadians } from '../../utils/orbitalCalculations.js';
import { EARTH_VISUAL_RADIUS } from '../Earth/Earth.jsx';

export function getVisualOrbitRadius(orbitalRadiusKm) {
  return (orbitalRadiusKm / EARTH_RADIUS_KM) * EARTH_VISUAL_RADIUS;
}

export default function OrbitPath({ orbit, inclination }) {
  const visualRadius = getVisualOrbitRadius(orbit.orbitalRadiusKm);
  const geometry = useMemo(() => new THREE.RingGeometry(visualRadius - 0.01, visualRadius + 0.01, 256), [visualRadius]);

  return (
    <group rotation-x={toRadians(inclination)}>
      <mesh geometry={geometry} rotation-x={Math.PI / 2}>
        <meshBasicMaterial color="#6eb4ff" transparent opacity={0.34} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}
