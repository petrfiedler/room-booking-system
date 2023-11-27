import styles from './RoomBookingListItem.module.css';
import { inferRouterOutputs } from '@trpc/server';
import { type AppRouter } from '@/server/api/root';
import { api } from '@/utils/api';
import { Button } from '@/components/Button';
import { useSession } from 'next-auth/react';
import { getDateTimeString } from '@/utils/dateUtils';
import classNames from 'classnames';
import { BiCheck, BiX } from 'react-icons/bi';
import { ProfilePicture } from '../ProfilePicture';

type RoomBookingListItemProps = {
  booking: inferRouterOutputs<AppRouter>['room']['get']['bookings'][number];
};

export const RoomBookingListItem = ({ booking }: RoomBookingListItemProps) => {
  const { data: session } = useSession();
  const roomId = booking.roomId;
  const updateRoomBookingMutation = api.room.booking.update.useMutation();
  const deleteRoomBookingMutation = api.room.booking.delete.useMutation();
  const resolveRoomBookingMutation = api.room.booking.resolve.useMutation();

  const isWaiting = booking.state === 'WAITING';
  const isAccepted = booking.state === 'ACCEPTED';
  const isDeclined = booking.state === 'DECLINED';

  return (
    <li
      className={classNames(styles.listItem, {
        [styles.waiting!]: isWaiting,
        [styles.accepted!]: isAccepted,
        [styles.declined!]: isDeclined,
      })}
    >
      <section className={styles.dateRange}>
        <article>{getDateTimeString(booking.bookFrom)}</article>
        <article>-</article>
        <article>{getDateTimeString(booking.bookTo)}</article>
      </section>

      <section className={styles.userInfo}>
        <ProfilePicture userId={booking.user.id} />
        {booking.user.name || booking.user.email}
      </section>

      {!isAccepted && (
        <section className={styles.bookingOptions}>
          {session?.user.isAdministrator && isWaiting && (
            <>
              <Button
                onClick={() =>
                  resolveRoomBookingMutation.mutate({
                    roomId,
                    roomBookingId: booking.id,
                    accept: true,
                  })
                }
                appearance="accept"
              >
                <BiCheck />
                Potvrdit
              </Button>

              <Button
                onClick={() =>
                  resolveRoomBookingMutation.mutate({
                    roomId,
                    roomBookingId: booking.id,
                    accept: false,
                  })
                }
                appearance="decline"
              >
                <BiX />
                Zamítnout
              </Button>
            </>
          )}
          {isDeclined && (
            <span className={styles.declinedMessage}>
              <BiX />
              Zamítnuto
            </span>
          )}
        </section>
      )}
      {/* <div>user: {booking.user.email}</div>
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
      )} */}
    </li>
  );
};
