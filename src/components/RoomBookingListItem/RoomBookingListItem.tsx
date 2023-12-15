import styles from './RoomBookingListItem.module.css';
import { inferRouterOutputs } from '@trpc/server';
import { type AppRouter } from '@/server/api/root';
import { api } from '@/utils/api';
import { Button } from '@/components/Button';
import { useSession } from 'next-auth/react';
import { getDateTimeString } from '@/utils/dateUtils';
import classNames from 'classnames';
import { BiCheck, BiX } from 'react-icons/bi';
import { UserInfo } from '@/components/UserInfo';
import Link from 'next/link';
import { getVisitorDeclension } from '@/utils/translations';
import { useRouter } from 'next/router';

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

  const router = useRouter();

  const roomId = router.query.room as string;
  const roomQuery = api.room.get.useQuery({ roomId }, { enabled: false });
  const buildingId = router.query.building as string;

  const groupId = roomQuery.data?.groupId as string;
  const groupQuery = api.group.get.useQuery({ groupId }, { enabled: false });

  const numberOfVisitors = booking.roomBookingVisitors?.length || 0;

  const isWaiting = booking.state === 'WAITING';
  const isAccepted = booking.state === 'ACCEPTED';
  const isDeclined = booking.state === 'DECLINED';

  const isUserRoomAdministrator = roomQuery.data?.users.some(
    (user) => user.userId === session?.user.id && user.isAdministrator
  );

  const isUserGroupAdministrator = groupQuery.data?.users.some(
    (user) => user.userId === session?.user.id && user.isAdministrator
  );

  const canAcceptOrDecline =
    isUserRoomAdministrator ||
    isUserGroupAdministrator ||
    session?.user.isAdministrator;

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
        <UserInfo userId={booking.userId} />
      </section>

      <section className={styles.roomBookingVisitors}>
        <Link
          href={`/buildings/${buildingId}/rooms/${roomId}/bookings/${booking.id}/visitors`}
          aria-disabled={!session?.user}
          onClick={(event) => (!session?.user ? event.preventDefault() : null)}
        >
          {numberOfVisitors} {getVisitorDeclension(numberOfVisitors)}
        </Link>
      </section>

      {!isAccepted && (
        <section className={styles.bookingOptions}>
          {isWaiting && canAcceptOrDecline && (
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
