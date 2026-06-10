import { useMemo } from 'react';
import * as THREE from 'three';

export default function EarthAxis({ radius }) {
  const geometry = useMemo(() => {
    const points = [new THREE.Vector3(0, -radius * 1.45, 0), new THREE.Vector3(0, radius * 1.45, 0)];
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [radius]);

  return (
    <group rotation-z={(-23.4 * Math.PI) / 180}>
      <line geometry={geometry}>
        <lineBasicMaterial color="#d7ecff" transparent opacity={0.55} />
      </line>
      <mesh position={[0, radius * 1.5, 0]}>
        <coneGeometry args={[0.055, 0.18, 24]} />
        <meshBasicMaterial color="#d7ecff" />
      </mesh>
    </group>
  );
}
