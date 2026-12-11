/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL for content assets, e.g. https://assets.example.com/portfolio. Unset in local dev. */
  readonly VITE_ASSET_BASE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
