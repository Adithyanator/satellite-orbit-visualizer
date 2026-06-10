import { useMemo } from 'react';
import * as THREE from 'three';
import { EARTH_RADIUS_KM } from '../../utils/orbitalCalculations.js';
import { EARTH_VISUAL_RADIUS } from '../Earth/Earth.jsx';

export default function GroundCoverageCone({ satellitePosition, coverage }) {
  const visualCoverageRadius = (coverage.coverageRadiusKm / EARTH_RADIUS_KM) * EARTH_VISUAL_RADIUS;
  const satelliteDistance = satellitePosition.length();
  const altitudeVisual = Math.max(0.15, satelliteDistance - EARTH_VISUAL_RADIUS);

  const orientation = useMemo(() => new THREE.Quaternion(), []);
  const midpoint = satellitePosition.clone().multiplyScalar((EARTH_VISUAL_RADIUS + altitudeVisual * 0.5) / satelliteDistance);
  const direction = satellitePosition.clone().normalize();
  orientation.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction);

  return (
    <group>
      <mesh position={midpoint} quaternion={orientation}>
        <coneGeometry args={[visualCoverageRadius, altitudeVisual, 72, 1, true]} />
        <meshBasicMaterial color="#5fd0ff" transparent opacity={0.12} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh position={direction.multiplyScalar(EARTH_VISUAL_RADIUS + 0.01)} quaternion={orientation}>
        <ringGeometry args={[visualCoverageRadius * 0.965, visualCoverageRadius, 96]} />
        <meshBasicMaterial color="#8be9ff" transparent opacity={0.42} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}
