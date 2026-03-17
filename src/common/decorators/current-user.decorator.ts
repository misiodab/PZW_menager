import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { RoleCode } from '@prisma/client';

export type RequestUser = {
  userId: string;
  email: string;
  roles: RoleCode[];
};

export const CurrentUser = createParamDecorator((_data: unknown, ctx: ExecutionContext) => {
  const req = ctx.switchToHttp().getRequest();
  return req.user as RequestUser | undefined;
});

