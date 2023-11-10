import { useRouter } from 'next/router';
import { Main } from '@/components/Main';
import { api } from '@/utils/api';
import { ContentSection } from '@/components/ContentSection';
import { Button } from '@/components/Button';
import { BiTrash } from 'react-icons/bi';
import { useSession } from 'next-auth/react';
import styles from './Room.module.css';
import { BiBuilding, BiGroup, BiMaleFemale } from 'react-icons/bi';
import Link from 'next/link';

const Room = () => {
  const { data: session } = useSession();
  const router = useRouter();

  const roomId = router.query.room as string;
  const roomQuery = api.room.get.useQuery(
    { id: roomId },
    { enabled: !!roomId }
  );

  const buildingId = router.query.building as string;
  const buildingQuery = api.building.get.useQuery(
    { id: buildingId },
    { enabled: !!buildingId }
  );

  const groupId = roomQuery.data?.groupId as string;
  const groupQuery = api.group.get.useQuery(
    { id: groupId },
    { enabled: !!groupId }
  );

  return (
    <Main
      isLoading={
        roomQuery.status === 'loading' || buildingQuery.status === 'loading'
      }
      error={
        roomQuery.failureReason?.data?.httpStatus ||
        (!roomQuery.data && roomQuery.status !== 'loading' ? 500 : undefined) ||
        (roomQuery.data && buildingId != roomQuery.data.buildingId)
          ? 404
          : undefined
      }
      title={roomQuery.data ? roomQuery.data.name : 'Místnost'}
    >
      {roomQuery.data && buildingQuery.data && (
        <>
          <h1>{roomQuery.data.name}</h1>

          <ContentSection appearance="bare">
            <ul className={styles.infoList}>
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
          </ContentSection>

          {session?.user?.isAdministrator && (
            <ContentSection appearance="bare">
              <Button
                appearance="secondary"
                href={`/buildings/${buildingId}/rooms/${roomId}/delete`}
              >
                <BiTrash />
                Odstranit místnost
              </Button>
            </ContentSection>
          )}
        </>
      )}
    </Main>
  );
};

export default Room;
