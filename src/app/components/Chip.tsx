import { ReactNode } from 'react';
import { X } from 'lucide-react';

interface ChipProps {
  children: ReactNode;
  variant?: 'default' | 'primary' | 'accent' | 'success';
  onRemove?: () => void;
  onClick?: () => void;
  className?: string;
}

export function Chip({
  children,
  variant = 'default',
  onRemove,
  onClick,
  className = '',
}: ChipProps) {
  const variantStyles = {
    default: 'bg-muted text-foreground border border-border',
    primary: 'bg-primary/10 text-primary border border-primary/20',
    accent: 'bg-accent/10 text-accent border border-accent/20',
    success: 'bg-[#388E3C]/10 text-[#388E3C] border border-[#388E3C]/20',
  };

  return (
    <div
      onClick={onClick}
      className={`
        inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all
        ${variantStyles[variant]}
        ${onClick ? 'cursor-pointer hover:shadow-md active:scale-95' : ''}
        ${className}
      `}
    >
      <span>{children}</span>
      {onRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="w-4 h-4 rounded-full hover:bg-foreground/10 flex items-center justify-center transition-colors"
        >
          <X className="w-3 h-3" strokeWidth={2.5} />
        </button>
      )}
    </div>
  );
}
