import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
(async () => {
  try {
    await prisma.item.create({ data: { title: "Getting started with What would be the next social media platform or niche it ...", description: "Your first record in the system." } });
  } finally {
    await prisma.$disconnect();
  }
})();
