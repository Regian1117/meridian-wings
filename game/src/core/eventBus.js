export function createEventBus() {
  const ls = new Map();
  function on(ev, fn) {
    let s = ls.get(ev);
    if (!s) {
      s = new Set();
      ls.set(ev, s);
    }
    s.add(fn);
    return () => off(ev, fn);
  }
  function off(ev, fn) {
    const s = ls.get(ev);
    if (s) s.delete(fn);
  }
  function emit(ev, p) {
    const s = ls.get(ev);
    if (!s) return;
    for (const fn of s) fn(p);
  }
  function clear(ev) {
    if (ev) ls.delete(ev);
    else ls.clear();
  }
  return {
    on,
    off,
    emit,
    clear,
  };
}
