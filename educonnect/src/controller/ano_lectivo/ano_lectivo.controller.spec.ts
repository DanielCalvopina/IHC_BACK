import { Test, TestingModule } from '@nestjs/testing';
import { AnoLectivoController } from './ano_lectivo.controller';

describe('AnoLectivoController', () => {
  let controller: AnoLectivoController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AnoLectivoController],
    }).compile();

    controller = module.get<AnoLectivoController>(AnoLectivoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
