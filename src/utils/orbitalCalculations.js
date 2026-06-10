export const EARTH_RADIUS_KM = 6371;
export const EARTH_MU_KM3_S2 = 398600.4418;
export const GEO_ALTITUDE_KM = 35786;

export const ORBIT_PRESETS = {
  LEO: {
    label: 'Low Earth Orbit',
    altitude: 400,
    velocity: 7.67,
    inclination: 51.6,
    simulationSpeed: 120,
  },
  MEO: {
    label: 'Medium Earth Orbit',
    altitude: 20200,
    velocity: 3.89,
    inclination: 55,
    simulationSpeed: 780,
  },
  GEO: {
    label: 'Geostationary Orbit',
    altitude: GEO_ALTITUDE_KM,
    velocity: 3.07,
    inclination: 0,
    simulationSpeed: 1800,
  },
};

const MISSION_NAMES = ['SAT-001', 'SAT-002', 'ORBIT-X', 'CUSAT-SAT', 'AERO-LINK', 'TERRA-SCAN'];

export function getMissionName(orbitType) {
  const index = orbitType === 'LEO' ? 0 : orbitType === 'MEO' ? 2 : 3;
  return MISSION_NAMES[index];
}

export function classifyOrbit(altitudeKm) {
  if (altitudeKm < 160) return 'SUB-ORBITAL';
  if (altitudeKm <= 2000) return 'LEO';
  if (Math.abs(altitudeKm - GEO_ALTITUDE_KM) <= 350) return 'GEO';
  if (altitudeKm < GEO_ALTITUDE_KM) return 'MEO';
  return 'HEO';
}

export function recommendedCircularVelocity(orbitalRadiusKm) {
  return Math.sqrt(EARTH_MU_KM3_S2 / orbitalRadiusKm);
}

export function calculateGroundCoverage(altitudeKm) {
  const radius = EARTH_RADIUS_KM;
  const distanceFromCenter = radius + altitudeKm;
  const centralAngleRad = Math.acos(radius / distanceFromCenter);
  const coverageRadiusKm = radius * centralAngleRad;
  const coverageAreaKm2 = 2 * Math.PI * radius * radius * (1 - Math.cos(centralAngleRad));

  return {
    centralAngleRad,
    centralAngleDeg: toDegrees(centralAngleRad),
    coverageRadiusKm,
    coverageAreaKm2,
  };
}

export function calculateOrbit({ altitude, velocity, orbitType }) {
  const altitudeKm = clampNumber(altitude, 160, 60000);
  const velocityKmS = clampNumber(velocity, 0.5, 12);
  const orbitalRadiusKm = EARTH_RADIUS_KM + altitudeKm;
  const circumferenceKm = 2 * Math.PI * orbitalRadiusKm;
  const periodSeconds = circumferenceKm / velocityKmS;
  const recommendedVelocityKmS = recommendedCircularVelocity(orbitalRadiusKm);
  const coverage = calculateGroundCoverage(altitudeKm);
  const classification = classifyOrbit(altitudeKm);
  const velocityDeltaKmS = velocityKmS - recommendedVelocityKmS;

  return {
    missionName: getMissionName(orbitType),
    altitudeKm,
    velocityKmS,
    orbitType,
    classification,
    orbitalRadiusKm,
    circumferenceKm,
    periodSeconds,
    periodMinutes: periodSeconds / 60,
    periodHours: periodSeconds / 3600,
    recommendedVelocityKmS,
    velocityDeltaKmS,
    coverage,
  };
}

export function generateTelemetrySample({ timeSeconds, batteryBase = 82, signalBase = 88, altitudeKm }) {
  const thermalWave = Math.sin(timeSeconds * 0.13);
  const powerWave = Math.sin(timeSeconds * 0.07 + 1.6);
  const signalWave = Math.cos(timeSeconds * 0.19);
  const altitudePenalty = Math.min(18, altitudeKm / 2500);

  const battery = clampNumber(batteryBase - timeSeconds * 0.002 + powerWave * 1.7, 38, 100);
  const signal = clampNumber(signalBase - altitudePenalty + signalWave * 4.2, 42, 99);
  const internalTemperature = clampNumber(21 + thermalWave * 5.5 + Math.sin(timeSeconds * 0.031) * 2, -5, 45);

  return {
    battery,
    signal,
    internalTemperature,
    communicationStatus: signal > 68 ? 'LOCKED' : signal > 50 ? 'DEGRADED' : 'SEARCHING',
    missionStatus: battery > 45 && signal > 50 ? 'NOMINAL' : 'ATTENTION',
  };
}

export function formatNumber(value, digits = 0) {
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(value);
}

export function formatPeriod(seconds) {
  if (seconds < 7200) return `${formatNumber(seconds / 60, 1)} min`;
  return `${formatNumber(seconds / 3600, 2)} hr`;
}

export function toRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

export function toDegrees(radians) {
  return (radians * 180) / Math.PI;
}

function clampNumber(value, min, max) {
  const numericValue = Number.isFinite(Number(value)) ? Number(value) : min;
  return Math.min(max, Math.max(min, numericValue));
}
