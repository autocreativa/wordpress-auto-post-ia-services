import { Test, TestingModule } from '@nestjs/testing';
import { AutomatorService } from './automator.service';

describe('AutomatorService', () => {
  let service: AutomatorService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AutomatorService],
    }).compile();

    service = module.get<AutomatorService>(AutomatorService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
