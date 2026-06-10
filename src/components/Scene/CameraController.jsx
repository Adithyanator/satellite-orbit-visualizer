import { useFrame, useThree } from '@react-three/fiber';
import { useMemo } from 'react';
import * as THREE from 'three';

export default function CameraController({ controlsRef, focusTarget, orbitRadius, satellitePosition }) {
  const { camera } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);
  const desiredCamera = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    if (focusTarget === 'satellite') {
      target.copy(satellitePosition);
      desiredCamera.set(satellitePosition.x + 2.5, satellitePosition.y + 1.8, satellitePosition.z + 3.2);
    } else if (focusTarget === 'earth') {
      target.set(0, 0, 0);
      desiredCamera.set(0, 3.4, 7);
    } else {
      target.set(0, 0, 0);
      const distance = Math.max(8, orbitRadius * 2.2);
      desiredCamera.set(distance * 0.75, distance * 0.42, distance);
    }

    camera.position.lerp(desiredCamera, Math.min(1, delta * 1.6));
    controlsRef.current?.target.lerp(target, Math.min(1, delta * 2.4));
    controlsRef.current?.update();
  });

  return null;
}
