import React from 'react';

export type ButtonProps = {
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
  variant?: 'primary' | 'danger' | 'default';
  disabled?: boolean;
};

const baseStyles: React.CSSProperties = {
  padding: '0.5rem 1rem',
  borderRadius: '0.375rem',
  outline: 'none',
  transition: 'background-color 0.2s ease, opacity 0.2s ease',
  display: 'inline-block',
};

const variantStyles: Record<
  NonNullable<ButtonProps['variant']>,
  React.CSSProperties
> = {
  primary: {
    backgroundColor: '#1d4ed8', // blue
    color: '#ffffff',
  },
  danger: {
    backgroundColor: '#dc2626', // red
    color: '#ffffff',
  },
  default: {
    backgroundColor: '#e5e7eb', // gray
    color: '#1f2937', // dark gray
  },
};

const Button: React.FC<ButtonProps> = ({
  onClick,
  children,
  variant = 'default',
  disabled = false,
}) => {
  const style: React.CSSProperties = {
    ...baseStyles,
    ...variantStyles[variant],
    opacity: disabled ? 0.5 : 1,
    cursor: disabled ? 'not-allowed' : 'pointer',
  };

  return (
    <button
      type="button"
      onClick={onClick}
      style={style}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;