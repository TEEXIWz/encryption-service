import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;
  let appService: AppService;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
    appService = app.get<AppService>(AppService);
  });

  it('should be defined', () => {
    expect(appController).toBeDefined();
    expect(appService).toBeDefined();
  });

  it('should integrate with service correctly', () => {
    const encryptResult = appController.encryptData({ payload: 'Test' });
    expect(encryptResult.successful).toBe(true);

    if (encryptResult.data) {
      const decryptResult = appController.decryptData({
        data1: encryptResult.data.data1,
        data2: encryptResult.data.data2,
      });
      expect(decryptResult.successful).toBe(true);
      expect(decryptResult.data?.payload).toBe('Test');
    }
  });
});
