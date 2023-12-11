import styles from './AccountDropdown.module.css';
import { BiLogOut, BiUser } from 'react-icons/bi';
import { useRouter } from 'next/router';
import { signOut } from 'next-auth/react';
import { AccountDropdownItem } from '@/components/AccountDropdownItem';
import classNames from 'classnames';

type AccountDropdownProps = {
  isVisible: boolean;
};

export const AccountDropdown = ({ isVisible }: AccountDropdownProps) => {
  const router = useRouter();
  return (
    <ul
      className={classNames(styles.accountDropdown, {
        [styles.visible!]: isVisible,
      })}
    >
      <AccountDropdownItem href="/">
        <BiUser />
        zobrazit profil
      </AccountDropdownItem>
      <AccountDropdownItem
        onClick={() => {
          signOut();
          router.push('/signin');
        }}
        href="/signin"
        appearance="signout"
      >
        <BiLogOut />
        odhlásit se
      </AccountDropdownItem>
    </ul>
  );
};
