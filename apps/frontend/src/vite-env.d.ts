/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_GO_URL: string;
  readonly VITE_API_EXPRESS_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
