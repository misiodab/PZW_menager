import { ConflictException, ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { RoleCode } from '@prisma/client';
import * as argon2 from 'argon2';
import type { StringValue } from 'ms';

import { PrismaService } from '@/prisma/prisma.service';
import type { JwtAccessPayload, JwtRefreshPayload } from '@/modules/auth/types/jwt-payload';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  async register(email: string, password: string) {
    const existing = await this.prisma.user.findUnique({ where: { email } });
    if (existing) throw new ConflictException('Email already in use');

    const passwordHash = await argon2.hash(password);

    // Default role for new users
    const anglerRole = await this.prisma.role.findUnique({ where: { code: RoleCode.ANGLER } });
    if (!anglerRole) {
      throw new ForbiddenException('Roles not seeded. Run prisma seed.');
    }

    const user = await this.prisma.user.create({
      data: {
        email,
        passwordHash,
        profile: { create: {} },
        roles: { create: [{ roleId: anglerRole.id }] },
      },
      select: { id: true, email: true },
    });

    return user;
  }

  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({
      where: { email },
      include: { roles: { include: { role: true } } },
    });
    if (!user || !user.isActive) throw new UnauthorizedException('Invalid credentials');

    const ok = await argon2.verify(user.passwordHash, password);
    if (!ok) throw new UnauthorizedException('Invalid credentials');

    const roles = user.roles.map((ur) => ur.role.code);
    const tokens = await this.issueTokens({ userId: user.id, email: user.email, roles });

    await this.storeRefreshTokenHash(user.id, tokens.refreshToken);

    return tokens;
  }

  async refresh(refreshToken: string) {
    const payload = await this.verifyRefreshToken(refreshToken);
    const user = await this.prisma.user.findUnique({
      where: { id: payload.sub },
      include: { roles: { include: { role: true } } },
    });
    if (!user || !user.isActive) throw new UnauthorizedException('Invalid refresh token');
    if (!user.refreshTokenHash) throw new UnauthorizedException('Invalid refresh token');

    const ok = await argon2.verify(user.refreshTokenHash, refreshToken);
    if (!ok) throw new UnauthorizedException('Invalid refresh token');

    const roles = user.roles.map((ur) => ur.role.code);
    const tokens = await this.issueTokens({ userId: user.id, email: user.email, roles });
    await this.storeRefreshTokenHash(user.id, tokens.refreshToken);
    return tokens;
  }

  private async storeRefreshTokenHash(userId: string, refreshToken: string) {
    const hash = await argon2.hash(refreshToken);
    await this.prisma.user.update({
      where: { id: userId },
      data: { refreshTokenHash: hash },
    });
  }

  private async issueTokens(params: { userId: string; email: string; roles: RoleCode[] }) {
    const accessPayload: JwtAccessPayload = {
      sub: params.userId,
      email: params.email,
      roles: params.roles,
    };
    const refreshPayload: JwtRefreshPayload = { sub: params.userId };

    const accessExpiresIn = (this.config.get<string>('JWT_ACCESS_EXPIRES_IN') ?? '15m') as StringValue;
    const refreshExpiresIn = (this.config.get<string>('JWT_REFRESH_EXPIRES_IN') ?? '30d') as StringValue;

    const accessToken = await this.jwt.signAsync(accessPayload, {
      secret: this.config.getOrThrow<string>('JWT_ACCESS_SECRET'),
      expiresIn: accessExpiresIn,
    });
    const refreshToken = await this.jwt.signAsync(refreshPayload, {
      secret: this.config.getOrThrow<string>('JWT_REFRESH_SECRET'),
      expiresIn: refreshExpiresIn,
    });

    return { accessToken, refreshToken };
  }

  private async verifyRefreshToken(token: string): Promise<JwtRefreshPayload> {
    try {
      return await this.jwt.verifyAsync<JwtRefreshPayload>(token, {
        secret: this.config.getOrThrow<string>('JWT_REFRESH_SECRET'),
      });
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }
}

