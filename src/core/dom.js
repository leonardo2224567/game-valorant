/** Mapa de todos os elementos com id, em camelCase (ex.: "health-fill" → dom.healthFill). */
export const dom = {};

export function collectDom(root = document) {
  for (const key of Object.keys(dom)) delete dom[key];
  for (const element of root.querySelectorAll("[id]")) {
    dom[element.id.replace(/-([a-z0-9])/g, (_, letter) => letter.toUpperCase())] = element;
  }
  return dom;
}

export const isTouchDevice = () => window.matchMedia("(pointer: coarse)").matches;
