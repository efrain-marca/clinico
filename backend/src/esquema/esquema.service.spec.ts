import { Test, TestingModule } from '@nestjs/testing';
import { EsquemaService } from './esquema.service';

describe('EsquemaService', () => {
  let service: EsquemaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EsquemaService],
    }).compile();

    service = module.get<EsquemaService>(EsquemaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
