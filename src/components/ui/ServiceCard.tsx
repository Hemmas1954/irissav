import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import { ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  to: string;
  color?: string;
  index?: number;
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  to,
  color = 'bg-iris-red-50',
  index = 0,
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
    >
      <Link
        to={to}
        className="group flex flex-col h-full iris-card p-6 cursor-pointer"
      >
        <div
          className={cn(
            'w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110',
            color
          )}
        >
          <Icon className="w-6 h-6 text-iris-red-500" />
        </div>
        <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-iris-red-600 transition-colors">
          {title}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed flex-1">{description}</p>
        <div className="flex items-center gap-1 mt-4 text-iris-red-500 text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-0 group-hover:translate-x-1">
          <span>Accéder</span>
          <ArrowRight className="w-4 h-4" />
        </div>
      </Link>
    </motion.div>
  );
}
