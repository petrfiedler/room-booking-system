import styles from './RoomBookingVisitorListItem.module.css';
import { AppRouter } from '@/server/api/root';
import { inferRouterOutputs } from '@trpc/server';
import { UserInfo } from '@/components/UserInfo';
import { Button } from '@/components/Button';
import { BiTrash } from 'react-icons/bi';
import { api } from '@/utils/api';
import { useRouter } from 'next/router';

type RoomBookingVisitorListItemProps = {
  visitor: inferRouterOutputs<AppRouter>['room']['booking']['get']['roomBookingVisitors'][number];
};
export const RoomBookingVisitorListItem = ({
  visitor,
}: RoomBookingVisitorListItemProps) => {
  const router = useRouter();
  const roomBookingId = router.query.booking as string;

  const roomBookingQuery = api.room.booking.get.useQuery(
    {
      roomBookingId,
    },
    { enabled: !!roomBookingId }
  );

  const updateRoomBookingMutation = api.room.booking.update.useMutation();

  const removeVisitorFromRoomBooking = () => {
    roomBookingQuery.data &&
      updateRoomBookingMutation.mutate({
        roomBookingId,
        visitors: roomBookingQuery.data?.roomBookingVisitors
          .map((visitor) => visitor.user.id)
          .filter((visitorId) => visitorId !== visitor.user.id),
      });
  };

  return (
    <li className={styles.listItem}>
      <section className={styles.userInfo}>
        <UserInfo userId={visitor.user.id} />
      </section>
      <section className={styles.options}>
        <Button appearance="secondary" onClick={removeVisitorFromRoomBooking}>
          <BiTrash />
          Odebrat
        </Button>
      </section>
    </li>
  );
};
