import styles from './RoomCard.module.css';
import { Card } from '@/components/Card';
import { api } from '@/utils/api';
import { BiBuilding, BiGroup } from 'react-icons/bi';

type RoomCardProps = {
  roomId: string;
  showBuildingName?: boolean;
  showGroupName?: boolean;
};

export const RoomCard = ({
  roomId,
  showBuildingName = false,
  showGroupName = false,
}: RoomCardProps) => {
  const roomQuery = api.room.get.useQuery({ roomId }, { enabled: !!roomId });
  const buildingId = roomQuery.data?.buildingId as string;
  const groupId = roomQuery.data?.groupId as string;
  const buildingQuery = api.building.get.useQuery(
    { buildingId },
    { enabled: !!buildingId && showBuildingName }
  );
  const groupQuery = api.group.get.useQuery(
    { groupId },
    { enabled: !!groupId && showGroupName, retry: false }
  );

  return (
    <Card href={`/buildings/${buildingId}/rooms/${roomId}`}>
      <h2>{roomQuery.data?.name}</h2>
      {(showBuildingName || showGroupName) && (
        <ul>
          {showBuildingName && buildingQuery.data && (
            <li>
              <BiBuilding />
              {buildingQuery.data.name}
            </li>
          )}
          {showGroupName && groupQuery.data && (
            <li>
              <BiGroup />
              {groupQuery.data.name}
            </li>
          )}
        </ul>
      )}
    </Card>
  );
};
