/**
 * Mapas temáticos. `style` escolhe o conjunto de props/arquitetura em world/world.js;
 * iluminação, névoa e partículas ambientes são definidas aqui por tema.
 */
export const MAPS = [
  {
    id: "walls", name: "Muralha Maria", place: "MURALHAS · ATTACK ON TITAN", style: "walls", mood: "FIM DE TARDE · PEDRA E MURALHAS",
    sky: 0x87928b, fog: 0x4b5a54, fogNear: 25, fogFar: 66, ground: 0x50564e, path: 0x777765, wall: 0x747467, roof: 0x765145, accent: 0xdb8057, plant: 0x9da98b,
    sun: { color: 0xffdfbd, intensity: 3.15, position: [-14, 25, -8] }, hemi: { sky: 0xe4e6d9, intensity: 2.15 },
    particles: { color: 0xd8c9a8, count: 90, size: 0.06, mode: "drift", speed: 0.25 }, lights: []
  },
  {
    id: "leaf", name: "Vila da Folha", place: "KONOHA · NARUTO", style: "leaf", mood: "MANHÃ · TELHADOS E LANTERNAS",
    sky: 0x829b91, fog: 0x42554a, fogNear: 22, fogFar: 62, ground: 0x485544, path: 0x807458, wall: 0x817b68, roof: 0x923f36, accent: 0xd45a43, plant: 0xc8aa61,
    sun: { color: 0xfff0cf, intensity: 3.0, position: [-10, 26, 10] }, hemi: { sky: 0xeaf0dc, intensity: 2.25 },
    particles: { color: 0xf3b7c4, count: 120, size: 0.09, mode: "fall", speed: 0.5 },
    lights: [{ x: -18, y: 4.6, z: -10, color: 0xe79b53, intensity: 12, distance: 11 }, { x: 18, y: 4.6, z: 10, color: 0xe79b53, intensity: 12, distance: 11 }]
  },
  {
    id: "karakura", name: "Hueco Mundo", place: "PLANO ESPIRITUAL · BLEACH", style: "desert", mood: "NOITE ETERNA · OSSOS E CRISTAIS",
    sky: 0x1d2a33, fog: 0x1b2a33, fogNear: 14, fogFar: 52, ground: 0x6c7479, path: 0x8a9296, wall: 0xb8bdb4, roof: 0x44545c, accent: 0x67c6bb, plant: 0xd39c63,
    sun: { color: 0xa9c9ff, intensity: 2.0, position: [16, 22, -12] }, hemi: { sky: 0x8fb2c8, intensity: 1.5 },
    particles: { color: 0x7fe8dc, count: 110, size: 0.07, mode: "rise", speed: 0.35 },
    lights: [{ x: -19, y: 3, z: 0, color: 0x67c6bb, intensity: 14, distance: 12 }, { x: 19, y: 3, z: 0, color: 0x67c6bb, intensity: 14, distance: 12 }]
  },
  {
    id: "demonfall", name: "Namekusei", place: "PLANÍCIE ALIENÍGENA · DRAGON BALL", style: "alien", mood: "CÉU ESVERDEADO · ROCHAS E LAGOS",
    sky: 0x8fbf9a, fog: 0x4d7a5d, fogNear: 24, fogFar: 64, ground: 0x4c7a4d, path: 0x89a86b, wall: 0x7a9a6e, roof: 0x3f7a88, accent: 0x4fb7d6, plant: 0x84a574,
    sun: { color: 0xf3ffd0, intensity: 3.1, position: [12, 28, -6] }, hemi: { sky: 0xd8f0d6, intensity: 2.3 },
    particles: { color: 0xc8ffb0, count: 80, size: 0.08, mode: "rise", speed: 0.2 }, lights: []
  },
  {
    id: "jujutsu", name: "Shibuya", place: "TÓQUIO · JUJUTSU KAISEN", style: "city", mood: "NOITE CHUVOSA · NEON E CONCRETO",
    sky: 0x161c26, fog: 0x1a2230, fogNear: 12, fogFar: 54, ground: 0x30383f, path: 0x3d454c, wall: 0x59646b, roof: 0x343e4d, accent: 0x897cca, plant: 0x78b6a8,
    sun: { color: 0x9fb4ff, intensity: 1.6, position: [-12, 24, 8] }, hemi: { sky: 0x6f84a8, intensity: 1.4 },
    particles: { color: 0xaec4e8, count: 260, size: 0.05, mode: "rain", speed: 14 },
    lights: [{ x: -10, y: 5, z: -15, color: 0xff4fa8, intensity: 14, distance: 13 }, { x: 10, y: 5, z: 15, color: 0x4fc8ff, intensity: 14, distance: 13 }]
  }
];

export const getMap = (id) => MAPS.find((map) => map.id === id) ?? MAPS[0];
