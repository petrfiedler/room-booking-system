import { useRouter } from 'next/router';
import { Main } from '@/components/Main';
import { api } from '@/utils/api';

const Room = () => {
  const router = useRouter();
  const roomId = router.query.room as string;
  const roomQuery = api.room.get.useQuery(
    { id: roomId },
    { enabled: !!roomId }
  );

  const updateRoomMutation = api.room.update.useMutation();

  const createRoomBookingMutation = api.room.booking.create.useMutation();

  const updateRoomBookingMutation = api.room.booking.update.useMutation();

  const deleteRoomBookingMutation = api.room.booking.delete.useMutation();

  const resolveRoomBookingMutation = api.room.booking.resolve.useMutation();

  return (
    <Main
      isLoading={roomQuery.status === 'loading'}
      error={
        roomQuery.failureReason?.data?.httpStatus ||
        (!roomQuery.data && roomQuery.status !== 'loading' ? 500 : undefined)
      }
      title={roomQuery.data ? roomQuery.data.name : 'Místnost'}
    >
      <button
        onClick={() =>
          updateRoomMutation.mutate({
            id: roomId,
            name: 'Test private',
            isPublic: false,
          })
        }
      >
        Edit to non-public
      </button>

      <button
        onClick={() =>
          updateRoomMutation.mutate({
            id: roomId,
            name: 'Test public',
            isPublic: true,
          })
        }
      >
        Edit to public
      </button>

      <button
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
      </button>

      <button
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
      </button>

      <button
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
      </button>

      <button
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
      </button>

      <button
        onClick={() =>
          createRoomBookingMutation.mutate({
            roomId: roomId,
            dateFrom: new Date(),
            dateTo: new Date(new Date().getTime() + 1 * 60 * 60 * 1000), // +1 hour
          })
        }
      >
        Create room booking
      </button>

      <button
        onClick={() =>
          updateRoomBookingMutation.mutate({
            id: createRoomBookingMutation.data!.id,
            roomId: roomId, // must be required, because of the middleware checking permissions!
            dateTo: new Date(new Date().getTime() + 2 * 60 * 60 * 1000), // +2 hour
          })
        }
      >
        update room booking
      </button>

      <button
        onClick={() =>
          deleteRoomBookingMutation.mutate({
            id: createRoomBookingMutation.data!.id,
            roomId: roomId, // must be required, because of the middleware checking permissions!
          })
        }
      >
        delete room booking
      </button>

      <button
        onClick={() =>
          resolveRoomBookingMutation.mutate({
            id: createRoomBookingMutation.data!.id,
            roomId: roomId, // must be required, because of the middleware checking permissions!
            accept: true,
          })
        }
      >
        resolve room booking as ACCEPTED
      </button>

      <button
        onClick={() =>
          resolveRoomBookingMutation.mutate({
            id: createRoomBookingMutation.data!.id,
            roomId: roomId, // must be required, because of the middleware checking permissions!
            accept: false,
          })
        }
      >
        resolve room booking as DECLINED
      </button>

      {roomQuery.data && (
        <>
          <h1>{roomQuery.data.name}</h1>
          {JSON.stringify(roomQuery.data)}
        </>
      )}
    </Main>
  );
};

export default Room;
