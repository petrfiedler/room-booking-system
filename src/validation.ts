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
  ids: z
    .object({
      in: z.array(z.string()).optional(),
      notIn: z.array(z.string()).optional(),
    })
    .optional(),
});

export const getUserSchema = z.object({
  id: z.string().optional(),
});

/**
 * ROOM
 */
export const getRoomsSchema = z.object({
  building: z.string().optional(),
  ids: z
    .object({
      in: z.array(z.string()).optional(),
      notIn: z.array(z.string()).optional(),
    })
    .optional(),
  isPublic: z.boolean().optional(),
  name: z.string().optional(),
  isFreeFromDate: z.date().optional(),
  isFreeToDate: z.date().optional(),
});

export const getRoomSchema = z.object({
  id: z.string(),
});

export const createRoomSchema = z.object({
  building: z.string(),
  name: z.string().min(4),
  isPublic: z.boolean().optional(),
  group: z.string().optional(),
  administrator: z.string().optional(),
});

export const updateRoomSchema = z.object({
  id: z.string(),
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
  id: z.string(),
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
  ids: z
    .object({
      in: z.array(z.string()).optional(),
      notIn: z.array(z.string()).optional(),
    })
    .optional(),
  name: z.string().optional(),
});

export const getGroupSchema = z.object({
  id: z.string(),
});

export const createGroupSchema = z.object({
  name: z.string().min(4),
  parentGroupId: z.string().optional(),
});

export const updateGroupSchema = z.object({
  id: z.string(),
  name: z.string().min(4).optional(),
  parentGroupId: z.string().nullish(),
  groupChildren: z.array(z.object({ id: z.string() })).optional(),
  users: z
    .array(
      z.object({ userId: z.string(), isAdministrator: z.boolean().optional() })
    )
    .optional(),
  rooms: z.array(z.string()).optional(),
});

export const deleteGroupSchema = z.object({
  id: z.string(),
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
export const createBookRoomRequestSchema = z.object({
  roomId: z.string(),
  userId: z.string().optional(),
  dateFrom: z.date(),
  dateTo: z.date(),
});

export const updateBookRoomRequestSchema = z.object({
  id: z.string(),
  roomId: z.string(), // must be required, because of the middleware checking permissions!
  userId: z.string().optional(),
  dateFrom: z.date().optional(),
  dateTo: z.date().optional(),
});

export const deleteBookRoomRequestSchema = z.object({
  id: z.string(),
  roomId: z.string(), // must be required, because of the middleware checking permissions!
});

export const resolveBookRoomRequestSchema = z.object({
  id: z.string(),
  accept: z.boolean(),
});

export const getBookRoomRequestSchema = z.object({
  id: z.string(),
});

export const getRoomBookingsSchema = z.object({
  ids: z
    .object({
      in: z.array(z.string()).optional(),
      notIn: z.array(z.string()).optional(),
    })
    .optional(),
  userIds: z
    .object({
      in: z.array(z.string()).optional(),
      notIn: z.array(z.string()).optional(),
    })
    .optional(),
  roomIds: z
    .object({
      in: z.array(z.string()).optional(),
      notIn: z.array(z.string()).optional(),
    })
    .optional(),
  dateFrom: z.date(),
  dateTo: z.date(),
});

/**
 * BUILDING
 */

export const createBuildingSchema = z.object({
  name: z.string().min(4),
});

export const updateBuildingSchema = z.object({
  id: z.string(),
  name: z.string().min(4).optional(),
});

export const deleteBuildingSchema = z.object({
  id: z.string(),
});

export const getBuildingSchema = z.object({
  id: z.string(),
});

export const getBuildingsSchema = z.object({
  ids: z
    .object({
      in: z.array(z.string()).optional(),
      notIn: z.array(z.string()).optional(),
    })
    .optional(),
  name: z.string().optional(),
});
