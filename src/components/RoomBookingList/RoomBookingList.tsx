import styles from './RoomBookingList.module.css';
import { api } from '@/utils/api';
import { RoomBookingListItem } from '../RoomBookingListItem';
import { useRef, useState, useEffect } from 'react';
import { type AppRouter } from '@/server/api/root';
import { inferRouterOutputs } from '@trpc/server';
import { Button } from '@/components/Button';

type RoomBookingListProps = {
  roomId: string;
};

export const RoomBookingList = ({ roomId }: RoomBookingListProps) => {
  const fetchSize = 10;
  const [fetchedBookings, setFetchedBuildings] = useState<
    inferRouterOutputs<AppRouter>['room']['booking']['list']
  >([]);
  const [skip, setSkip] = useState(0);
  const [canLoadMore, setCanLoadMore] = useState(true);

  const fromDateFilter = useRef(new Date());
  const roomBookingsQuery = api.room.booking.list.useQuery(
    {
      roomId,
      toIsGte: fromDateFilter.current,
      take: fetchSize + 1,
      skip: skip,
    },
    { enabled: !!roomId }
  );

  useEffect(() => {
    if (!roomBookingsQuery.data) return;
    if (roomBookingsQuery.data.length <= fetchSize) setCanLoadMore(false);
    const appendSize = Math.max(roomBookingsQuery.data.length, fetchSize);
    setFetchedBuildings([
      ...fetchedBookings,
      ...roomBookingsQuery.data.slice(0, appendSize),
    ]);
  }, [roomBookingsQuery.data]);

  const loadMore = () => {
    setSkip(skip + fetchSize);
  };

  return (
    <>
      <ol className={styles.list}>
        {fetchedBookings.map((booking) => (
          <RoomBookingListItem booking={booking} key={booking.id} />
        ))}
      </ol>

      {fetchedBookings.length === 0 ? (
        <section className={styles.noBookings}>žádné budoucí rezervace</section>
      ) : (
        canLoadMore && (
          <Button appearance="loadmore" onClick={loadMore}>
            načíst více
          </Button>
        )
      )}
    </>
  );
};
