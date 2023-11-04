import { ChildrenProps, ClassNameProps } from '@/types';
import { MouseEventHandler } from 'react';
import { Loading } from '@/components/Loading';
import { useRouter } from 'next/router';
import styles from './Button.module.css';
import classNames from 'classnames';
import Link from 'next/link';

type ButtonProps = {
  onClick?: MouseEventHandler<HTMLButtonElement> &
    MouseEventHandler<HTMLAnchorElement>;
  href?: string;
  loading?: boolean;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  appearance?: 'default' | 'secondary' | 'signin' | 'github';
} & ChildrenProps &
  ClassNameProps;

export const Button = ({
  onClick,
  loading,
  type = 'button',
  href = '',
  disabled,
  className,
  children,
  appearance = 'default',
}: ButtonProps) => {
  const router = useRouter();
  const Element = href ? Link : 'button';

  return (
    <Element
      type={type}
      className={classNames(
        styles.button,
        { [styles.disabled!]: disabled },
        className,
        {
          [styles.secondary!]: appearance === 'secondary',
          [styles.signin!]: appearance === 'signin',
          [styles.github!]: appearance === 'github',
        }
      )}
      onClick={onClick}
      href={href}
    >
      {loading ? <Loading /> : children}
    </Element>
  );
};
