import fs from 'fs';
import path from 'path';

/**
 * Global Configuration for NSU RDS Test Automation.
 *
 * Local environment overrides should live in `.env` (gitignored) or shell
 * environment variables (`$env:BASE_URL="..."`), keeping this file conflict-free.
 */
if (!process.env.BASE_URL && !process.env.RDS_BASE_URL) {
  const envPath = path.resolve(process.cwd(), '.env');
  if (fs.existsSync(envPath)) {
    process.loadEnvFile?.(envPath);
  }
}

export const BASE_URL: string =
  process.env.BASE_URL || process.env.RDS_BASE_URL || 'http://10.102.11.101:9090/';
