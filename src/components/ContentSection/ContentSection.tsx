import styles from './ContentSection.module.css';
import { ChildrenProps } from '@/types';
import classNames from 'classnames';

export type ContentSectionProps = {
  appearance?: 'default' | 'form' | 'bare';
} & ChildrenProps;

export const ContentSection = ({
  appearance = 'default',
  children,
}: ContentSectionProps) => {
  return (
    <section
      className={classNames(styles.contentSection, {
        [styles.form!]: appearance === 'form',
        [styles.bare!]: appearance === 'bare',
      })}
    >
      {children}
    </section>
  );
};
