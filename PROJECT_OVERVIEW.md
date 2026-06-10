# Project Overview

## Problem Statement

Satellite missions require engineers to understand how orbital parameters affect satellite motion, communication coverage, and telemetry behavior. This project solves that educational and visualization problem by building an interactive satellite orbit digital twin using React and Three.js.

The goal is to let a user change orbit parameters and immediately see calculated values, mission telemetry, satellite movement, and ground coverage in a 3D space environment.

## Architecture

```text
src/
  components/
    Controls/      User input and mission command controls
    Earth/         Earth mesh, atmosphere, grid, and axis indicator
    OrbitPath/     Orbit ring and orbit trail visualization
    Satellite/     Satellite model and ground coverage cone
    Scene/         React Three Fiber scene, camera, lighting, starfield
    Telemetry/     Mission-control and digital twin dashboard
  hooks/           Simulation state and control actions
  pages/           Main application page
  utils/           Orbital calculations and formatting helpers
```

React owns the application state and UI. React Three Fiber owns the Three.js render loop. Shared orbital calculations live in `src/utils/orbitalCalculations.js`, which keeps engineering logic independent from rendering.

## Design Decisions

- React Three Fiber was selected because the assessment requires React and Three.js while still allowing modular React components.
- The Earth and satellite are built from procedural geometry and generated texture data, avoiding external asset dependencies.
- Real orbital distances are scaled for presentation because showing LEO, MEO, and GEO at exact scale would make the visualization difficult to inspect.
- The telemetry dashboard uses a restrained mission-control theme instead of a game HUD so the interface feels like aerospace software.
- The ground coverage cone is derived from altitude calculations, making it a strong visual link between input, math, and output.

## Mathematical Model

The simulation uses a simplified circular orbit model. This is suitable for an educational engineering visualization because it is easy to explain and responds clearly to user inputs.

The orbital radius is calculated from Earth radius plus altitude. The orbital period is calculated from circumference and user-selected velocity. A recommended circular velocity is also computed from Earth gravitational parameter.

Ground coverage uses Earth horizon geometry. The central angle from the subsatellite point to the horizon is:

```text
theta = arccos(Rearth / (Rearth + altitude))
```

The ground coverage radius is:

```text
coverageRadius = Rearth * theta
```

The coverage area is modeled as a spherical cap:

```text
coverageArea = 2 * pi * Rearth^2 * (1 - cos(theta))
```

## Rendering Model

The scene includes:

- Rotating Earth
- Atmospheric glow
- Latitude and longitude lines
- Earth axis indicator
- Starfield
- Sunlight and ambient fill lighting
- Satellite model
- Orbit path
- Orbit trail
- Coverage cone and Earth footprint ring

The satellite angle advances using:

```text
angularVelocity = 2 * pi / orbitalPeriodSeconds
angle += angularVelocity * deltaTime * simulationSpeed
```

## Future Improvements

- Multiple satellites
- Collision detection
- Ground track visualization
- Real NASA data integration
- TLE and SGP4 orbit propagation
- Telemetry export
- Mission timeline events
- Ground station visibility windows
- Eclipse and sunlight power modeling
- Earth texture and cloud layer assets
