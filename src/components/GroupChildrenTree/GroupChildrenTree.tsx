import styles from './GroupChildrenTree.module.css';
import { useRouter } from 'next/router';
import { api } from '@/utils/api';
import { GroupChildrenTreeNode } from '@/components/GroupChildrenTreeNode';

export const GroupChildrenTree = () => {
  const router = useRouter();
  const groupId = router.query.group as string;

  const groupQuery = api.group.get.useQuery({ groupId }, { enabled: false });

  return (
    <>
      {groupQuery.data?.groupChildren?.length ? (
        <ul>
          {groupQuery.data?.groupChildren.map((group) => (
            <GroupChildrenTreeNode key={group.id} groupId={group.id} />
          ))}
        </ul>
      ) : (
        <section className={styles.noChildren}>
          tato skupina nemá žádné podskupiny
        </section>
      )}
    </>
  );
};
