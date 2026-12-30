/// <reference types="vite/client" />

interface ImportMetaEnv {
  // Feature Flags
  readonly VITE_ENABLE_ANALYTICS?: string
  readonly VITE_ENABLE_DEBUG_MODE?: string

  // Analytics Configuration
  readonly VITE_GOOGLE_ANALYTICS_ID?: string

  // App Metadata
  readonly VITE_APP_VERSION?: string
  readonly VITE_APP_NAME?: string

  // Environment Variables
  readonly MODE: 'development' | 'production' | 'test'
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
