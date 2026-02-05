import { HealthStatus, ServiceStatus } from '../enums';

/**
 * Health check result interface
 */
export interface HealthCheckResult {
  success: boolean;
  status: HealthStatus;
  message: string;
  timestamp: string;
  version: string;
  services: {
    api: ServiceStatus;
    database: ServiceStatus;
    [key: string]: ServiceStatus;
  };
}

/**
 * System information interface
 */
export interface SystemInfo {
  success: boolean;
  data: {
    name: string;
    version: string;
    description: string;
    features: string[];
    endpoints: Record<string, string>;
  };
}
