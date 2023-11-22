import { Group } from '@prisma/client';

export type GetSuperiorGroupsArgs = {
  groupId: string;
  groups: Pick<Group, 'id' | 'parentGroupId'>[];
};

export const getSuperiorGroups = ({
  groupId,
  groups,
}: GetSuperiorGroupsArgs) => {
  const superiorGroups: Pick<Group, 'id' | 'parentGroupId'>[] = [];

  let superiorGroupId = groups.find((group) => group.id === groupId)
    ?.parentGroupId;

  while (superiorGroupId !== undefined) {
    const parentGroup = groups.find((group) => group.id === superiorGroupId);

    if (parentGroup) {
      superiorGroups.push(parentGroup);
      superiorGroupId = parentGroup.parentGroupId;
    } else {
      superiorGroupId = undefined;
    }
  }

  const sortedSuperiorGroups = superiorGroups.reduce((accumulator, element) => {
    const parent = accumulator.find((id) => id === element.parentGroupId);
    const group = parent ? parent : '';
    const index = accumulator.indexOf(group);
    accumulator.splice(index + 1, 0, element.id);
    return accumulator;
  }, [] as string[]);

  return sortedSuperiorGroups;
};
