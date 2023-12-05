import styles from './GroupChildrenTreeNode.module.css';
import { api } from '@/utils/api';
import { BiChevronRight, BiChevronDown } from 'react-icons/bi';
import Link from 'next/link';
import { useState } from 'react';

type GroupChildrenTreeNodeProps = {
  groupId: string;
};

export const GroupChildrenTreeNode = ({
  groupId,
}: GroupChildrenTreeNodeProps) => {
  const groupQuery = api.group.get.useQuery(
    { groupId },
    { enabled: !!groupId }
  );

  const [isOpen, setIsOpen] = useState(false);

  const toggleIsOpen = () => {
    setIsOpen(!isOpen);
  };

  return (
    <li>
      <section className={styles.groupName}>
        <article className={styles.openingIndicator} onClick={toggleIsOpen}>
          {groupQuery.data?.groupChildren?.length!! > 0 &&
            (isOpen ? <BiChevronDown /> : <BiChevronRight />)}
        </article>

        <Link href={`/groups/${groupId}`}>{groupQuery.data?.name}</Link>
      </section>

      {isOpen && (
        <ul className={styles.childrenList}>
          {groupQuery.data?.groupChildren?.map((group) => (
            <GroupChildrenTreeNode key={group.id} groupId={group.id} />
          ))}
        </ul>
      )}
    </li>
  );
};
