import { useRouter } from 'next/router';
import { Main } from '@/components/Main';
import { api } from '@/utils/api';
import { ContentSection } from '@/components/ContentSection';
import { Button } from '@/components/Button';
import { BiTrash, BiPencil } from 'react-icons/bi';
import { useSession } from 'next-auth/react';
import {
  BiBuilding,
  BiGroup,
  BiMaleFemale,
  BiCalendarCheck,
  BiSolidPlusCircle,
} from 'react-icons/bi';
import Link from 'next/link';
import { RoomBookingList } from '@/components/RoomBookingList';
import { RoomUserList } from '@/components/RoomUserList';

const Room = () => {
  const { data: session } = useSession();
  const router = useRouter();

  const roomId = router.query.room as string;
  const roomQuery = api.room.get.useQuery({ roomId }, { enabled: !!roomId });

  const hasUserAccessToRoomQuery = api.room.access.useQuery(
    { roomId },
    { enabled: !!roomId }
  );

  const buildingId = router.query.building as string;
  const buildingQuery = api.building.get.useQuery(
    { buildingId },
    { enabled: !!buildingId }
  );

  const groupId = roomQuery.data?.groupId;
  const groupQuery = api.group.get.useQuery(
    { groupId: groupId! },
    { enabled: !!groupId, retry: false }
  );

  return (
    <Main
      isLoading={
        roomQuery.isFetching ||
        buildingQuery.isFetching ||
        groupQuery.isFetching ||
        hasUserAccessToRoomQuery.isFetching
      }
      error={roomQuery.failureReason?.data?.httpStatus}
      title={roomQuery.data ? roomQuery.data.name : 'Místnost'}
    >
      {roomQuery.data && buildingQuery.data && (
        <>
          <header>
            <h1>{roomQuery.data.name}</h1>

            <ul>
              <Link href={`/buildings/${buildingId}`}>
                <li>
                  <BiBuilding /> {buildingQuery.data.name}
                </li>
              </Link>
              {groupQuery?.data && (
                <Link href={`/groups/${groupId}`}>
                  <li>
                    <BiGroup /> {groupQuery.data.name}
                  </li>
                </Link>
              )}
              {roomQuery.data.isPublic && (
                <li>
                  <BiMaleFemale /> Veřejná místnost
                </li>
              )}
            </ul>

            {session?.user?.isAdministrator && (
              <ContentSection appearance="buttons">
                <Button
                  appearance="secondary"
                  href={`/buildings/${buildingId}/rooms/${roomId}/delete`}
                >
                  <BiTrash />
                  Odstranit místnost
                </Button>
                <Button
                  href={`/buildings/${buildingId}/rooms/${roomId}/update`}
                >
                  <BiPencil />
                  Upravit místnost
                </Button>
              </ContentSection>
            )}
          </header>

          <ContentSection>
            <h2>Přístup</h2>
            <p>
              {hasUserAccessToRoomQuery.data
                ? 'Momentálně máte přístup do místnosti.'
                : 'Momentálně nemáte přístup do místnosti.'}
            </p>
          </ContentSection>

          <ContentSection>
            <h2>Rezervace</h2>
            {session?.user && (
              <Button
                href={`/buildings/${buildingId}/rooms/${roomId}/bookings/create`}
              >
                <BiCalendarCheck />
                Rezervovat místnost
              </Button>
            )}
            <RoomBookingList roomId={roomId} />
          </ContentSection>

          <ContentSection>
            <h2>Uživatelé místnosti</h2>
            {session?.user?.isAdministrator && (
              <Button
                href={`/buildings/${buildingId}/rooms/${roomId}/add-user`}
              >
                <BiSolidPlusCircle />
                přidat uživatele
              </Button>
            )}
            <RoomUserList roomId={roomId} />
          </ContentSection>
        </>
      )}
    </Main>
  );
};

export default Room;
