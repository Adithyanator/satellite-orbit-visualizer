import { useMemo } from 'react';
import * as THREE from 'three';

export default function LatitudeLongitudeGrid({ radius }) {
  const lineMaterial = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: '#7aa7c7',
        transparent: true,
        opacity: 0.24,
      }),
    [],
  );

  const latitudeRings = useMemo(() => {
    return [-60, -30, 0, 30, 60].map((lat) => {
      const phi = (lat * Math.PI) / 180;
      const ringRadius = radius * Math.cos(phi);
      const y = radius * Math.sin(phi);
      return { y, geometry: new THREE.RingGeometry(ringRadius - 0.003, ringRadius + 0.003, 160) };
    });
  }, [radius]);

  const meridianGeometry = useMemo(() => {
    const points = [];
    for (let i = 0; i <= 128; i += 1) {
      const theta = (i / 128) * Math.PI * 2;
      points.push(new THREE.Vector3(0, Math.cos(theta) * radius, Math.sin(theta) * radius));
    }
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [radius]);

  return (
    <group>
      {latitudeRings.map((ring, index) => (
        <lineSegments key={`lat-${index}`} geometry={ring.geometry} material={lineMaterial} position-y={ring.y} rotation-x={Math.PI / 2} />
      ))}
      {Array.from({ length: 12 }).map((_, index) => (
        <line key={`lon-${index}`} geometry={meridianGeometry} material={lineMaterial} rotation-y={(index * Math.PI) / 12} />
      ))}
    </group>
  );
}
