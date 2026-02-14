import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.merchant.upsert({
    where: { name: 'Amazon' },
    update: {},
    create: {
      name: 'Amazon',
      category: 'eCommerce',
      pattern: 'amzn|amazon|amz',
    },
  });

  console.log('Seed completed');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });