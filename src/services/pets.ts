import { SAMPLE_PETS, type PetRecord } from '../content/pets';

/**
 * Single data boundary for adoptable animals.
 * Replace the implementation inside getPets() and getPet() with a Shelterluv
 * fetch call (via a server-side endpoint) when live integration is approved.
 */
export async function getPets(): Promise<PetRecord[]> {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(SAMPLE_PETS);
    }, 120);
  });
}

export async function getPet(id: string): Promise<PetRecord | null> {
  const pets = await getPets();
  return pets.find((pet) => pet.id === id) ?? null;
}
