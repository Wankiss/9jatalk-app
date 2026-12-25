// TEMPORARY stand-in for Clerk. Kept in memory only, so every reload starts signed out.
import { useSyncExternalStore } from 'react';

let signedIn = false;
const listeners = new Set<() => void>();

export function setSignedIn(value: boolean) {
  signedIn = value;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useSignedIn() {
  return useSyncExternalStore(subscribe, () => signedIn);
}
