/* Post seed data */
import { PrismaClient } from '@prisma/client';
export async function seedPosts(prisma: PrismaClient) {
  await prisma.posts.createMany({
    data: [
      { user_id: 1, content: 'Hello World!' },
      { user_id: 2, content: 'Prisma is awesome!' }
    ]
  });
}