import styles from './Cards.module.css';
import { ChildrenProps } from '@/types';

type CardsProps = {
  emptyMessage?: string;
} & ChildrenProps;

export const Cards = ({ emptyMessage, children }: CardsProps) => {
  return (
    <section className={styles.cards}>
      {emptyMessage && <p className={styles.emptyMessage}>{emptyMessage}</p>}
      {children}
    </section>
  );
};
