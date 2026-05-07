import { Test, TestingModule } from '@nestjs/testing';
import { RefistrovacunaController } from './refistrovacuna.controller';

describe('RefistrovacunaController', () => {
  let controller: RefistrovacunaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RefistrovacunaController],
    }).compile();

    controller = module.get<RefistrovacunaController>(RefistrovacunaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
