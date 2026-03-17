import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsUUID, Length } from 'class-validator';

export class CreateClubDto {
  @ApiProperty({ format: 'uuid' })
  @IsUUID()
  districtId!: string;

  @ApiProperty({ example: 'K001' })
  @IsString()
  @Length(2, 20)
  code!: string;

  @ApiProperty({ example: 'Koło PZW nr 1' })
  @IsString()
  @Length(2, 200)
  name!: string;
}

