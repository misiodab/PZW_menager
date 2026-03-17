import { ApiProperty } from '@nestjs/swagger';
import { IsString, Length } from 'class-validator';

export class CreateDistrictDto {
  @ApiProperty({ example: 'O01' })
  @IsString()
  @Length(2, 20)
  code!: string;

  @ApiProperty({ example: 'Okręg PZW Warszawa' })
  @IsString()
  @Length(2, 200)
  name!: string;
}

