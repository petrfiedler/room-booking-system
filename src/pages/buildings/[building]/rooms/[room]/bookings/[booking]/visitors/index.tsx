import { Button } from '@/components/Button';
import { Main } from '@/components/Main';
import { requireAuth } from '@/acl/requireAuth';
import { ContentSection } from '@/components/ContentSection';
import { useRouter } from 'next/router';
import { api } from '@/utils/api';
import { getDateTimeString } from '@/utils/dateUtils';
import { BiSolidPlusCircle } from 'react-icons/bi';

export const getServerSideProps = requireAuth({
  redirect: '/signin',
});

const RoomBookingVisitors = () => {
  const router = useRouter();

  const roomId = router.query.room as string;
  const buildingId = router.query.building as string;
  const roomBookingId = router.query.booking as string;

  const roomQuery = api.room.get.useQuery({ roomId }, { enabled: !!roomId });
  const buildingQuery = api.building.get.useQuery(
    { buildingId },
    { enabled: !!roomId }
  );
  const roomBookingQuery = api.room.booking.get.useQuery(
    { roomBookingId },
    { enabled: !!roomBookingId }
  );

  const dateFromString = getDateTimeString(
    roomBookingQuery?.data?.bookFrom as Date
  );
  const dateToString = getDateTimeString(
    roomBookingQuery?.data?.bookTo as Date
  );

  const title = `Návštěvníci ${roomQuery?.data?.name} ${dateFromString} - ${dateToString}`;

  return (
    <Main
      title={title}
      isLoading={
        !roomQuery.data || !buildingQuery.data || !roomBookingQuery.data
      }
      error={
        roomQuery.failureReason?.data?.httpStatus ||
        buildingQuery.failureReason?.data?.httpStatus ||
        roomBookingQuery.failureReason?.data?.httpStatus
      }
    >
      <header>
        <h1>{title}</h1>
      </header>

      <ContentSection>
        <h2>Návštěvníci</h2>
        <Button
          href={`/buildings/${buildingId}/rooms/${roomId}/bookings/${roomBookingId}/visitors/add`}
        >
          <BiSolidPlusCircle />
          Přidat návštěvníka
        </Button>
        {roomBookingQuery.data?.roomBookingVisitors?.map((visitor) => (
          <div key={visitor.id}>
            <p>{visitor.user.name || visitor.user.email}</p>
          </div>
        ))}
      </ContentSection>
    </Main>
  );
};
export default RoomBookingVisitors;
