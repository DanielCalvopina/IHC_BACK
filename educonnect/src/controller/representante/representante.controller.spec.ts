import { Test, TestingModule } from '@nestjs/testing';
import { RepresentanteController } from './representante.controller';

describe('RepresentanteController', () => {
  let controller: RepresentanteController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RepresentanteController],
    }).compile();

    controller = module.get<RepresentanteController>(RepresentanteController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
