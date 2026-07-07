import { motion } from 'framer-motion';
import { CheckCircle, Circle, Clock } from 'lucide-react';
import type { RepairTimelineStep } from '../../types';
import { cn } from '../../lib/utils';

interface TimelineProps {
  steps: RepairTimelineStep[];
}

export default function Timeline({ steps }: TimelineProps) {
  return (
    <div className="relative">
      <div className="space-y-0">
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1;
          const status = step.completed
            ? 'completed'
            : step.active
            ? 'active'
            : 'pending';

          return (
            <div key={step.status} className="relative flex gap-4">
              {/* Connector line */}
              {!isLast && (
                <div
                  className={cn(
                    'absolute left-5 top-10 w-0.5 h-full -ml-px',
                    status === 'completed' ? 'bg-iris-red-500' : 'bg-gray-200'
                  )}
                />
              )}

              {/* Icon */}
              <div className="relative z-10 flex-shrink-0 mt-1">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all',
                    status === 'completed'
                      ? 'bg-iris-red-500 border-iris-red-500'
                      : status === 'active'
                      ? 'bg-white border-iris-red-500'
                      : 'bg-white border-gray-200'
                  )}
                >
                  {status === 'completed' ? (
                    <CheckCircle className="w-5 h-5 text-white" />
                  ) : status === 'active' ? (
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    >
                      <Clock className="w-5 h-5 text-iris-red-500" />
                    </motion.div>
                  ) : (
                    <Circle className="w-5 h-5 text-gray-300" />
                  )}
                </motion.div>
              </div>

              {/* Content */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 + 0.1 }}
                className={cn(
                  'pb-8 flex-1',
                  isLast && 'pb-0'
                )}
              >
                <div
                  className={cn(
                    'inline-flex items-center gap-2 px-3 py-1.5 rounded-lg mb-2',
                    status === 'completed'
                      ? 'bg-iris-red-50'
                      : status === 'active'
                      ? 'bg-amber-50'
                      : 'bg-gray-50'
                  )}
                >
                  <span
                    className={cn(
                      'font-semibold text-sm',
                      status === 'completed'
                        ? 'text-iris-red-700'
                        : status === 'active'
                        ? 'text-amber-700'
                        : 'text-gray-400'
                    )}
                  >
                    {step.label}
                  </span>
                  {status === 'active' && (
                    <span className="text-xs bg-amber-500 text-white px-2 py-0.5 rounded-full font-medium">
                      En cours
                    </span>
                  )}
                </div>
                <p
                  className={cn(
                    'text-sm leading-relaxed',
                    status === 'pending' ? 'text-gray-400' : 'text-gray-600'
                  )}
                >
                  {step.description}
                </p>
                {step.date && (
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(step.date).toLocaleDateString('fr-DZ', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                )}
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
