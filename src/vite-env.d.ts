/// <reference types="vite/client" />

declare const __APP_VERSION__: string;
declare const __IS_BETA_BUILD__: boolean;
declare const __BUILD_ID__: string;
declare const __BUILD_DATE__: string;

interface ImportMetaEnv {
  readonly VITE_HAVOC_API_BASE?: string;
  readonly VITE_HAVOC_BUGS_BASE?: string;
  readonly VITE_HAVOC_SYNC_BASE?: string;
  readonly VITE_HAVOC_RELAY_BASE?: string;
  readonly VITE_HAVOC_TRAKT_BASE?: string;
  readonly VITE_HAVOC_MAL_BASE?: string;
  readonly VITE_HAVOC_TVDB_BASE?: string;
}

interface Window {
  __havocStremioDeeplink?: boolean;
  __havocInstallerOpen?: boolean;
}
