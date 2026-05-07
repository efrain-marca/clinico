import { Test, TestingModule } from '@nestjs/testing';
import { RefistrovacunaService } from './refistrovacuna.service';

describe('RefistrovacunaService', () => {
  let service: RefistrovacunaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RefistrovacunaService],
    }).compile();

    service = module.get<RefistrovacunaService>(RefistrovacunaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
