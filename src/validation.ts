import { z } from 'zod';

export const getUsersSchemaLoose = z.object({
  ids: z.string().optional(),
});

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
