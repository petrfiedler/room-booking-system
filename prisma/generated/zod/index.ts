import { z } from 'zod';
import type { Prisma } from '@prisma/client';

/////////////////////////////////////////
// HELPER FUNCTIONS
/////////////////////////////////////////


/////////////////////////////////////////
// ENUMS
/////////////////////////////////////////

export const TransactionIsolationLevelSchema = z.enum(['ReadUncommitted','ReadCommitted','RepeatableRead','Serializable']);

export const AccountScalarFieldEnumSchema = z.enum(['id','userId','type','provider','providerAccountId','refresh_token','access_token','expires_at','token_type','scope','id_token','session_state']);

export const SessionScalarFieldEnumSchema = z.enum(['id','sessionToken','userId','expires']);

export const UserScalarFieldEnumSchema = z.enum(['id','name','email','password','emailVerified','image','isAdministrator']);

export const VerificationTokenScalarFieldEnumSchema = z.enum(['identifier','token','expires']);

export const RoomScalarFieldEnumSchema = z.enum(['id','name','groupId','buildingId','isPublic','isLocked','createdAt','updatedAt']);

export const RoomOnUserScalarFieldEnumSchema = z.enum(['id','userId','roomId','isAdministrator','createdAt','updatedAt']);

export const RoomBookingScalarFieldEnumSchema = z.enum(['id','userId','roomId','bookFrom','bookTo','state','createdAt','updatedAt']);

export const RoomBookingVisitorScalarFieldEnumSchema = z.enum(['id','roomBookingId','userId']);

export const GroupScalarFieldEnumSchema = z.enum(['id','name','parentGroupId','createdAt','updatedAt']);

export const GroupOnUserScalarFieldEnumSchema = z.enum(['id','userId','groupId','isAdministrator','createdAt','updatedAt']);

export const BuildingScalarFieldEnumSchema = z.enum(['id','name','createdAt','updatedAt']);

export const SortOrderSchema = z.enum(['asc','desc']);

export const QueryModeSchema = z.enum(['default','insensitive']);

export const NullsOrderSchema = z.enum(['first','last']);

export const AccountOrderByRelevanceFieldEnumSchema = z.enum(['id','userId','type','provider','providerAccountId','refresh_token','access_token','token_type','scope','id_token','session_state']);

export const SessionOrderByRelevanceFieldEnumSchema = z.enum(['id','sessionToken','userId']);

export const UserOrderByRelevanceFieldEnumSchema = z.enum(['id','name','email','password','image']);

export const VerificationTokenOrderByRelevanceFieldEnumSchema = z.enum(['identifier','token']);

export const RoomOrderByRelevanceFieldEnumSchema = z.enum(['id','name','groupId','buildingId']);

export const RoomOnUserOrderByRelevanceFieldEnumSchema = z.enum(['id','userId','roomId']);

export const RoomBookingOrderByRelevanceFieldEnumSchema = z.enum(['id','userId','roomId']);

export const RoomBookingVisitorOrderByRelevanceFieldEnumSchema = z.enum(['id','roomBookingId','userId']);

export const GroupOrderByRelevanceFieldEnumSchema = z.enum(['id','name','parentGroupId']);

export const GroupOnUserOrderByRelevanceFieldEnumSchema = z.enum(['id','userId','groupId']);

export const BuildingOrderByRelevanceFieldEnumSchema = z.enum(['id','name']);

export const RoomBookingStateSchema = z.enum(['WAITING','ACCEPTED','DECLINED']);

export type RoomBookingStateType = `${z.infer<typeof RoomBookingStateSchema>}`

/////////////////////////////////////////
// MODELS
/////////////////////////////////////////

/////////////////////////////////////////
// ACCOUNT SCHEMA
/////////////////////////////////////////

export const AccountSchema = z.object({
  id: z.string(),
  userId: z.string(),
  type: z.string(),
  provider: z.string(),
  providerAccountId: z.string(),
  refresh_token: z.string().nullable(),
  access_token: z.string().nullable(),
  expires_at: z.number().nullable(),
  token_type: z.string().nullable(),
  scope: z.string().nullable(),
  id_token: z.string().nullable(),
  session_state: z.string().nullable(),
})

export type Account = z.infer<typeof AccountSchema>

/////////////////////////////////////////
// SESSION SCHEMA
/////////////////////////////////////////

export const SessionSchema = z.object({
  id: z.string(),
  sessionToken: z.string(),
  userId: z.string(),
  expires: z.date(),
})

export type Session = z.infer<typeof SessionSchema>

/////////////////////////////////////////
// USER SCHEMA
/////////////////////////////////////////

export const UserSchema = z.object({
  id: z.string(),
  name: z.string().nullable(),
  email: z.string().nullable(),
  password: z.string().nullable(),
  emailVerified: z.date().nullable(),
  image: z.string().nullable(),
  isAdministrator: z.boolean(),
})

export type User = z.infer<typeof UserSchema>

/////////////////////////////////////////
// VERIFICATION TOKEN SCHEMA
/////////////////////////////////////////

export const VerificationTokenSchema = z.object({
  identifier: z.string(),
  token: z.string(),
  expires: z.date(),
})

export type VerificationToken = z.infer<typeof VerificationTokenSchema>

/////////////////////////////////////////
// ROOM SCHEMA
/////////////////////////////////////////

export const RoomSchema = z.object({
  id: z.string(),
  name: z.string(),
  groupId: z.string().nullable(),
  buildingId: z.string(),
  isPublic: z.boolean(),
  isLocked: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
})

export type Room = z.infer<typeof RoomSchema>

/////////////////////////////////////////
// ROOM ON USER SCHEMA
/////////////////////////////////////////

export const RoomOnUserSchema = z.object({
  id: z.string(),
  userId: z.string(),
  roomId: z.string(),
  isAdministrator: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
})

export type RoomOnUser = z.infer<typeof RoomOnUserSchema>

/////////////////////////////////////////
// ROOM BOOKING SCHEMA
/////////////////////////////////////////

export const RoomBookingSchema = z.object({
  state: RoomBookingStateSchema,
  id: z.string(),
  userId: z.string(),
  roomId: z.string(),
  bookFrom: z.date(),
  bookTo: z.date(),
  createdAt: z.date(),
  updatedAt: z.date(),
})

export type RoomBooking = z.infer<typeof RoomBookingSchema>

/////////////////////////////////////////
// ROOM BOOKING VISITOR SCHEMA
/////////////////////////////////////////

export const RoomBookingVisitorSchema = z.object({
  id: z.string(),
  roomBookingId: z.string(),
  userId: z.string(),
})

export type RoomBookingVisitor = z.infer<typeof RoomBookingVisitorSchema>

/////////////////////////////////////////
// GROUP SCHEMA
/////////////////////////////////////////

export const GroupSchema = z.object({
  id: z.string(),
  name: z.string(),
  parentGroupId: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
})

export type Group = z.infer<typeof GroupSchema>

/////////////////////////////////////////
// GROUP ON USER SCHEMA
/////////////////////////////////////////

export const GroupOnUserSchema = z.object({
  id: z.string(),
  userId: z.string(),
  groupId: z.string(),
  isAdministrator: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
})

export type GroupOnUser = z.infer<typeof GroupOnUserSchema>

/////////////////////////////////////////
// BUILDING SCHEMA
/////////////////////////////////////////

export const BuildingSchema = z.object({
  id: z.string(),
  name: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
})

export type Building = z.infer<typeof BuildingSchema>
