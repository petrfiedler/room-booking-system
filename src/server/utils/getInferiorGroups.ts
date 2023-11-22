import { Group } from '@prisma/client';
import { getSuperiorGroups } from './getSuperiorGroups';

export type GetInferiousGroupsArgs = {
  groupId: string;
  groups: Pick<Group, 'id' | 'parentGroupId'>[];
};

export const getInferiorGroups = ({
  groupId,
  groups,
}: GetInferiousGroupsArgs) => {
  return groups
    .filter((group) => {
      const superiorCategories = getSuperiorGroups({
        groupId: group.id,
        groups,
      });

      return superiorCategories.includes(groupId);
    })
    .map((group) => group.id);
};
