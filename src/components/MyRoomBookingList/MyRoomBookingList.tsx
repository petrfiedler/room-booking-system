import styles from './MyRoomBookingList.module.css';
import { api } from '@/utils/api';
import { MyRoomBookingListItem } from '@/components/MyRoomBookingListItem';
import { useRef } from 'react';
import { useSession } from 'next-auth/react';

export const MyRoomBookingList = () => {
  const fromDateFilter = useRef(new Date());
  const { data: session } = useSession();

  const myRoomBookingsQuery = api.room.booking.list.useQuery(
    {
      userId: session?.user.id,
      fromIsGte: fromDateFilter.current,
    },
    {
      enabled: !!session?.user.id,
    }
  );

  return (
    <>
      <ol>
        {myRoomBookingsQuery.data?.map((booking) => (
          <MyRoomBookingListItem booking={booking} key={booking.id} />
        ))}
      </ol>
      {myRoomBookingsQuery.data?.length === 0 && (
        <p className={styles.noBookings}>žádné budoucí rezervace</p>
      )}
    </>
  );
};
