import type { AppState } from '../types/frolic';
import { createInitialAppState, parseAndValidateBackup } from './frolicLogic';

export const STORAGE_KEY = 'queer_frolic_state_v1';

export function loadAppState(): AppState {
  if (typeof window === 'undefined') return createInitialAppState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialAppState();
    const parsed = parseAndValidateBackup(raw);
    if (parsed.ok) return parsed.state;
    return createInitialAppState();
  } catch {
    return createInitialAppState();
  }
}

export function saveAppState(state: AppState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota or storage restriction errors silently.
  }
}
