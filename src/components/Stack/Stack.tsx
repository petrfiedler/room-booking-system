import { CSSProperties, ReactNode } from 'react';
import Styles from './Stack.module.css';

export type StackProps = {
  orientation?: 'row' | 'column';
  justifyContent?: CSSProperties['justifyContent'];
  alignItems?: CSSProperties['alignItems'];
  children?: ReactNode;
};

export const Stack = ({
  orientation = 'row',
  justifyContent,
  alignItems,
  children,
}: StackProps) => (
  <section
    style={{ justifyContent, alignItems, flexDirection: orientation }}
    className={Styles.stack}
  >
    {children}
  </section>
);
