import styles from './MyRoomBookingListItem.module.css';
import { inferRouterOutputs } from '@trpc/server';
import { type AppRouter } from '@/server/api/root';
import { api } from '@/utils/api';
import { Button } from '@/components/Button';
import { useSession } from 'next-auth/react';
import { getDateTimeString } from '@/utils/dateUtils';
import classNames from 'classnames';
import {
  BiCheck,
  BiX,
  BiTime,
  BiDoorOpen,
  BiBuilding,
  BiPencil,
} from 'react-icons/bi';
import { UserInfo } from '@/components/UserInfo';
import Link from 'next/link';
import { getVisitorDeclension } from '@/utils/translations';

type MyRoomBookingListItemProps = {
  booking: inferRouterOutputs<AppRouter>['room']['booking']['list'][number];
};

export const MyRoomBookingListItem = ({
  booking,
}: MyRoomBookingListItemProps) => {
  const roomId = booking.roomId as string;
  const roomListQuery = api.room.list.useQuery({});

  const canViewRoom = roomListQuery.data?.some((room) => room.id === roomId);

  const buildingId = booking.room.buildingId as string;
  const buildingQuery = api.building.get.useQuery(
    { buildingId },
    { enabled: !!buildingId }
  );

  const isWaiting = booking.state === 'WAITING';
  const isAccepted = booking.state === 'ACCEPTED';
  const isDeclined = booking.state === 'DECLINED';

  const numberOfVisitors = booking.roomBookingVisitors?.length || 0;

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
      <section>
        <Link
          href={`/buildings/${buildingId}/rooms/${roomId}`}
          aria-disabled={!canViewRoom}
          onClick={(event) => !canViewRoom && event.preventDefault()}
        >
          <BiDoorOpen />
          {booking.room.name}
        </Link>
      </section>
      <section>
        <Link
          href={`/buildings/${buildingId}`}
          aria-disabled={!canViewRoom}
          onClick={(event) => !canViewRoom && event.preventDefault()}
        >
          <BiBuilding />
          {buildingQuery?.data?.name}
        </Link>
      </section>

      <section className={styles.roomBookingVisitors}>
        <Link
          href={`/buildings/${buildingId}/rooms/${roomId}/bookings/${booking.id}/visitors`}
          aria-disabled={!canViewRoom}
          onClick={(event) => !canViewRoom && event.preventDefault()}
        >
          {numberOfVisitors}&nbsp;{getVisitorDeclension(numberOfVisitors)}
        </Link>
      </section>

      <section className={styles.bookingOptions}>
        {isDeclined && (
          <span className={styles.declinedMessage}>
            <BiX />
            Zamítnuto
          </span>
        )}
        {isAccepted && (
          <span className={styles.acceptedMessage}>
            <BiCheck />
            Potvrzeno
          </span>
        )}
        {isWaiting && canViewRoom && (
          <>
            <Button
              href={`/buildings/${buildingId}/rooms/${roomId}/bookings/${booking.id}/update`}
            >
              <BiPencil />
              Upravit
            </Button>
            <Button
              href={`/buildings/${buildingId}/rooms/${roomId}/bookings/${booking.id}/cancel`}
              appearance="secondary"
            >
              <BiX />
              Zrušit
            </Button>
          </>
        )}
      </section>
    </li>
  );
};
