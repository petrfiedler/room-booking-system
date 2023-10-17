import { z } from 'zod';

/**
 * MANY
 */
export const getUsersSchemaLoose = z.object({
  ids: z.string().optional(),
});

export const getRoomsSchemaLoose = z.object({
  ids: z.string().optional(),
});

export const getGroupsSchemaLoose = z.object({
  ids: z.string().optional(),
});

/**
 * SINGLE
 */
export const getGroupSchemaLoose = z.object({
  id: z.string(),
});

export const getUserSchemaLoose = z.object({
  id: z.string(),
});

export const getRoomSchemaLoose = z.object({
  id: z.string(),
});

/**
 * AUTH
 */

export const credentialsSignUpSchema = z
  .object({
    email: z.string().email(),
    password: z.string(),
    confirmPassword: z.string(),
  })
  .superRefine(({ confirmPassword, password }, ctx) => {
    if (confirmPassword !== password) {
      ctx.addIssue({
        code: 'custom',
        message: 'The passwords did not match',
      });
    }
  });

export const credentialsSignInSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

/**
 * Garbage
 */
export const getUsersSchema = z.object({
  ids: z.array(z.string()).optional(),
});

export const getUserSchema = z.object({
  id: z.string().optional(),
});

export const getRoomsSchema = z.object({
  ids: z.array(z.string()).optional(),
});

export const getRoomSchema = z.object({
  id: z.string().optional(),
});

export const getGroupsSchema = z.object({
  ids: z.array(z.string()).optional(),
});

export const getGroupSchema = z.object({
  id: z.string().optional(),
});
