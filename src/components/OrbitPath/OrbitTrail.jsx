import { useMemo } from 'react';
import * as THREE from 'three';

export default function OrbitTrail({ points }) {
  const geometry = useMemo(() => {
    const normalized = points.length > 1 ? points : [new THREE.Vector3(), new THREE.Vector3(0.001, 0, 0)];
    return new THREE.BufferGeometry().setFromPoints(normalized);
  }, [points]);

  return (
    <line geometry={geometry}>
      <lineBasicMaterial color="#9be7ff" transparent opacity={0.65} />
    </line>
  );
}
