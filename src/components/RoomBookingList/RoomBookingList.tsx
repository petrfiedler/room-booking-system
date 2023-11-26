import styles from './RoomBookingList.module.css';
import { api } from '@/utils/api';
import { RoomBookingListItem } from '../RoomBookingListItem';
import { useRef } from 'react';

type RoomBookingListProps = {
  roomId: string;
};

export const RoomBookingList = ({ roomId }: RoomBookingListProps) => {
  const fromDateFilter = useRef(new Date());
  const roomQuery = api.room.get.useQuery(
    {
      roomId,
      booking: {
        to: { gte: fromDateFilter.current },
        orderBy: 'from',
        orderMethod: 'asc',
      },
    },
    { enabled: !!roomId }
  );

  return (
    <>
      <ul className={styles.list}>
        {roomQuery.data?.bookings.map((booking) => (
          <RoomBookingListItem booking={booking} key={booking.id} />
        ))}
      </ul>
      {roomQuery.data?.bookings.length === 0 && (
        <section className={styles.noBookings}>žádné budoucí rezervace</section>
      )}
    </>
  );
};
