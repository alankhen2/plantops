import { initialPlants } from "./data";
import type { Plant } from "./types";

const STORAGE_KEY = "plantops.plants";

export function loadPlants(): Plant[] {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === null) {
    return initialPlants;
  }

  try {
    return JSON.parse(saved) as Plant[];
  } catch {
    return initialPlants;
  }
}

export function savePlants(plants: Plant[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(plants));
}