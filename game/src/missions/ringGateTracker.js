import { RAD_TO_DEG } from '../core/mathUtils.js';

export function stepRingGateTracker(state, events) {
  const { aircraft: ac, mission } = state;
  const rings = mission.rings;
  if (!rings || mission.activeRing >= rings.length) {
    return { activeRingObj: null, distanceM: 0, bearingDeg: 0 };
  }

  const ring = rings[mission.activeRing];
  const dx = ring.x - ac.x;
  const dy = ring.y - ac.y;
  const dz = ring.z - ac.z;
  const dist = Math.hypot(dx, dy, dz);

  if (dist <= ring.radius + 5.5) {
    ring.passed = true;
    mission.passedRings++;
    mission.score += ring.isFinal ? 500 : 250;
    mission.activeRing++;
    events.emit('ring:passed', {
      index: ring.index,
      label: ring.label,
      remaining: rings.length - mission.activeRing,
      isFinal: ring.isFinal,
    });
    if (mission.activeRing >= rings.length) {
      mission.phase = 'landing';
      events.emit('atc:callout', { message: 'TWR: SHORT FINAL RWY 27 · CLEAR TO LAND' });
    }
  }

  const next = rings[mission.activeRing] || null;
  if (!next) return { activeRingObj: null, distanceM: 0, bearingDeg: 0 };

  const rx = next.x - ac.x;
  const rz = next.z - ac.z;
  const worldBearing = (Math.atan2(-rx, -rz) * RAD_TO_DEG + 360) % 360;
  return {
    activeRingObj: next,
    distanceM: Math.round(Math.hypot(rx, next.y - ac.y, rz)),
    bearingDeg: Math.round(worldBearing),
  };
}
