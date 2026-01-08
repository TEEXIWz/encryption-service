import { Test, TestingModule } from '@nestjs/testing';
import { AppService } from './app.service';

describe('AppService', () => {
  let service: AppService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AppService],
    }).compile();

    service = module.get<AppService>(AppService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('Encryption Flow', () => {
    it('should encrypt and decrypt correctly (Round Trip)', () => {
      const originalText = 'Secret Text';

      const encryptResult = service.encryptData(originalText);

      expect(encryptResult.successful).toBe(true);

      if (!encryptResult.data) {
        throw new Error('Encryption returned null data');
      }

      expect(encryptResult.data).toBeDefined();
      expect(encryptResult.data.data1).toBeDefined();
      expect(encryptResult.data.data2).toBeDefined();

      const decryptResult = service.decryptData(
        encryptResult.data.data1,
        encryptResult.data.data2,
      );

      expect(decryptResult.successful).toBe(true);

      if (!decryptResult.data) {
        throw new Error('Decryption failed: returned null data');
      }

      expect(decryptResult.data.payload).toEqual(originalText);
    });
  });
});
