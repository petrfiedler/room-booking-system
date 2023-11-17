import { ReactNode } from 'react';

export type ChildrenProps = {
  children?: ReactNode;
};

export type ClassNameProps = {
  className?: string;
};

export type Dictionary = {
  [key: string]: string;
};
