import { ReactNode } from 'react';

interface AppCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  gradient?: boolean;
  rounded?: 'md' | 'lg' | 'xl';
}

export function AppCard({
  children,
  className = '',
  onClick,
  gradient = false,
  rounded = 'xl',
}: AppCardProps) {
  const roundedStyles = {
    md: 'rounded-[18px]',
    lg: 'rounded-[24px]',
    xl: 'rounded-[28px]',
  };

  const baseStyles = gradient
    ? 'bg-gradient-to-br from-primary to-accent shadow-[0_16px_30px_rgba(31,31,31,0.16)]'
    : 'bg-card border border-border shadow-[0_12px_24px_rgba(31,31,31,0.12)]';

  return (
    <div
      onClick={onClick}
      className={`
        ${baseStyles}
        ${roundedStyles[rounded]}
        ${onClick ? 'cursor-pointer hover:shadow-[0_18px_36px_rgba(31,31,31,0.16)] transition-all duration-200' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
