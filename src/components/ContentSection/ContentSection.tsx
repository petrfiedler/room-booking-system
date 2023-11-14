import styles from './ContentSection.module.css';
import { ChildrenProps } from '@/types';
import classNames from 'classnames';
import { Loading } from '@/components/Loading';

export type ContentSectionProps = {
  appearance?: 'default' | 'form' | 'bare' | 'buttons';
  isLoading?: boolean;
} & ChildrenProps;

export const ContentSection = ({
  appearance = 'default',
  isLoading = false,
  children,
}: ContentSectionProps) => {
  return (
    <section
      className={classNames(styles.contentSection, {
        [styles.form!]: appearance === 'form',
        [styles.bare!]: appearance === 'bare',
        [styles.buttons!]: appearance === 'buttons',
      })}
    >
      {isLoading ? <Loading /> : children}
    </section>
  );
};
