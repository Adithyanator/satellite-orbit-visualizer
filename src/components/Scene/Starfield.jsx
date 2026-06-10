import { useMemo } from 'react';
import * as THREE from 'three';

export default function Starfield() {
  const geometry = useMemo(() => {
    const positions = new Float32Array(1800 * 3);
    for (let i = 0; i < 1800; i += 1) {
      const radius = 90 + Math.random() * 70;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi);
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    const buffer = new THREE.BufferGeometry();
    buffer.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return buffer;
  }, []);

  return (
    <points geometry={geometry}>
      <pointsMaterial color="#dcecff" size={0.08} sizeAttenuation transparent opacity={0.82} />
    </points>
  );
}
