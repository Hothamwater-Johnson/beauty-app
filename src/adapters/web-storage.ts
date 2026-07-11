import type { StoragePort } from '../domain/ports';

export function createWebStorageAdapter(): StoragePort {
  const unavailable = (): Promise<never> =>
    Promise.reject(
      new Error(
        'Web persistence is introduced with the profile experience in Phase 3.',
      ),
    );

  return {
    loadProfile: unavailable,
    saveProfile: unavailable,
    clearProfile: unavailable,
    loadPreferences: unavailable,
    savePreferences: unavailable,
    clearPreferences: unavailable,
  };
}
