export default function Satellite({ scale = 1 }) {
  return (
    <group scale={scale}>
      <mesh>
        <boxGeometry args={[0.26, 0.2, 0.2]} />
        <meshStandardMaterial color="#d8dde6" metalness={0.65} roughness={0.28} />
      </mesh>

      <mesh position={[0, 0, 0.15]}>
        <boxGeometry args={[0.2, 0.15, 0.08]} />
        <meshStandardMaterial color="#7d8797" metalness={0.45} roughness={0.35} />
      </mesh>

      <mesh position={[-0.42, 0, 0]} rotation-y={0.02}>
        <boxGeometry args={[0.58, 0.02, 0.25]} />
        <meshStandardMaterial color="#1b4f8f" emissive="#071b36" emissiveIntensity={0.25} metalness={0.2} roughness={0.38} />
      </mesh>

      <mesh position={[0.42, 0, 0]} rotation-y={-0.02}>
        <boxGeometry args={[0.58, 0.02, 0.25]} />
        <meshStandardMaterial color="#1b4f8f" emissive="#071b36" emissiveIntensity={0.25} metalness={0.2} roughness={0.38} />
      </mesh>

      <mesh position={[0, -0.18, 0]} rotation-x={Math.PI}>
        <coneGeometry args={[0.09, 0.16, 32]} />
        <meshStandardMaterial color="#c8d3df" metalness={0.55} roughness={0.3} />
      </mesh>

      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 0.28, 16]} />
        <meshStandardMaterial color="#eef7ff" metalness={0.6} roughness={0.25} />
      </mesh>

      <pointLight color="#8edcff" intensity={0.45} distance={1.4} />
    </group>
  );
}
