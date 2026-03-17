import { PrismaClient, RoleCode } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const roles: Array<{ code: RoleCode; name: string }> = [
    { code: 'SUPER_ADMIN', name: 'Super admin' },
    { code: 'DISTRICT_ADMIN', name: 'District admin' },
    { code: 'OFFICE_OPERATOR', name: 'Office operator' },
    { code: 'GUARD', name: 'Guard' },
    { code: 'CLUB_MANAGER', name: 'Club manager' },
    { code: 'ANGLER', name: 'Angler' },
  ];

  for (const role of roles) {
    await prisma.role.upsert({
      where: { code: role.code },
      update: { name: role.name },
      create: role,
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    // eslint-disable-next-line no-console
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

