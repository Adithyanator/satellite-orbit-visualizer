# Satellite Orbit Visualizer

Satellite Orbit Visualizer is a React + Three.js aerospace visualization project that demonstrates real-time orbital mechanics, mission-control telemetry, and ground coverage analysis in an interactive 3D environment.

The application is designed as an engineering assessment project. It accepts user inputs, performs orbital calculations, updates telemetry, and renders the result as a professional mission-control style digital twin interface.

## Features

- Interactive orbit inputs for altitude, velocity, inclination, simulation speed, and orbit type
- LEO, MEO, and GEO presets with realistic default values
- Real-time orbital calculations and classification
- Rotating Earth with atmosphere, axis indicator, and latitude/longitude grid
- Detailed satellite model with solar panels and antennas
- Orbit path ring and live orbit trail
- Ground coverage cone projected from satellite to Earth
- Dynamic coverage radius and coverage area calculations
- Mission information dashboard with generated mission names
- Simulated digital twin telemetry:
  - Battery percentage
  - Signal strength
  - Internal temperature
  - Communication status
- Camera controls with focus modes for Earth, satellite, and orbit
- GitHub Pages deployment configuration

## Technologies Used

- React
- Three.js
- React Three Fiber
- Drei
- Vite
- Lucide React
- CSS glassmorphism interface styling

## Installation

```bash
npm install
```

## Usage

```bash
npm run dev
```

Open the local Vite URL shown in the terminal, usually:

```text
http://localhost:5173
```

## Build

```bash
npm run build
```

## Deployment

This project is configured for GitHub Pages using the `gh-pages` package.

Update the `homepage` field in `package.json`:

```json
"homepage": "https://your-github-username.github.io/satellite-orbit-visualizer/"
```

Then deploy:

```bash
npm run deploy
```

## Orbital Formulas Used

Orbital radius:

```text
r = Rearth + altitude
```

Orbital circumference:

```text
C = 2 * pi * r
```

Orbital period from user velocity:

```text
T = C / velocity
```

Recommended circular orbit velocity:

```text
v = sqrt(mu / r)
```

Ground coverage central angle:

```text
theta = arccos(Rearth / (Rearth + altitude))
```

Coverage radius:

```text
coverageRadius = Rearth * theta
```

Coverage area as spherical cap:

```text
coverageArea = 2 * pi * Rearth^2 * (1 - cos(theta))
```

Constants:

- Earth radius: `6371 km`
- Earth gravitational parameter: `398600.4418 km^3/s^2`
- GEO altitude: `35786 km`

## Git and GitHub Commands

Initialize Git:

```bash
git init
```

Add and commit:

```bash
git add .
git commit -m "Initial Project Setup"
```

Create a GitHub repository with GitHub CLI:

```bash
gh repo create satellite-orbit-visualizer --public --source=. --remote=origin
```

Or connect to an existing repository:

```bash
git remote add origin https://github.com/your-github-username/satellite-orbit-visualizer.git
```

Push to GitHub:

```bash
git branch -M main
git push -u origin main
```

Deploy to GitHub Pages:

```bash
npm run deploy
```

If using GitHub Pages from repository settings, choose the `gh-pages` branch after deployment.

## Presentation Notes

During a project presentation, emphasize the flow:

```text
User Input -> Orbital Calculation -> Telemetry Update -> 3D Visual Output
```

The ground coverage cone is the clearest demonstration of this flow because changing altitude updates the coverage radius, coverage area, and visible Earth footprint in real time.
