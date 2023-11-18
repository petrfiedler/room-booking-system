import { useRouter } from 'next/router';
import { Main } from '@/components/Main';
import { api } from '@/utils/api';
import { ContentSection } from '@/components/ContentSection';
import { Button } from '@/components/Button';
import { BiTrash, BiPencil } from 'react-icons/bi';
import { useSession } from 'next-auth/react';
import {
  BiBuilding,
  BiGroup,
  BiMaleFemale,
  BiCalendarCheck,
} from 'react-icons/bi';
import Link from 'next/link';

const Room = () => {
  const { data: session } = useSession();
  const router = useRouter();

  const roomId = router.query.room as string;
  const roomQuery = api.room.get.useQuery(
    { id: roomId },
    { enabled: !!roomId }
  );

  const buildingId = router.query.building as string;
  const buildingQuery = api.building.get.useQuery(
    { id: buildingId },
    { enabled: !!buildingId }
  );

  const groupId = roomQuery.data?.groupId as string;
  const groupQuery = api.group.get.useQuery(
    { id: groupId },
    { enabled: !!groupId }
  );

  const updateRoomMutation = api.room.update.useMutation();

  const createRoomBookingMutation = api.room.booking.create.useMutation();

  const updateRoomBookingMutation = api.room.booking.update.useMutation();

  const deleteRoomBookingMutation = api.room.booking.delete.useMutation();

  const resolveRoomBookingMutation = api.room.booking.resolve.useMutation();

  return (
    <Main
      isLoading={
        roomQuery.status === 'loading' || buildingQuery.status === 'loading'
      }
      error={
        roomQuery.failureReason?.data?.httpStatus ||
        (!roomQuery.data && roomQuery.status !== 'loading' ? 500 : undefined) ||
        (roomQuery.data && buildingId != roomQuery.data.buildingId)
          ? 404
          : undefined
      }
      title={roomQuery.data ? roomQuery.data.name : 'Místnost'}
    >
      {roomQuery.data && buildingQuery.data && (
        <>
          <header>
            <h1>{roomQuery.data.name}</h1>

            <ul>
              <Link href={`/buildings/${buildingId}`}>
                <li>
                  <BiBuilding /> {buildingQuery.data.name}
                </li>
              </Link>
              {groupQuery?.data && (
                <Link href={`/groups/${groupId}`}>
                  <li>
                    <BiGroup /> {groupQuery.data.name}
                  </li>
                </Link>
              )}
              {roomQuery.data.isPublic && (
                <li>
                  <BiMaleFemale /> Veřejná místnost
                </li>
              )}
            </ul>

            {session?.user?.isAdministrator && (
              <ContentSection appearance="buttons">
                <Button
                  appearance="secondary"
                  href={`/buildings/${buildingId}/rooms/${roomId}/delete`}
                >
                  <BiTrash />
                  Odstranit místnost
                </Button>
                <Button
                  href={`/buildings/${buildingId}/rooms/${roomId}/update`}
                >
                  <BiPencil />
                  Upravit místnost
                </Button>
              </ContentSection>
            )}
          </header>
          <ContentSection>
            <h2>Rezervace</h2>
            <Button>
              <BiCalendarCheck />
              Rezervovat místnost
            </Button>
          </ContentSection>
          <ContentSection appearance="buttons">
            <Button
              onClick={() =>
                updateRoomMutation.mutate({
                  id: roomId,
                  name: 'Test private',
                  isPublic: false,
                })
              }
            >
              Edit to non-public
            </Button>

            <Button
              onClick={() =>
                updateRoomMutation.mutate({
                  id: roomId,
                  name: 'Test public',
                  isPublic: true,
                })
              }
            >
              Edit to public
            </Button>

            <Button
              onClick={() =>
                updateRoomMutation.mutate({
                  id: roomId,
                  users: [
                    ...(roomQuery.data?.users ?? []),
                    {
                      userId: 'clou6f6wb0009z3ck3k8wu62m',
                    },
                  ],
                })
              }
            >
              Add user to room
            </Button>

            <Button
              onClick={() =>
                updateRoomMutation.mutate({
                  id: roomId,
                  users: [
                    ...(roomQuery.data?.users ?? []).filter(
                      (user) => user.userId !== 'clou6f6wb0009z3ck3k8wu62m'
                    ),
                  ],
                })
              }
            >
              Remove user to room
            </Button>

            <Button
              onClick={() =>
                updateRoomMutation.mutate({
                  id: roomId,
                  users: [
                    ...(roomQuery.data?.users ?? []).map((user) => ({
                      ...user,
                      isAdministrator:
                        user.userId === 'clou6f6wb0009z3ck3k8wu62m'
                          ? true
                          : user.isAdministrator,
                    })),
                  ],
                })
              }
            >
              promote user to admin
            </Button>

            <Button
              onClick={() =>
                updateRoomMutation.mutate({
                  id: roomId,
                  users: [
                    ...(roomQuery.data?.users ?? []).map((user) => ({
                      ...user,
                      isAdministrator:
                        user.userId === 'clou6f6wb0009z3ck3k8wu62m'
                          ? false
                          : user.isAdministrator,
                    })),
                  ],
                })
              }
            >
              down user to pleb
            </Button>

            <Button
              onClick={() =>
                createRoomBookingMutation.mutate({
                  roomId: roomId,
                  dateFrom: new Date(),
                  dateTo: new Date(new Date().getTime() + 1 * 60 * 60 * 1000), // +1 hour
                })
              }
            >
              Create room booking
            </Button>

            <Button
              onClick={() =>
                updateRoomBookingMutation.mutate({
                  id: createRoomBookingMutation.data!.id,
                  roomId: roomId, // must be required, because of the middleware checking permissions!
                  dateTo: new Date(new Date().getTime() + 2 * 60 * 60 * 1000), // +2 hour
                })
              }
            >
              update room booking
            </Button>

            <Button
              onClick={() =>
                deleteRoomBookingMutation.mutate({
                  id: createRoomBookingMutation.data!.id,
                  roomId: roomId, // must be required, because of the middleware checking permissions!
                })
              }
            >
              delete room booking
            </Button>

            <Button
              onClick={() =>
                resolveRoomBookingMutation.mutate({
                  id: createRoomBookingMutation.data!.id,
                  roomId: roomId, // must be required, because of the middleware checking permissions!
                  accept: true,
                })
              }
            >
              resolve room booking as ACCEPTED
            </Button>

            <Button
              onClick={() =>
                resolveRoomBookingMutation.mutate({
                  id: createRoomBookingMutation.data!.id,
                  roomId: roomId, // must be required, because of the middleware checking permissions!
                  accept: false,
                })
              }
            >
              resolve room booking as DECLINED
            </Button>
          </ContentSection>
        </>
      )}
    </Main>
  );
};

export default Room;
