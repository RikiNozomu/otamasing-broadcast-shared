/**
 * Owners' / stables' silks from the Figma "Silk" component (PNGs, transparent, 396x336), by name.
 * The list and pictures live on the shared site (public/manifest.json + public/silks/), read at run time.
 * A horse's race JSON `silks` holds one of these names; "" = no silks.
 */
import { getManifest, loadManifest, sharedUrl, useManifest } from "./manifest";

export interface SilksItem { name: string; file: string }

/** URL of the silks picture of this name, or undefined for "" / an unknown name / before the list has loaded. */
export function silksUrl(name: string): string | undefined {
  const s = name ? getManifest()?.silks.find((x) => x.name === name) : undefined;
  return s && sharedUrl(s.file);
}

/** The same once the list has loaded (for code outside React). */
export const silksUrlAsync = (name: string): Promise<string | undefined> => loadManifest().then(() => silksUrl(name));

/** React: the silks list, A to Z ([] until loaded); the component draws again once it arrives. */
export const useSilks = (): readonly SilksItem[] => useManifest()?.silks ?? NONE;
const NONE: readonly SilksItem[] = [];
