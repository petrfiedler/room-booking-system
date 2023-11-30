import styles from './RoomBookingList.module.css';
import { api } from '@/utils/api';
import { RoomBookingListItem } from '../RoomBookingListItem';
import { useRef } from 'react';

type RoomBookingListProps = {
  roomId: string;
};

export const RoomBookingList = ({ roomId }: RoomBookingListProps) => {
  const fromDateFilter = useRef(new Date());
  const roomBookingsQuery = api.room.booking.list.useQuery(
    {
      roomId,
      toIsGte: fromDateFilter.current,
    },
    { enabled: !!roomId }
  );

  return (
    <>
      <ul className={styles.list}>
        {roomBookingsQuery.data?.map((booking) => (
          <RoomBookingListItem booking={booking} key={booking.id} />
        ))}
      </ul>
      {roomBookingsQuery.data?.length === 0 && (
        <section className={styles.noBookings}>žádné budoucí rezervace</section>
      )}
    </>
  );
};
