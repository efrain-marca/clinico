import { Test, TestingModule } from '@nestjs/testing';
import { EsquemaController } from './esquema.controller';

describe('EsquemaController', () => {
  let controller: EsquemaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EsquemaController],
    }).compile();

    controller = module.get<EsquemaController>(EsquemaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
