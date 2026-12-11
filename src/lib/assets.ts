/**
 * Turns a storage key from src/content/*.json (e.g. "about/bernie-me.webp")
 * into a URL.
 *
 * Keys resolve against VITE_ASSET_BASE_URL, so moving images to another host
 * is an env change and a rebuild. When the variable is unset (local dev), keys
 * resolve against public/assets/, served at <base>/assets/.
 */
const LOCAL_ASSET_BASE = `${import.meta.env.BASE_URL}assets`;

export function resolveAssetBase(configured: string | undefined): string {
  const base = configured?.trim();
  return base ? base : LOCAL_ASSET_BASE;
}

/** Joins a base URL and a key with exactly one slash between them. */
export function joinAssetUrl(base: string, key: string): string {
  return `${base.replace(/\/+$/, "")}/${key.replace(/^\/+/, "")}`;
}

const assetBase = resolveAssetBase(import.meta.env.VITE_ASSET_BASE_URL);

export function assetUrl(key: string): string {
  return joinAssetUrl(assetBase, key);
}
