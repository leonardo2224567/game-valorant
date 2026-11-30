import * as THREE from "three";
import { services } from "../core/services.js";
import { settings } from "../core/settings.js";
import { state } from "../core/state.js";
import { getMap } from "../data/maps.js";
import { createWorld } from "./world.js";

/** (Re)constrói o mundo do mapa/seed escolhidos e o instala na cena, descartando o anterior. */
export function rebuildWorld() {
  const { scene } = services;
  if (services.world) services.world.dispose();
  const map = getMap(state.mapId);
  const world = createWorld(map, { seed: state.mapSeed, quality: settings.graphics, reducedMotion: settings.reduceMotion });
  scene.add(world.group);
  scene.background = new THREE.Color(map.sky);
  scene.fog = new THREE.Fog(map.fog, map.fogNear, map.fogFar);
  services.world = world;
  services.vfx?.clear();
  return world;
}
