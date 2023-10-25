import styles from './Cards.module.css';
import { ChildrenProps } from '@/types';

export const Cards = ({ children }: ChildrenProps) => {
  return <section className={styles.cards}>{children}</section>;
};
