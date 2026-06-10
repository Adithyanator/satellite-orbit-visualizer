import * as THREE from 'three';

export default function Atmosphere({ radius }) {
  return (
    <mesh scale={1.055}>
      <sphereGeometry args={[radius, 96, 96]} />
      <meshBasicMaterial
        color="#5fc7ff"
        transparent
        opacity={0.15}
        blending={THREE.AdditiveBlending}
        side={THREE.BackSide}
        depthWrite={false}
      />
    </mesh>
  );
}
