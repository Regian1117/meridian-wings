import { RAD_TO_DEG } from '../core/mathUtils.js';

export function stepRingGateTracker(st, ev) {
  const { aircraft: ac, mission: m } = st, rgs = m.rings;
  if (!rgs || m.activeRing >= rgs.length) {
    return { activeRingObj: null, distanceM: 0, bearingDeg: 0 };
  }
  const r = rgs[m.activeRing], d = Math.hypot(r.x - ac.x, r.y - ac.y, r.z - ac.z);
  if (d <= r.radius + 5.5) {
    r.passed = true;
    m.passedRings++;
    m.score += r.isFinal ? 500 : 250;
    m.activeRing++;
    ev.emit('ring:passed', {
      index: r.index, label: r.label, remaining: rgs.length - m.activeRing, isFinal: r.isFinal,
    });
    if (m.activeRing >= rgs.length) {
      m.phase = 'landing';
      ev.emit('atc:callout', { message: 'TWR: SHORT FINAL RWY 27 · CLEAR TO LAND' });
    }
  }
  const nxt = rgs[m.activeRing] || null;
  if (!nxt) return { activeRingObj: null, distanceM: 0, bearingDeg: 0 };
  const rx = nxt.x - ac.x, rz = nxt.z - ac.z;
  return {
    activeRingObj: nxt,
    distanceM: Math.round(Math.hypot(rx, nxt.y - ac.y, rz)),
    bearingDeg: Math.round((Math.atan2(-rx, -rz) * RAD_TO_DEG + 360) % 360),
  };
}
