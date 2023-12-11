import Styles from './NavLinks.module.css';
import { NavLinksItem } from '@/components/NavLinksItem';
import { useSession } from 'next-auth/react';
import {
  BiHomeAlt2,
  BiBuildings,
  BiGroup,
  BiUser,
  BiDoorOpen,
} from 'react-icons/bi';

export const NavLinks = () => {
  const { data: session } = useSession();

  return (
    <ul className={Styles.navLinks}>
      {session?.user && (
        <NavLinksItem href="/" exact>
          <BiHomeAlt2 /> domů
        </NavLinksItem>
      )}
      <NavLinksItem href="/buildings">
        <BiBuildings /> budovy
      </NavLinksItem>
      <NavLinksItem href="/rooms">
        <BiDoorOpen /> místnosti
      </NavLinksItem>
      {session?.user && (
        <NavLinksItem href="/groups">
          <BiGroup /> skupiny
        </NavLinksItem>
      )}
      {session?.user.isAdministrator && (
        <NavLinksItem href="/users">
          <BiUser /> uživatelé
        </NavLinksItem>
      )}
    </ul>
  );
};
