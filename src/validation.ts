import { z } from 'zod';
import { base64ToBlob } from 'file64';

export const allowedImageTypes: Record<string, string> = {
  'image/png': '.png',
  'image/jpg': '.jpg',
  'image/jpeg': '.jpeg',
};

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
export const getUserSchema = z.object({
  userId: z.string(),
});

export const getUsersSchema = z.object({
  roomId: z.string().optional(),
  groupId: z.string().optional(),
  name: z.string().optional(),
});

export const updateUserSchema = z.object({
  name: z.string().optional(),
  image: z
    .string()
    .optional()
    .refine(async (base64Image) => {
      if (!base64Image) return true;

      const blob = await base64ToBlob(base64Image);

      return blob.size <= 5 * 1000000 && blob.type in allowedImageTypes;
    }),
});

/**
 * ROOM
 */
export const getRoomsSchema = z.object({
  building: z.string().optional(),
  isPublic: z.boolean().optional(),
  name: z.string().optional(),
  isFreeFromDate: z.date().optional(),
  isFreeToDate: z.date().optional(),
});

export const getRoomSchema = z.object({
  roomId: z.string(),
});

export const createRoomSchema = z.object({
  building: z.string(),
  name: z.string().min(4),
  isPublic: z.boolean().optional(),
});

export const updateRoomSchema = z.object({
  roomId: z.string(),
  building: z.string().optional(),
  name: z.string().min(4).optional(),
  isPublic: z.boolean().optional(),
  group: z.string().nullish(),
  users: z
    .array(
      z.object({ userId: z.string(), isAdministrator: z.boolean().optional() })
    )
    .optional(),
});

export const deleteRoomSchema = z.object({
  roomId: z.string(),
});

export const addUserToRoomSchema = z.object({
  roomId: z.string(),
  userId: z.string(),
});

export const removeUserFromRoomSchema = z.object({
  roomId: z.string(),
  userId: z.string(),
});

export const upsertRoomAdministratorSchema = z.object({
  roomId: z.string(),
  userId: z.string(),
});

export const removeRoomAdministratorSchema = z.object({
  roomId: z.string(),
});

/**
 * GROUP
 */
export const getGroupsSchema = z.object({
  name: z.string().optional(),
});

export const getGroupSchema = z.object({
  groupId: z.string(),
});

export const createGroupSchema = z.object({
  name: z.string().min(4),
});

export const updateGroupSchema = z.object({
  groupId: z.string(),
  name: z.string().min(4).optional(),
  parentGroupId: z.string().nullish(),
  groupChildren: z.array(z.string()).optional(),
  users: z
    .array(
      z.object({ userId: z.string(), isAdministrator: z.boolean().optional() })
    )
    .optional(),
  rooms: z.array(z.string()).optional(),
});

export const deleteGroupSchema = z.object({
  groupId: z.string(),
});

export const addUserToGroupSchema = z.object({
  groupId: z.string(),
  userId: z.string(),
});

export const upsertGroupAdministratorSchema = z.object({
  groupId: z.string(),
  userId: z.string(),
});

export const removeGroupAdministratorSchema = z.object({
  userId: z.string(),
  groupId: z.string(),
});

export const removeUserFromGroupSchema = z.object({
  groupId: z.string(),
  userId: z.string(),
});

export const addRoomToGroupSchema = z.object({
  roomId: z.string(),
  groupId: z.string(),
});

export const removeRoomFromGroupSchema = z.object({
  roomId: z.string(),
  groupId: z.string(),
});

export const addChildGroupToGroupSchema = z.object({
  parentGroupId: z.string(),
  childGroupId: z.string(),
});

export const removeChildGroupFromGroupSchema = z.object({
  parentGroupId: z.string(),
  childGroupId: z.string(),
});

/**
 * ROOM-BOOKING
 */
export const createRoomBookingRequestSchema = z.object({
  roomId: z.string(),
  userId: z.string().optional(),
  dateFrom: z.date(),
  dateTo: z.date(),
});

export const updateRoomBookingRequestSchema = z.object({
  roomBookingId: z.string(),
  dateFrom: z.date().optional(),
  dateTo: z.date().optional(),
  visitors: z.array(z.string()).optional(),
});

export const deleteRoomBookingRequestSchema = z.object({
  roomBookingId: z.string(),
});

export const resolveRoomBookingRequestSchema = z.object({
  roomBookingId: z.string(),
  accept: z.boolean(),
});

export const getRoomBookingRequestSchema = z.object({
  roomBookingId: z.string(),
});

export const getRoomBookingsSchema = z.object({
  roomId: z.string().optional(),
  userId: z.string().optional(),
  fromIsGte: z.date().optional(),
  toIsGte: z.date().optional(),
  skip: z.number().optional(),
  take: z.number().optional(),
});

/**
 * BUILDING
 */

export const createBuildingSchema = z.object({
  name: z.string().min(4),
});

export const updateBuildingSchema = z.object({
  buildingId: z.string(),
  name: z.string().min(4).optional(),
});

export const deleteBuildingSchema = z.object({
  buildingId: z.string(),
});

export const getBuildingSchema = z.object({
  buildingId: z.string(),
});

export const getBuildingsSchema = z.object({
  name: z.string().optional(),
});
