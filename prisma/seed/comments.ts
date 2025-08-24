/* Comment seed data */
import { PrismaClient } from '@prisma/client';
export async function seedComments(prisma: PrismaClient) {
  await prisma.comments.createMany({
    data: [
      { post_id: 1, user_id: 2, content: 'Nice post!' },
      { post_id: 2, user_id: 1, content: 'Thank you!' }
    ]
  });
}