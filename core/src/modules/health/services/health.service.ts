import { Injectable, Logger } from '@nestjs/common';
import { DatabaseService } from 'src/infrastructure';
import {
  HealthCheckResult,
  HealthStatus,
  APP_VERSION,
  ServiceStatus,
  SystemInfo,
  APP_NAME,
} from 'src/shared';

@Injectable()
export class HealthService {
  private readonly logger = new Logger(HealthService.name);

  constructor(private readonly databaseService: DatabaseService) {}

  async checkHealth(): Promise<HealthCheckResult> {
    const dbHealthy = await this.databaseService.healthCheck();
    const apiHealthy = true;

    const allHealthy = dbHealthy && apiHealthy;
    const anyHealthy = dbHealthy || apiHealthy;
    const status = allHealthy
      ? HealthStatus.HEALTHY
      : anyHealthy
        ? HealthStatus.DEGRADED
        : HealthStatus.UNHEALTHY;

    return {
      success: true,
      status,
      message: allHealthy
        ? 'All services are operational'
        : dbHealthy
          ? 'API is running but database connection failed'
          : 'System is unhealthy',
      timestamp: new Date().toISOString(),
      version: APP_VERSION,
      services: {
        api: apiHealthy ? ServiceStatus.HEALTHY : ServiceStatus.UNHEALTHY,
        database: dbHealthy ? ServiceStatus.HEALTHY : ServiceStatus.UNHEALTHY,
      },
    };
  }

  /**
   * Get system information
   */
  getSystemInfo(): SystemInfo {
    return {
      success: true,
      data: {
        name: APP_NAME,
        version: APP_VERSION,
        description: 'NestJS API with clean architecture',
        features: [
          'OpenAPI Documentation',
          'Type-safe validation',
          'Error handling',
          'Request logging',
          'Health checks',
        ],
        endpoints: {
          health: '/health',
          info: '/health/info',
        },
      },
    };
  }
}
