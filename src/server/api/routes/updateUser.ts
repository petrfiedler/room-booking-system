import { TRPCError } from '@trpc/server';
import { allowedImageTypes, updateUserSchema } from '@/validation';
import { AccountSchema, UserSchema } from 'prisma/generated/zod';
import { z } from 'zod';
import { authedProcedure } from '../procedures/authedProcedure';
import path from 'path';
import { writeFile } from 'fs/promises';
import { base64ToBlob } from 'file64';

export const updateUser = authedProcedure
  .meta({
    openapi: {
      enabled: true,
      method: 'PUT',
      path: '/user',
      protect: true,
    },
  })
  .input(updateUserSchema)
  .output(
    UserSchema.extend({
      accounts: z.array(AccountSchema),
    })
  )
  .mutation(async ({ input, ctx }) => {
    let filepath: string | undefined = undefined;

    const parsedImage = await z
      .string()
      .optional()
      .refine(async (base64Image) => {
        if (!base64Image) return true;

        const blob = await base64ToBlob(base64Image);

        return blob.size <= 1 * 1_000_000 && blob.type in allowedImageTypes;
      })
      .safeParseAsync(input.image);

    if (!parsedImage.success) throw new TRPCError({ code: 'BAD_REQUEST' });

    if (input.image) {
      const blob = await base64ToBlob(input.image);

      const buffer = Buffer.from(await blob.arrayBuffer());

      const filename = `${ctx.session.user.id}${allowedImageTypes[blob.type]}`;

      filepath = `http://localhost:3000/uploads/${filename}`;

      await writeFile(
        path.join(process.cwd(), `public/uploads/${filename}`),
        buffer
      );
    }

    const user = await ctx.prisma.user.update({
      where: {
        id: ctx.session.user.id,
      },
      data: {
        image: filepath,
        name: input.name,
      },
      include: {
        accounts: true,
      },
    });

    if (!user)
      throw new TRPCError({ code: 'NOT_FOUND', message: 'User not found.' });

    return user;
  });
