import Styles from './NavLinks.module.css';
import { NavLinksItem } from '@/components/NavLinksItem';
import { BiHomeAlt2, BiBuildings, BiGroup } from 'react-icons/bi';

export const NavLinks = () => {
  return (
    <ul className={Styles.navLinks}>
      <NavLinksItem href="/" exact>
        <BiHomeAlt2 /> domů
      </NavLinksItem>
      <NavLinksItem href="/buildings">
        <BiBuildings /> budovy
      </NavLinksItem>
      <NavLinksItem href="/groups">
        <BiGroup /> skupiny
      </NavLinksItem>
    </ul>
  );
};
