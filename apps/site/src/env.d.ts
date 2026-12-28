/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Public origin of the editor, for example `https://example.com/`. */
  readonly PUBLIC_APP_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
