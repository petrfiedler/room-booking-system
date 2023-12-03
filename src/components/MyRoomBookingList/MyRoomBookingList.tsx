import styles from './MyRoomBookingList.module.css';
import { api } from '@/utils/api';
import { MyRoomBookingListItem } from '@/components/MyRoomBookingListItem';
import { useRef } from 'react';

export const MyRoomBookingList = () => {
  const fromDateFilter = useRef(new Date());
  const myRoomBookingsQuery = api.user.me.room.bookings.useQuery();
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
