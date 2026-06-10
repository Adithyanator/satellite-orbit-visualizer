import { Activity, BatteryCharging, Radio, Thermometer, Wifi } from 'lucide-react';
import { formatNumber, formatPeriod } from '../../utils/orbitalCalculations.js';

export default function TelemetryPanel({ orbit, telemetry, inputs, paused }) {
  return (
    <aside className="panel telemetry-panel">
      <div className="panel-header">
        <span>MISSION CONTROL</span>
        <strong>{orbit.missionName}</strong>
      </div>

      <section className="mission-card">
        <StatusPill label={paused ? 'PAUSED' : telemetry.missionStatus} tone={telemetry.missionStatus === 'NOMINAL' && !paused ? 'green' : 'amber'} />
        <Metric label="Mission Name" value={orbit.missionName} />
        <Metric label="Orbit Type" value={orbit.orbitType} />
        <Metric label="Mission Status" value={paused ? 'SIM HOLD' : telemetry.missionStatus} />
        <Metric label="Altitude" value={`${formatNumber(orbit.altitudeKm, 0)} km`} />
        <Metric label="Velocity" value={`${formatNumber(orbit.velocityKmS, 2)} km/s`} />
        <Metric label="Orbital Period" value={formatPeriod(orbit.periodSeconds)} />
        <Metric label="Coverage Radius" value={`${formatNumber(orbit.coverage.coverageRadiusKm, 0)} km`} />
        <Metric label="Coverage Area" value={`${formatNumber(orbit.coverage.coverageAreaKm2 / 1_000_000, 2)} M km²`} />
      </section>

      <section className="telemetry-section">
        <h2>Digital Twin Telemetry</h2>
        <SystemBar icon={<BatteryCharging size={16} />} label="Battery" value={telemetry.battery} unit="%" />
        <SystemBar icon={<Wifi size={16} />} label="Signal" value={telemetry.signal} unit="%" />
        <SystemReadout icon={<Thermometer size={16} />} label="Internal Temp" value={`${formatNumber(telemetry.internalTemperature, 1)} C`} />
        <SystemReadout icon={<Radio size={16} />} label="Comms" value={telemetry.communicationStatus} />
      </section>

      <section className="telemetry-section">
        <h2>Orbital Solution</h2>
        <Metric label="Radius from Center" value={`${formatNumber(orbit.orbitalRadiusKm, 0)} km`} />
        <Metric label="Circumference" value={`${formatNumber(orbit.circumferenceKm, 0)} km`} />
        <Metric label="Classification" value={orbit.classification} />
        <Metric label="Recommended V" value={`${formatNumber(orbit.recommendedVelocityKmS, 2)} km/s`} />
        <Metric label="Velocity Delta" value={`${formatNumber(orbit.velocityDeltaKmS, 2)} km/s`} />
        <Metric label="Inclination" value={`${formatNumber(inputs.inclination, 1)} deg`} />
      </section>

      <div className="signal-strip">
        <Activity size={15} />
        <span>{'Input -> Calculation -> Visual Output linked to live coverage projection'}</span>
      </div>
    </aside>
  );
}

function Metric({ label, value }) {
  return (
    <div className="metric-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function StatusPill({ label, tone }) {
  return <div className={`status-pill ${tone}`}>{label}</div>;
}

function SystemBar({ icon, label, value, unit }) {
  return (
    <div className="system-bar">
      <div className="system-row">
        <span>
          {icon}
          {label}
        </span>
        <strong>
          {formatNumber(value, 0)}
          {unit}
        </strong>
      </div>
      <div className="bar-track">
        <div className="bar-fill" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
      </div>
    </div>
  );
}

function SystemReadout({ icon, label, value }) {
  return (
    <div className="system-row readout">
      <span>
        {icon}
        {label}
      </span>
      <strong>{value}</strong>
    </div>
  );
}
