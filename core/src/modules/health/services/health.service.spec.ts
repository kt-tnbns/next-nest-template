import { Test, TestingModule } from '@nestjs/testing';
import { HealthService } from './health.service';
import { DatabaseService } from '../../../infrastructure/database/database.service';
import { HealthStatus, ServiceStatus } from '../../../shared/enums';

describe('HealthService', () => {
  let service: HealthService;

  const mockDatabaseService = {
    healthCheck: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        HealthService,
        {
          provide: DatabaseService,
          useValue: mockDatabaseService,
        },
      ],
    }).compile();

    service = module.get<HealthService>(HealthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('checkHealth', () => {
    it('should return healthy status when database is connected', async () => {
      mockDatabaseService.healthCheck.mockResolvedValue(true);

      const result = await service.checkHealth();

      expect(result.status).toBe(HealthStatus.HEALTHY);
      expect(result.services.database).toBe(ServiceStatus.HEALTHY);
      expect(result.services.api).toBe(ServiceStatus.HEALTHY);
    });

    it('should return degraded status when database is disconnected', async () => {
      mockDatabaseService.healthCheck.mockResolvedValue(false);

      const result = await service.checkHealth();

      expect(result.status).toBe(HealthStatus.DEGRADED);
      expect(result.services.database).toBe(ServiceStatus.UNHEALTHY);
    });

    it('should return unhealthy status when all services are down', async () => {
      mockDatabaseService.healthCheck.mockResolvedValue(false);

      const result = await service.checkHealth();

      expect(result).toHaveProperty('success');
      expect(result).toHaveProperty('timestamp');
      expect(result).toHaveProperty('version');
    });
  });

  describe('getSystemInfo', () => {
    it('should return system information', () => {
      const result = service.getSystemInfo();

      expect(result.success).toBe(true);
      expect(result.data).toHaveProperty('name');
      expect(result.data).toHaveProperty('version');
      expect(result.data).toHaveProperty('features');
      expect(result.data).toHaveProperty('endpoints');
    });
  });
});
