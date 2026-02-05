import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { HealthCheckDto, SystemInfoDto } from 'src/modules/health/dto';
import { HealthService } from 'src/modules/health/services';

/**
 * Health controller
 * Handles health check and system info endpoints
 */
@ApiTags('Health')
@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  @ApiOperation({
    summary: 'Health check',
    description: 'Returns the health status of the API and database',
  })
  @ApiResponse({
    status: 200,
    description: 'Health check result',
    type: HealthCheckDto,
  })
  async checkHealth() {
    return this.healthService.checkHealth();
  }

  @Get('info')
  @ApiOperation({
    summary: 'System information',
    description: 'Returns information about the API system',
  })
  @ApiResponse({
    status: 200,
    description: 'System information',
    type: SystemInfoDto,
  })
  getInfo() {
    return this.healthService.getSystemInfo();
  }
}
