import { ChildrenProps } from '@/types';
import styles from './Card.module.css';
import classNames from 'classnames';
import { useRouter } from 'next/router';

type CardProps = {
  href?: string;
} & ChildrenProps;

export const Card = ({ href, children }: CardProps) => {
  const router = useRouter();
  return (
    <article
      className={classNames(styles.card, { [styles.href!]: href })}
      onClick={() => {
        if (href) {
          router.push(href);
        }
      }}
    >
      {children}
    </article>
  );
};
