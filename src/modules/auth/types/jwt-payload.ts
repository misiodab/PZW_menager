import type { RoleCode } from '@prisma/client';

export type JwtAccessPayload = {
  sub: string;
  email: string;
  roles: RoleCode[];
};

export type JwtRefreshPayload = {
  sub: string;
};

