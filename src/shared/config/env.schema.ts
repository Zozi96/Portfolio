import { z } from 'zod';

// The site's CSP forbids eval, which Zod would otherwise probe for.
z.config({ jitless: true });

/**
 * Environment Variable Schema
 * Validates all required environment variables with Zod
 */
export const envSchema = z.object({
  // Feature Flags
  VITE_ENABLE_ANALYTICS: z
    .string()
    .optional()
    .default('false')
    .transform((val) => val === 'true'),
  VITE_ENABLE_DEBUG_MODE: z
    .string()
    .optional()
    .default('false')
    .transform((val) => val === 'true'),

  // Analytics Configuration
  VITE_GOOGLE_ANALYTICS_ID: z.string().optional(),

  // Error Monitoring
  VITE_SENTRY_DSN: z.string().optional(),

  // App Metadata
  VITE_APP_VERSION: z.string().default('1.0.0'),
  VITE_APP_NAME: z.string().default('Portfolio'),

  // Environment Variables
  MODE: z.enum(['development', 'production', 'test']).default('development'),
});

export type EnvSchema = z.infer<typeof envSchema>;