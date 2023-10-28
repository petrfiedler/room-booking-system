import { z } from 'zod';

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
        message: 'Passwords do not match',
        path: ['confirmPassword'],
      });
    }
  });

export const credentialsSignInSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

/**
 * USER
 */
export const getUsersSchema = z.object({
  ids: z.array(z.string()).optional(),
});

export const getUserSchema = z.object({
  id: z.string().optional(),
});

/**
 * ROOM
 */
export const getRoomsSchema = z.object({
  ids: z.array(z.string()).optional(),
  isPublic: z.boolean().optional(),
  name: z.string().optional(),
});

export const getRoomSchema = z.object({
  id: z.string(),
});

export const createRoomSchema = z.object({
  name: z.string().min(4),
  isPublic: z.boolean().optional(),
});

export const deleteRoomSchema = z.object({
  id: z.string(),
});

export const addUserToRoomSchema = z.object({
  roomId: z.string(),
  userId: z.string(),
});

export const changeRoomAdministratorSchema = z.object({
  roomOnUserId: z.string(),
  groupId: z.string(),
  roomId: z.string(),
  userId: z.string(),
});

/**
 * GROUP
 */
export const getGroupsSchema = z.object({
  ids: z.array(z.string()).optional(),
});

export const getGroupSchema = z.object({
  id: z.string().optional(),
});

export const createGroupSchema = z.object({
  name: z.string().min(4),
});

export const deleteGroupSchema = z.object({
  id: z.string(),
});

export const addUserToGroupSchema = z.object({
  groupId: z.string(),
  userId: z.string(),
});

export const addRoomToGroupSchema = z.object({
  roomId: z.string(),
  groupId: z.string(),
});

/**
 * ROOM-BOOKING
 */
export const createBookRoomRequestSchema = z.object({
  id: z.string(),
  userId: z.string().optional(),
  dateFrom: z.string().datetime(),
  dateTo: z.string().datetime(),
});

export const resolveBookRoomRequestSchema = z.object({
  id: z.string(),
  accept: z.boolean(),
});

export const getBookRoomRequestSchema = z.object({
  id: z.string(),
});
