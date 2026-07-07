import { Download, FileText, Cpu, Shield, HardDrive, Calendar, TrendingDown } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Download as DownloadType } from '../../types';
import { cn } from '../../lib/utils';

interface DownloadCardProps {
  item: DownloadType;
  index?: number;
}

const categoryConfig = {
  manual: { icon: FileText, color: 'bg-blue-50 text-blue-600', label: 'Manuel' },
  firmware: { icon: Cpu, color: 'bg-purple-50 text-purple-600', label: 'Firmware' },
  driver: { icon: HardDrive, color: 'bg-green-50 text-green-600', label: 'Pilote' },
  warranty: { icon: Shield, color: 'bg-amber-50 text-amber-600', label: 'Garantie' },
  certificate: { icon: Shield, color: 'bg-amber-50 text-amber-600', label: 'Certificat' },
};

export default function DownloadCard({ item, index = 0 }: DownloadCardProps) {
  const config = categoryConfig[item.category];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.06 }}
      className="iris-card p-5 flex items-start gap-4"
    >
      <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center shrink-0', config.color)}>
        <Icon className="w-5 h-5" />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-semibold text-gray-900 text-sm leading-snug mb-1">
              {item.title}
            </h3>
            <p className="text-xs text-gray-500 mb-2 line-clamp-2">{item.description}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400">
          <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium', config.color)}>
            {config.label}
          </span>
          <span className="flex items-center gap-1">
            <span className="font-medium text-gray-600">{item.fileType}</span>
            <span>·</span>
            <span>{item.fileSize}</span>
          </span>
          {item.version && (
            <span className="text-gray-500">v{item.version}</span>
          )}
          {item.language && (
            <span>{item.language}</span>
          )}
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {new Date(item.releaseDate).toLocaleDateString('fr-DZ', { year: 'numeric', month: 'short' })}
          </span>
          <span className="flex items-center gap-1 text-gray-400">
            <TrendingDown className="w-3 h-3" />
            {item.downloadCount.toLocaleString()}
          </span>
        </div>
      </div>

      <a
        href={item.downloadUrl}
        className="shrink-0 flex items-center gap-1.5 bg-iris-red-500 hover:bg-iris-red-600 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors"
        onClick={(e) => e.preventDefault()}
      >
        <Download className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Télécharger</span>
      </a>
    </motion.div>
  );
}
