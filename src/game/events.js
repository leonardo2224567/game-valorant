/** Barramento de eventos mínimo para desacoplar combate, partida e interface. */
const handlers = new Map();

export const events = {
  on(name, handler) {
    if (!handlers.has(name)) handlers.set(name, new Set());
    handlers.get(name).add(handler);
    return () => handlers.get(name)?.delete(handler);
  },
  emit(name, payload) {
    for (const handler of handlers.get(name) ?? []) handler(payload);
  },
  clear() {
    handlers.clear();
  }
};
