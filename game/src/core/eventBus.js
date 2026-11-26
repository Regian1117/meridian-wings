export function createEventBus() {
  const listeners = new Map();

  function on(event, handler) {
    let list = listeners.get(event);
    if (!list) {
      list = new Set();
      listeners.set(event, list);
    }
    list.add(handler);
    return () => off(event, handler);
  }

  function off(event, handler) {
    const list = listeners.get(event);
    if (list) list.delete(handler);
  }

  function emit(event, payload) {
    const list = listeners.get(event);
    if (!list) return;
    for (const handler of list) {
      handler(payload);
    }
  }

  function clear(event) {
    if (event) listeners.delete(event);
    else listeners.clear();
  }

  return { on, off, emit, clear };
}
