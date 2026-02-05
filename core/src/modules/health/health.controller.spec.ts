import { Test, TestingModule } from '@nestjs/testing';
import { HealthController } from './controllers/health.controller';
import { HealthService } from './services/health.service';
import { DatabaseService } from '../../infrastructure/database/database.service';
import { HealthStatus, ServiceStatus } from '../../shared/enums';

describe('HealthController', () => {
  let controller: HealthController;

  const mockDatabaseService = {
    healthCheck: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [
        HealthService,
        {
          provide: DatabaseService,
          useValue: mockDatabaseService,
        },
      ],
    }).compile();

    controller = module.get<HealthController>(HealthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('checkHealth', () => {
    it('should return healthy status when all services are operational', async () => {
      mockDatabaseService.healthCheck.mockResolvedValue(true);

      const result = await controller.checkHealth();

      expect(result).toHaveProperty('success', true);
      expect(result).toHaveProperty('status', HealthStatus.HEALTHY);
      expect(result.services.database).toBe(ServiceStatus.HEALTHY);
    });

    it('should return degraded status when database is unhealthy', async () => {
      mockDatabaseService.healthCheck.mockResolvedValue(false);

      const result = await controller.checkHealth();

      expect(result).toHaveProperty('status', HealthStatus.DEGRADED);
      expect(result.services.database).toBe(ServiceStatus.UNHEALTHY);
    });
  });

  describe('getInfo', () => {
    it('should return system information', () => {
      const result = controller.getInfo();

      expect(result).toHaveProperty('success', true);
      expect(result.data).toHaveProperty('name');
      expect(result.data).toHaveProperty('version');
      expect(result.data).toHaveProperty('features');
      expect(Array.isArray(result.data.features)).toBe(true);
    });
  });
});
