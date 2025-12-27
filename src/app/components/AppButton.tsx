import { ReactNode } from 'react';

interface AppButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'outlined' | 'accent' | 'success' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  disabled?: boolean;
  className?: string;
}

export function AppButton({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  className = '',
}: AppButtonProps) {
  const baseStyles = 'font-semibold transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantStyles = {
    primary: 'bg-primary text-primary-foreground hover:bg-[#E3A235] shadow-[0_6px_16px_rgba(242,177,61,0.32)]',
    outlined: 'bg-transparent border-2 border-accent text-accent hover:bg-accent/5',
    accent: 'bg-accent text-accent-foreground hover:bg-[#B71C1C] shadow-[0_6px_16px_rgba(198,40,40,0.32)]',
    success: 'bg-[#388E3C] text-white hover:bg-[#2E7D32] shadow-[0_6px_16px_rgba(56,142,60,0.3)]',
    danger: 'bg-accent text-accent-foreground hover:bg-[#B71C1C]',
  };

  const sizeStyles = {
    sm: 'px-4 py-2 rounded-[14px] text-sm',
    md: 'px-6 py-3 rounded-[18px]',
    lg: 'px-8 py-4 rounded-[20px] text-lg',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        ${baseStyles}
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
    >
      {children}
    </button>
  );
}
