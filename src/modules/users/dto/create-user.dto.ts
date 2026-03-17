import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import type { RoleCode } from '@prisma/client';
import { IsArray, IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateUserProfileDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  firstName?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  lastName?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  phone?: string;
}

export class CreateUserDto {
  @ApiProperty({ example: 'user@example.com' })
  @IsEmail()
  email!: string;

  @ApiProperty({ minLength: 8 })
  @IsString()
  @MinLength(8)
  password!: string;

  @ApiPropertyOptional({ isArray: true, enum: ['SUPER_ADMIN', 'ANGLER'] })
  @IsOptional()
  @IsArray()
  roles?: RoleCode[];

  @ApiPropertyOptional({ type: CreateUserProfileDto })
  @IsOptional()
  profile?: CreateUserProfileDto;
}

