import { Pause, Play, RotateCcw, Satellite, ScanEye, CircleDot, Globe2 } from 'lucide-react';
import { ORBIT_PRESETS } from '../../utils/orbitalCalculations.js';

export default function ControlPanel({
  inputs,
  paused,
  updateInput,
  applyOrbitPreset,
  pause,
  resume,
  reset,
  setFocusTarget,
}) {
  return (
    <aside className="panel control-panel">
      <div className="panel-header">
        <span>FLIGHT CONTROLS</span>
        <strong>ORBIT CONFIG</strong>
      </div>

      <div className="field-group">
        <label htmlFor="orbitType">Orbit Type</label>
        <select id="orbitType" value={inputs.orbitType} onChange={(event) => applyOrbitPreset(event.target.value)}>
          {Object.entries(ORBIT_PRESETS).map(([key, preset]) => (
            <option value={key} key={key}>
              {key} - {preset.label}
            </option>
          ))}
        </select>
      </div>

      <NumericControl
        id="altitude"
        label="Orbit Altitude"
        unit="km"
        min={160}
        max={60000}
        step={10}
        value={inputs.altitude}
        onChange={(value) => updateInput('altitude', value)}
      />
      <NumericControl
        id="velocity"
        label="Satellite Velocity"
        unit="km/s"
        min={0.5}
        max={12}
        step={0.01}
        value={inputs.velocity}
        onChange={(value) => updateInput('velocity', value)}
      />
      <NumericControl
        id="inclination"
        label="Orbit Inclination"
        unit="deg"
        min={0}
        max={180}
        step={0.1}
        value={inputs.inclination}
        onChange={(value) => updateInput('inclination', value)}
      />
      <NumericControl
        id="simulationSpeed"
        label="Simulation Speed"
        unit="x"
        min={1}
        max={3600}
        step={1}
        value={inputs.simulationSpeed}
        onChange={(value) => updateInput('simulationSpeed', value)}
      />

      <div className="button-grid">
        <button type="button" className="primary-action" onClick={paused ? resume : pause}>
          {paused ? <Play size={16} /> : <Pause size={16} />}
          {paused ? 'Resume' : 'Pause'}
        </button>
        <button type="button" onClick={reset}>
          <RotateCcw size={16} />
          Reset
        </button>
        <button type="button" onClick={() => setFocusTarget('earth')}>
          <Globe2 size={16} />
          Earth
        </button>
        <button type="button" onClick={() => setFocusTarget('satellite')}>
          <Satellite size={16} />
          Satellite
        </button>
        <button type="button" onClick={() => setFocusTarget('orbit')}>
          <CircleDot size={16} />
          Orbit
        </button>
        <button type="button" onClick={() => setFocusTarget('orbit')}>
          <ScanEye size={16} />
          Coverage
        </button>
      </div>
    </aside>
  );
}

function NumericControl({ id, label, unit, value, min, max, step, onChange }) {
  return (
    <div className="field-group">
      <div className="field-label-row">
        <label htmlFor={id}>{label}</label>
        <span>{unit}</span>
      </div>
      <input
        id={id}
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(event) => onChange(event.target.value)}
      />
      <input
        aria-label={`${label} slider`}
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
