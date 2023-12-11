import styles from './RoomBookingVisitorList.module.css';
import { api } from '@/utils/api';
import { RoomBookingVisitorListItem } from '@/components/RoomBookingVisitorListItem';
import { useRouter } from 'next/router';

export const RoomBookingVisitorList = () => {
  const router = useRouter();
  const roomBookingId = router.query.booking as string;

  const roomBookingQuery = api.room.booking.get.useQuery(
    {
      roomBookingId,
    },
    { enabled: !!roomBookingId }
  );

  return (
    <>
      {roomBookingQuery.data?.roomBookingVisitors?.length ? (
        <ul>
          {roomBookingQuery.data?.roomBookingVisitors?.map((visitor) => (
            <RoomBookingVisitorListItem visitor={visitor} key={visitor.id} />
          ))}
        </ul>
      ) : (
        <p className={styles.noVisitors}>žádní návštěvníci</p>
      )}
    </>
  );
};
