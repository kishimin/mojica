/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  readonly VITE_ADSENSE_CLIENT_ID: string | undefined;
  readonly VITE_ADSENSE_SLOT_ID: string | undefined;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
