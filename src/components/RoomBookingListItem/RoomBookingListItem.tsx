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
  booking: inferRouterOutputs<AppRouter>['room']['booking']['list'][number];
};

export const RoomBookingListItem = ({ booking }: RoomBookingListItemProps) => {
  const { data: session } = useSession();
  const resolveRoomBookingMutation = api.room.booking.resolve.useMutation();

  const userQuery = api.user.get.useQuery(
    { userId: booking.userId },
    { enabled: !!booking.userId }
  );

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
        <article>{getDateTimeString(booking.bookTo)}</article>
      </section>

      <section className={styles.userInfo}>
        <ProfilePicture userId={userQuery.data?.id} />
        {userQuery.data?.name || userQuery.data?.email}
      </section>

      {!isAccepted && (
        <section className={styles.bookingOptions}>
          {session?.user.isAdministrator && isWaiting && (
            <>
              <Button
                onClick={() =>
                  resolveRoomBookingMutation.mutate({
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
    </li>
  );
};
