import styles from './AccountInfo.module.css';
import { useSession } from 'next-auth/react';
import { BiUserCircle } from 'react-icons/bi';
import { AccountDropdown } from '@/components/AccountDropdown';
import { useRouter } from 'next/router';
import { useSideNav } from '@/contexts/SideNavContext';
import { useState } from 'react';
import classNames from 'classnames';

export const AccountInfo = () => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { closeSideNav } = useSideNav();
  const [isDropdownVisible, setDropdownVisible] = useState(false);
  return (
    <ul
      className={styles.accountInfo}
      onClick={() => {
        router.push('/profile');
        closeSideNav();
      }}
      onMouseEnter={() => setDropdownVisible(true)}
      onMouseLeave={() => setDropdownVisible(false)}
    >
      <li className={styles.userImage}>
        {session?.user.image ? (
          <img src={session?.user.image} alt="uživatelský obrázek" />
        ) : (
          <BiUserCircle />
        )}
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
      <AccountDropdown isVisible={isDropdownVisible} />
    </ul>
  );
};
