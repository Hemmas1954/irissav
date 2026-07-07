import { cn } from '../../lib/utils';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
  centered?: boolean;
  badge?: string;
}

export default function SectionHeader({ title, subtitle, className, centered = false, badge }: SectionHeaderProps) {
  return (
    <div className={cn(centered ? 'text-center' : '', className)}>
      {badge && (
        <span className="inline-block bg-iris-red-50 text-iris-red-600 text-xs font-semibold px-3 py-1 rounded-full mb-3 uppercase tracking-wide">
          {badge}
        </span>
      )}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
