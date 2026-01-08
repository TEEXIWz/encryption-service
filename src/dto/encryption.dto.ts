import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  Length,
  IsNotEmpty,
  IsBoolean,
  IsOptional,
} from 'class-validator';

export class EncryptRequestDto {
  @ApiProperty({
    example: 'Hello World',
    description: 'ข้อความที่ต้องการเข้ารหัส (0-2000 ตัวอักษร)',
  })
  @IsString()
  @Length(0, 2000)
  @IsNotEmpty()
  payload: string;
}

export class DecryptRequestDto {
  @ApiProperty({ description: 'Key ที่ถูก RSA Encrypt มาแล้ว (Data1)' })
  @IsString()
  @IsNotEmpty()
  data1: string;

  @ApiProperty({ description: 'Payload ที่ถูก AES Encrypt มาแล้ว (Data2)' })
  @IsString()
  @IsNotEmpty()
  data2: string;
}

export class ServiceResponseDto {
  @ApiProperty()
  @IsBoolean()
  successful: boolean;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  error_code?: string;

  @ApiProperty()
  data: any;
}
