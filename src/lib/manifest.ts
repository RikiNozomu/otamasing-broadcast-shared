/**
 * The asset lists of this repo's own site (GitHub Pages, public/manifest.json), read by the apps at run time,
 * so adding or changing an asset here needs no change in the apps.
 */
import { useSyncExternalStore } from "react";

export interface Manifest {
  /** Owners' / stables' silks: name shown in the dock and saved in race JSON, picture path from the site root. */
  silks: { name: string; file: string }[];
}

/** The shared site. VITE_SHARED_URL (set when the app is built) points elsewhere, e.g. a local copy in e2e tests. */
export const SHARED_URL = new URL(import.meta.env.VITE_SHARED_URL || "https://rikinozomu.github.io/otamasing-broadcast-shared/", globalThis.location?.href);

/** URL of a file of the shared site, from its path in the manifest. */
export const sharedUrl = (path: string): string => new URL(path, SHARED_URL).href;

let manifest: Manifest | null = null;
let loading: Promise<Manifest> | null = null;
const listeners = new Set<() => void>();

/** Loads the manifest once (fresh from the server on each app start); an error leaves the lists empty. */
export function loadManifest(): Promise<Manifest> {
  return (loading ??= fetch(sharedUrl("manifest.json"), { cache: "no-cache" })
    .then((r) => { if (!r.ok) throw new Error(`manifest.json: HTTP ${r.status}`); return r.json() as Promise<Manifest>; })
    .catch((e) => { console.error("otamasing-broadcast-shared: could not load the asset list", e); return { silks: [] }; })
    .then((m) => { manifest = m; listeners.forEach((f) => f()); return m; }));
}

/** The manifest once loaded, else null (and starts loading it). */
export function getManifest(): Manifest | null {
  if (!manifest) void loadManifest();
  return manifest;
}

const subscribe = (f: () => void) => { listeners.add(f); return () => { listeners.delete(f); }; };
/** React: the manifest (null until loaded); the component draws again once it arrives. */
export const useManifest = (): Manifest | null => useSyncExternalStore(subscribe, getManifest);
