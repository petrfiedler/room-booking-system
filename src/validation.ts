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
  userId: z.string().optional(),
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
  roomId: z.string(),
  booking: z
    .object({
      from: z
        .object({
          gte: z.date().optional(),
          lte: z.date().optional(),
        })
        .optional(),
      to: z
        .object({
          gte: z.date().optional(),
          lte: z.date().optional(),
        })
        .optional(),
      skip: z.number().optional(),
      take: z.number().optional(),
      orderBy: z.enum(['from', 'to']).optional(),
      orderMethod: z.enum(['asc', 'desc']).optional(),
    })
    .optional(),
});

export const createRoomSchema = z.object({
  building: z.string(),
  name: z.string().min(4),
  isPublic: z.boolean().optional(),
  group: z.string().optional(),
  administrator: z.string().optional(),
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
  ids: z
    .object({
      in: z.array(z.string()).optional(),
      notIn: z.array(z.string()).optional(),
    })
    .optional(),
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
/*.superRefine(({ dateFrom, dateTo }, ctx) => {
    if (dateFrom.getTime() >= dateTo.getTime()) {
      ctx.addIssue({
        code: 'custom',
        message: 'dateFrom is greater or equal compared to dateTo',
        path: ['dateFrom'],
      });
    }

    if (dateFrom.getTime() <= Date.now()) {
      ctx.addIssue({
        code: 'custom',
        message: 'dateFrom is in the past',
        path: ['dateFrom'],
      });
    }
  });*/

export const updateRoomBookingRequestSchema = z.object({
  roomBookingId: z.string(),
  roomId: z.string(), // must be required, because of the middleware checking permissions!
  userId: z.string().optional(),
  dateFrom: z.date().optional(),
  dateTo: z.date().optional(),
});

export const deleteRoomBookingRequestSchema = z.object({
  roomBookingId: z.string(),
  roomId: z.string(), // must be required, because of the middleware checking permissions!
});

export const resolveRoomBookingRequestSchema = z.object({
  roomBookingId: z.string(),
  accept: z.boolean(),
});

export const getRoomBookingRequestSchema = z.object({
  roomBookingId: z.string(),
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
  ids: z
    .object({
      in: z.array(z.string()).optional(),
      notIn: z.array(z.string()).optional(),
    })
    .optional(),
  name: z.string().optional(),
});
