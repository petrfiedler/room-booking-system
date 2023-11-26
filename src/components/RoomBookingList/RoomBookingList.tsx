import styles from './RoomBookingList.module.css';
import { api } from '@/utils/api';
import { useSession } from 'next-auth/react';
import { RoomBookingListItem } from '../RoomBookingListItem';

type RoomBookingListProps = {
  roomId: string;
};

export const RoomBookingList = ({ roomId }: RoomBookingListProps) => {
  const roomQuery = api.room.get.useQuery({ roomId }, { enabled: false });

  return (
    <ul className={styles.list}>
      {roomQuery.data?.bookings.map((booking) => (
        <RoomBookingListItem booking={booking} key={booking.id} />
      ))}
    </ul>
  );
};
