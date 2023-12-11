import styles from './RoomCard.module.css';
import { Card } from '@/components/Card';
import { api } from '@/utils/api';
import { BiBuilding } from 'react-icons/bi';

type RoomCardProps = {
  roomId: string;
  showBuildingName?: boolean;
};

export const RoomCard = ({
  roomId,
  showBuildingName = false,
}: RoomCardProps) => {
  const roomQuery = api.room.get.useQuery({ roomId }, { enabled: !!roomId });
  const buildingId = roomQuery.data?.buildingId as string;
  const buildingQuery = api.building.get.useQuery(
    { buildingId },
    { enabled: !!buildingId && showBuildingName }
  );

  return (
    <Card href={`/buildings/${buildingId}/rooms/${roomId}`}>
      <h2>{roomQuery.data?.name}</h2>
      {showBuildingName && (
        <ul>
          <li>
            <BiBuilding />
            {buildingQuery.data?.name}
          </li>
        </ul>
      )}
    </Card>
  );
};
