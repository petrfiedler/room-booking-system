import styles from './DivisionBar.module.css';
import { ChildrenProps } from '@/types';
import classNames from 'classnames';
export const DivisionBar = ({ children }: ChildrenProps) => {
  return (
    <section
      className={classNames(styles.divisionBar, !children && styles.empty)}
    >
      {children}
    </section>
  );
};
