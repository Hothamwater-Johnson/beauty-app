import type { Preferences, Profile } from './models';

export interface StoragePort {
  loadProfile(): Promise<Profile | null>;
  saveProfile(profile: Profile): Promise<void>;
  clearProfile(): Promise<void>;
  loadPreferences(): Promise<Preferences | null>;
  savePreferences(preferences: Preferences): Promise<void>;
  clearPreferences(): Promise<void>;
}

export type OutboundLinkFailure = 'invalid-url' | 'unsupported' | 'open-failed';
export type OutboundLinkResult =
  { ok: true } | { ok: false; reason: OutboundLinkFailure };

export interface OutboundLinkPort {
  open(url: string): Promise<OutboundLinkResult>;
}
