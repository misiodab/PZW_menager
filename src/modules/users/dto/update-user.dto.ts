import { ApiPropertyOptional } from '@nestjs/swagger';
import type { RoleCode } from '@prisma/client';
import { IsArray, IsBoolean, IsEmail, IsOptional, IsString, MinLength } from 'class-validator';

import { CreateUserProfileDto } from '@/modules/users/dto/create-user.dto';

export class UpdateUserDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({ minLength: 8 })
  @IsOptional()
  @IsString()
  @MinLength(8)
  password?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiPropertyOptional({ isArray: true, enum: ['SUPER_ADMIN', 'ANGLER'] })
  @IsOptional()
  @IsArray()
  roles?: RoleCode[];

  @ApiPropertyOptional({ type: CreateUserProfileDto })
  @IsOptional()
  profile?: CreateUserProfileDto;
}

