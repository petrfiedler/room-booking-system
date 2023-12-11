import styles from './AccountInfo.module.css';
import { useSession } from 'next-auth/react';
import { AccountDropdown } from '@/components/AccountDropdown';
import { useSideNav } from '@/contexts/SideNavContext';
import { useState } from 'react';
import classNames from 'classnames';
import { ProfilePicture } from '@/components/ProfilePicture';
import Link from 'next/link';

export const AccountInfo = () => {
  const { data: session } = useSession();
  const { closeSideNav } = useSideNav();
  const [isDropdownVisible, setDropdownVisible] = useState(false);

  return (
    <section
      onMouseEnter={() => setDropdownVisible(true)}
      onMouseLeave={() => setDropdownVisible(false)}
      className={styles.accountInfo}
    >
      <Link href="/" onClick={closeSideNav}>
        <ul className={styles.accountDetail}>
          <li className={styles.userImage}>
            <ProfilePicture userId={session?.user.id} />
          </li>
          <li
            className={classNames(
              styles.userName,
              !session?.user.name && styles.emailName
            )}
          >
            {session?.user.name || session?.user.email || 'uživatelský účet'}
          </li>
          {session?.user.name && (
            <li className={styles.userEmail}>{session?.user.email}</li>
          )}
        </ul>
      </Link>
      <AccountDropdown isVisible={isDropdownVisible} />
    </section>
  );
};
