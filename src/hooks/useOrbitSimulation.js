import { useMemo, useState } from 'react';
import { ORBIT_PRESETS, calculateOrbit, generateTelemetrySample } from '../utils/orbitalCalculations.js';

export function useOrbitSimulation() {
  const [inputs, setInputs] = useState({
    orbitType: 'LEO',
    altitude: ORBIT_PRESETS.LEO.altitude,
    velocity: ORBIT_PRESETS.LEO.velocity,
    inclination: ORBIT_PRESETS.LEO.inclination,
    simulationSpeed: ORBIT_PRESETS.LEO.simulationSpeed,
  });
  const [paused, setPaused] = useState(false);
  const [resetToken, setResetToken] = useState(0);
  const [focusTarget, setFocusTarget] = useState('orbit');
  const [simulationTime, setSimulationTime] = useState(0);

  const orbit = useMemo(() => calculateOrbit(inputs), [inputs]);
  const telemetry = useMemo(
    () => generateTelemetrySample({ timeSeconds: simulationTime, altitudeKm: orbit.altitudeKm }),
    [orbit.altitudeKm, simulationTime],
  );

  function updateInput(name, value) {
    setInputs((current) => ({
      ...current,
      [name]: name === 'orbitType' ? value : Number(value),
    }));
  }

  function applyOrbitPreset(type) {
    const preset = ORBIT_PRESETS[type];
    setInputs({
      orbitType: type,
      altitude: preset.altitude,
      velocity: preset.velocity,
      inclination: preset.inclination,
      simulationSpeed: preset.simulationSpeed,
    });
  }

  function reset() {
    setSimulationTime(0);
    setResetToken((value) => value + 1);
  }

  return {
    inputs,
    orbit,
    telemetry,
    paused,
    resetToken,
    focusTarget,
    simulationTime,
    updateInput,
    applyOrbitPreset,
    pause: () => setPaused(true),
    resume: () => setPaused(false),
    reset,
    setFocusTarget,
    setSimulationTime,
  };
}
