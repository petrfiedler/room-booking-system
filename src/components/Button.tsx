import { ChildrenProps, ClassNameProps } from '@/types';
import { MouseEventHandler } from 'react';
import { Loading } from './Loading';
import { useRouter } from 'next/router';
import ButtonStyles from './Button.module.css';
import classNames from 'classnames';

type ButtonProps = {
  onClick?: MouseEventHandler<HTMLButtonElement>;
  href?: string;
  loading?: boolean;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
} & ChildrenProps &
  ClassNameProps;

export const Button = ({ onClick, loading, type = 'button', href, disabled, className, children }: ButtonProps) => {
  const router = useRouter();

  return (
    <button
      type={type}
      className={classNames(ButtonStyles.button, { [ButtonStyles.disabled!]: disabled }, className)}
      onClick={href ? () => router.push(href) : onClick}
    >
      {loading ? <Loading /> : children}
    </button>
  );
};
