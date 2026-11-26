import { clamp } from '../core/mathUtils.js';

export function stepWindShearThermals(ac, weather, elapsed, dt) {
  weather.gustPhase += dt * 1.4;
  const baseKt = weather.crosswindKt || 8;
  const squallMult = weather.squallIntensity > 0 ? 1.45 : 1.0;
  const gustKt = Math.sin(weather.gustPhase) * 3.5 + Math.cos(weather.gustPhase * 2.3) * 1.8;
  const totalCrossKt = (baseKt + gustKt) * squallMult;
  const altShear = clamp(ac.y / 220, 0.35, 1.3);

  weather.windX = Math.sin(weather.gustPhase * 0.5) * 1.4 * squallMult;
  weather.windZ = (totalCrossKt / 1.94384) * altShear;

  // Caldera Peak thermal updraft column centered around (-980, -420)
  const dx = ac.x - (-980);
  const dz = ac.z - (-420);
  const distSq = dx * dx + dz * dz;
  if (distSq < 260 * 260 && ac.y > 60 && ac.y < 520) {
    const radial = 1 - Math.sqrt(distSq) / 260;
    const pulse = 0.8 + 0.2 * Math.sin(elapsed * 1.9);
    weather.thermalLift = 5.4 * radial * pulse;
  } else {
    weather.thermalLift = 0;
  }

  return {
    windX: weather.windX,
    windZ: weather.windZ,
    thermalLift: weather.thermalLift,
    totalCrossKt: Math.round(totalCrossKt),
  };
}
