import { ChildrenProps } from '@/types';
import styles from './Card.module.css';
import classNames from 'classnames';

type CardProps = {
  href?: string;
} & ChildrenProps;

export const Card = ({ href, children }: CardProps) => {
  return (
    <article className={classNames(styles.card, { [styles.href!]: href })}>
      {children}
    </article>
  );
};
