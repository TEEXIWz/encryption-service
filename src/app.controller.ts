import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { AppService } from './app.service';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import {
  EncryptRequestDto,
  DecryptRequestDto,
  ServiceResponseDto,
} from './dto/encryption.dto';

@ApiTags('Encryption Service')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post('encrypt-data')
  @HttpCode(HttpStatus.OK)
  @ApiResponse({
    status: 200,
    description: 'Encrypted data successfully.',
    type: ServiceResponseDto,
  })
  encryptData(@Body() body: EncryptRequestDto) {
    return this.appService.encryptData(body.payload);
  }

  @Post('decrypt-data')
  @HttpCode(HttpStatus.OK)
  @ApiResponse({
    status: 200,
    description: 'Decrypted data successfully.',
    type: ServiceResponseDto,
  })
  decryptData(@Body() body: DecryptRequestDto) {
    return this.appService.decryptData(body.data1, body.data2);
  }

  @Get('health')
  @ApiOperation({ summary: 'Health check endpoint' })
  @ApiResponse({ status: 200, description: 'Service is healthy' })
  getHealth() {
    return this.appService.getHealth();
  }
}
