import { RoomBooking } from '@prisma/client';
import styles from './RoomBookingList.module.css';
import { api } from '@/utils/api';
import { Button } from '@/components/Button';
import { useSession } from 'next-auth/react';
import { useEffect } from 'react';

type RoomBookingListProps = {
  roomId: string;
};

export const RoomBookingList = ({ roomId }: RoomBookingListProps) => {
  const { data: session } = useSession();

  const roomQuery = api.room.get.useQuery({ roomId }, { enabled: false });

  useEffect(() => {
    roomQuery.refetch();
  }, [roomId]);

  const updateRoomBookingMutation = api.room.booking.update.useMutation();
  const deleteRoomBookingMutation = api.room.booking.delete.useMutation();
  const resolveRoomBookingMutation = api.room.booking.resolve.useMutation();

  return (
    <ul>
      {roomQuery.data?.bookings.map((booking) => (
        <li key={booking.id}>
          <div>user: {booking.user.email}</div>
          <div>from: {booking.bookFrom.toISOString()}</div>
          <div>to: {booking.bookTo.toISOString()}</div>
          <div>state: {booking.state}</div>
          <Button
            onClick={() =>
              updateRoomBookingMutation.mutate({
                roomBookingId: booking.id,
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
                roomBookingId: booking.id,
                roomId: roomId, // must be required, because of the middleware checking permissions!
              })
            }
          >
            delete
          </Button>
          <div>
            resolve:
            {session?.user.isAdministrator && (
              <div>
                <Button
                  onClick={() =>
                    resolveRoomBookingMutation.mutate({
                      roomId,
                      roomBookingId: booking.id,
                      accept: true,
                    })
                  }
                >
                  Mark as confirmed
                </Button>
                <Button
                  onClick={() =>
                    resolveRoomBookingMutation.mutate({
                      roomId,
                      roomBookingId: booking.id,
                      accept: false,
                    })
                  }
                >
                  Mark as declined
                </Button>
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
};
