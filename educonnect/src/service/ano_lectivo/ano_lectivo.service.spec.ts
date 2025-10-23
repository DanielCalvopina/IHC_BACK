import { Test, TestingModule } from '@nestjs/testing';
import { AnoLectivoService } from './ano_lectivo.service';

describe('AnoLectivoService', () => {
  let service: AnoLectivoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AnoLectivoService],
    }).compile();

    service = module.get<AnoLectivoService>(AnoLectivoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
