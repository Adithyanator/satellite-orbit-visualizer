import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import Earth from '../Earth/Earth.jsx';
import OrbitPath, { getVisualOrbitRadius } from '../OrbitPath/OrbitPath.jsx';
import OrbitTrail from '../OrbitPath/OrbitTrail.jsx';
import Satellite from '../Satellite/Satellite.jsx';
import GroundCoverageCone from '../Satellite/GroundCoverageCone.jsx';
import CameraController from './CameraController.jsx';
import Starfield from './Starfield.jsx';
import { formatNumber, formatPeriod, toRadians } from '../../utils/orbitalCalculations.js';

export default function SpaceScene({
  orbit,
  inputs,
  paused,
  resetToken,
  focusTarget,
  setSimulationTime,
}) {
  const controlsRef = useRef();
  const [satellitePosition, setSatellitePosition] = useState(new THREE.Vector3(0, 0, 0));
  const [satelliteInfoOpen, setSatelliteInfoOpen] = useState(false);
  const orbitRadius = getVisualOrbitRadius(orbit.orbitalRadiusKm);

  return (
    <div className="scene-shell">
      <Canvas
        camera={{ position: [7, 4, 9], fov: 48 }}
        dpr={[1, 2]}
        gl={{ antialias: true }}
        onPointerMissed={() => setSatelliteInfoOpen(false)}
      >
        <color attach="background" args={['#020711']} />
        <fog attach="fog" args={['#020711', 26, 120]} />
        <ambientLight intensity={0.32} />
        <directionalLight position={[8, 4, 6]} intensity={2.2} color="#fff5df" />
        <pointLight position={[-12, -8, -10]} intensity={0.25} color="#4c8fd8" />

        <Suspense fallback={null}>
          <Starfield />
          <Earth />
          <OrbitPath orbit={orbit} inclination={inputs.inclination} />
          <OrbitalVehicle
            orbit={orbit}
            inclination={inputs.inclination}
            paused={paused}
            simulationSpeed={inputs.simulationSpeed}
            resetToken={resetToken}
            setSatellitePosition={setSatellitePosition}
            setSimulationTime={setSimulationTime}
            onSatelliteClick={() => setSatelliteInfoOpen(true)}
          />
        </Suspense>

        <OrbitControls
          ref={controlsRef}
          enableDamping
          dampingFactor={0.08}
          minDistance={3.2}
          maxDistance={90}
          makeDefault
        />
        <CameraController
          controlsRef={controlsRef}
          focusTarget={focusTarget}
          orbitRadius={orbitRadius}
          satellitePosition={satellitePosition}
        />
      </Canvas>
      <div className="scene-readout">
        <span>LIVE ORBIT PROPAGATION</span>
        <strong>{orbit.classification}</strong>
      </div>
      {satelliteInfoOpen && <OrbitInfoPopup orbit={orbit} onClose={() => setSatelliteInfoOpen(false)} />}
    </div>
  );
}

function OrbitalVehicle({
  orbit,
  inclination,
  paused,
  simulationSpeed,
  resetToken,
  setSatellitePosition,
  setSimulationTime,
  onSatelliteClick,
}) {
  const vehicleRef = useRef();
  const angleRef = useRef(0);
  const elapsedRef = useRef(0);
  const publishRef = useRef(0);
  const [trailPoints, setTrailPoints] = useState([]);
  const orbitRadius = getVisualOrbitRadius(orbit.orbitalRadiusKm);
  const inclinationRad = toRadians(inclination);

  const rotationMatrix = useMemo(() => new THREE.Matrix4().makeRotationX(inclinationRad), [inclinationRad]);

  useEffect(() => {
    angleRef.current = 0;
    elapsedRef.current = 0;
    setTrailPoints([]);
    setSimulationTime(0);
  }, [resetToken, orbit.orbitalRadiusKm, inclination, setSimulationTime]);

  useFrame((_, delta) => {
    if (!paused) {
      const angularVelocity = (Math.PI * 2) / orbit.periodSeconds;
      const simulatedDelta = delta * simulationSpeed;
      angleRef.current = (angleRef.current + angularVelocity * simulatedDelta) % (Math.PI * 2);
      elapsedRef.current += simulatedDelta;
    }

    const localPosition = new THREE.Vector3(
      Math.cos(angleRef.current) * orbitRadius,
      0,
      Math.sin(angleRef.current) * orbitRadius,
    );
    const worldPosition = localPosition.applyMatrix4(rotationMatrix);
    const tangent = new THREE.Vector3(
      -Math.sin(angleRef.current),
      0,
      Math.cos(angleRef.current),
    ).applyMatrix4(rotationMatrix);

    vehicleRef.current.position.copy(worldPosition);
    vehicleRef.current.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), tangent.normalize());

    publishRef.current += delta;
    if (publishRef.current > 0.12) {
      publishRef.current = 0;
      setSatellitePosition(worldPosition.clone());
      setSimulationTime(elapsedRef.current);
      setTrailPoints((points) => [...points.slice(-42), worldPosition.clone()]);
    }
  });

  return (
    <group>
      <OrbitTrail points={trailPoints} />
      <GroundCoverageCone satellitePosition={vehicleRef.current?.position ?? new THREE.Vector3(orbitRadius, 0, 0)} coverage={orbit.coverage} />
      <group
        ref={vehicleRef}
        onClick={(event) => {
          event.stopPropagation();
          onSatelliteClick();
        }}
      >
        <Satellite scale={Math.max(0.7, Math.min(1.1, orbitRadius / 8))} />
      </group>
    </group>
  );
}

function OrbitInfoPopup({ orbit, onClose }) {
  return (
    <div className="orbit-info-popup" role="dialog" aria-label="Satellite orbit information">
      <div className="orbit-info-header">
        <span>SATELLITE INFO</span>
        <button type="button" onClick={onClose} aria-label="Close orbit information">
          Close
        </button>
      </div>
      <div className="orbit-info-grid">
        <InfoRow label="Current Altitude" value={`${formatNumber(orbit.altitudeKm, 0)} km`} />
        <InfoRow label="Velocity" value={`${formatNumber(orbit.velocityKmS, 2)} km/s`} />
        <InfoRow label="Orbital Period" value={formatPeriod(orbit.periodSeconds)} />
        <InfoRow label="Orbit Type" value={orbit.orbitType} />
        <InfoRow label="Coverage Radius" value={`${formatNumber(orbit.coverage.coverageRadiusKm, 0)} km`} />
      </div>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="orbit-info-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
