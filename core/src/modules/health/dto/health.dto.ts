import { ApiProperty } from '@nestjs/swagger';

/**
 * Health check response DTO
 */
export class HealthCheckDto {
  @ApiProperty({ example: true })
  success: boolean;

  @ApiProperty({ enum: ['healthy', 'degraded', 'unhealthy'] })
  status: string;

  @ApiProperty({ example: 'All services are operational' })
  message: string;

  @ApiProperty({ example: '2025-01-29T10:00:00.000Z' })
  timestamp: string;

  @ApiProperty({ example: '1.0.0' })
  version: string;

  @ApiProperty({ type: Object })
  services: Record<string, string>;
}

/**
 * System info response DTO
 */
export class SystemInfoDto {
  @ApiProperty({ example: true })
  success: boolean;

  @ApiProperty({ type: Object })
  data: {
    name: string;
    version: string;
    description: string;
    features: string[];
    endpoints: Record<string, string>;
  };
}
