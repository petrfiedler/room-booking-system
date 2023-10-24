import classNames from 'classnames';
import styles from './Main.module.css';
import { ChildrenProps } from '@/types';

type MainProps = {
  appearance?: 'default' | 'highlight';
} & ChildrenProps;

export const Main = ({ appearance = 'default', children }: MainProps) => {
  return (
    <main
      className={classNames(styles.main, {
        [styles.highlight!]: appearance === 'highlight',
      })}
    >
      {children}
    </main>
  );
};
