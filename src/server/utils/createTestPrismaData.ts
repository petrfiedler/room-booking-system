import { prisma } from '../prisma';

export const createTestPrismaData = async () => {
  await prisma.user.deleteMany();
  const users = await prisma.$transaction(
    [
      {
        email: 'email@email.com',
        password: 'password',
        isAdministrator: true,
      },
      {
        email: 'kek@email.com',
        password: 'password',
      },
      {
        email: 'lol@email.com',
        password: 'password',
      },
    ].map((user) => prisma.user.create({ data: user }))
  );

  await prisma.building.deleteMany();
  const buildings = await prisma.$transaction(
    [
      {
        name: 'building 1',
      },
      {
        name: 'building 2',
      },
      {
        name: 'building 3',
      },
    ].map((building) => prisma.building.create({ data: building }))
  );

  await prisma.room.deleteMany();
  const rooms = await prisma.$transaction(
    [
      {
        name: 'room 1',
        buildingId: buildings[0]!.id,
      },
      {
        name: 'room 2',
        buildingId: buildings[0]!.id,
      },
      {
        name: 'room 3',
        buildingId: buildings[1]!.id,
      },
      {
        name: 'room 4',
        buildingId: buildings[1]!.id,
        isPublic: true,
      },
    ].map((room) => prisma.room.create({ data: room }))
  );

  await prisma.group.deleteMany();
  const groups = await prisma.$transaction(
    [
      {
        name: 'group 1',
      },
      {
        name: 'group 2',
      },
      {
        name: 'group 3',
      },
    ].map((group) => prisma.group.create({ data: group }))
  );

  const inferiorGroupsLevel1 = await prisma.$transaction(
    [
      {
        name: 'inferior group level 1',
        parentGroupId: groups[0]!.id,
      },
    ].map((group) => prisma.group.create({ data: group }))
  );

  const inferiorGroupsLevel2 = await prisma.$transaction(
    [
      {
        name: 'inferior group level 2',
        parentGroupId: inferiorGroupsLevel1[0]!.id,
      },
    ].map((group) => prisma.group.create({ data: group }))
  );

  const inferiorGroupsLevel3 = await prisma.$transaction(
    [
      {
        name: 'inferior group level 3',
        parentGroupId: inferiorGroupsLevel2[0]!.id,
      },
    ].map((group) => prisma.group.create({ data: group }))
  );

  const roomBookings = await prisma.$transaction(
    [
      {
        roomId: rooms[0]!.id,
        bookFrom: new Date(Date.now() + 1000 * 60 * 60),
        bookTo: new Date(Date.now() + 1000 * 60 * 60 * 2),
        userId: users[0]!.id,
      },
      {
        roomId: rooms[0]!.id,
        bookFrom: new Date(Date.now() + 1000 * 60 * 60),
        bookTo: new Date(Date.now() + 1000 * 60 * 60 * 3),
        userId: users[2]!.id,
      },
      {
        roomId: rooms[1]!.id,
        bookFrom: new Date(Date.now() + 1000 * 60 * 60),
        bookTo: new Date(Date.now() + 1000 * 60 * 60 * 3),
        userId: users[1]!.id,
      },
      {
        roomId: rooms[3]!.id,
        bookFrom: new Date(Date.now() + 1000 * 60 * 60),
        bookTo: new Date(Date.now() + 1000 * 60 * 60 * 3),
        userId: users[2]!.id,
      },
    ].map((roomBooking) => prisma.roomBooking.create({ data: roomBooking }))
  );

  return {
    users,
    buildings,
    rooms,
    groups,
    inferiorGroupsLevel1,
    inferiorGroupsLevel2,
    inferiorGroupsLevel3,
    roomBookings,
  };
};

export const prismaTestCallerCleanup = async () => {
  await prisma.user.deleteMany();
  await prisma.room.deleteMany();
  await prisma.group.deleteMany();
  await prisma.building.deleteMany();
  await prisma.roomOnUser.deleteMany();
  await prisma.groupOnUser.deleteMany();
  await prisma.account.deleteMany();
  await prisma.roomBooking.deleteMany();
  await prisma.session.deleteMany();
  await prisma.verificationToken.deleteMany();
};
