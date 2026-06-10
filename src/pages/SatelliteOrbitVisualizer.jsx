import ControlPanel from '../components/Controls/ControlPanel.jsx';
import SpaceScene from '../components/Scene/SpaceScene.jsx';
import TelemetryPanel from '../components/Telemetry/TelemetryPanel.jsx';
import { useOrbitSimulation } from '../hooks/useOrbitSimulation.js';

export default function SatelliteOrbitVisualizer() {
  const simulation = useOrbitSimulation();

  return (
    <main className="app-shell">
      <header className="top-bar">
        <div>
          <span className="eyebrow">AEROSPACE DIGITAL TWIN</span>
          <h1>Satellite Orbit Visualizer</h1>
        </div>
        <div className="top-status">
          <span>SIM TIME</span>
          <strong>T+{Math.floor(simulation.simulationTime).toLocaleString('en-US')}s</strong>
        </div>
      </header>

      <section className="workspace">
        <ControlPanel
          inputs={simulation.inputs}
          paused={simulation.paused}
          updateInput={simulation.updateInput}
          applyOrbitPreset={simulation.applyOrbitPreset}
          pause={simulation.pause}
          resume={simulation.resume}
          reset={simulation.reset}
          setFocusTarget={simulation.setFocusTarget}
        />

        <SpaceScene
          orbit={simulation.orbit}
          inputs={simulation.inputs}
          paused={simulation.paused}
          resetToken={simulation.resetToken}
          focusTarget={simulation.focusTarget}
          setSimulationTime={simulation.setSimulationTime}
        />

        <TelemetryPanel
          orbit={simulation.orbit}
          telemetry={simulation.telemetry}
          inputs={simulation.inputs}
          paused={simulation.paused}
        />
      </section>
    </main>
  );
}
