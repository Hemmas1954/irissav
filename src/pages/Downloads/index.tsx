import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter } from 'lucide-react';
import PageTransition from '../../components/ui/PageTransition';
import SectionHeader from '../../components/ui/SectionHeader';
import DownloadCard from '../../components/ui/DownloadCard';
import downloadsData from '../../data/downloads.json';
import type { Download, DownloadCategory } from '../../types';

const downloads = downloadsData as Download[];

const categories: { id: DownloadCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'Tous' },
  { id: 'manual', label: 'Manuels' },
  { id: 'firmware', label: 'Firmware' },
  { id: 'driver', label: 'Pilotes' },
  { id: 'warranty', label: 'Garantie' },
];

export default function Downloads() {
  const [activeCategory, setActiveCategory] = useState<DownloadCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = downloads.filter((d) => {
    const matchesCategory = activeCategory === 'all' || d.category === activeCategory;
    const matchesSearch =
      !searchQuery ||
      d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.productModel.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.productName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <PageTransition>
      <div className="min-h-screen bg-iris-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-100">
          <div className="page-container py-10">
            <SectionHeader
              title="Téléchargements"
              subtitle="Manuels, firmware, pilotes et documents de garantie pour vos produits IRIS."
              badge="Downloads"
              className="mb-6"
            />
            {/* Search + Filter */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-2xl">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher un fichier ou un modèle..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="iris-input pl-11"
                />
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Filter className="w-4 h-4" />
                <span>{filtered.length} fichier{filtered.length !== 1 ? 's' : ''}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="page-container py-10">
          {/* Category tabs */}
          <div className="flex gap-2 mb-6 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat.id
                    ? 'bg-iris-red-500 text-white shadow-sm'
                    : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Results */}
          <AnimatePresence mode="wait">
            {filtered.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <p className="text-gray-400">Aucun fichier trouvé.</p>
              </motion.div>
            ) : (
              <motion.div
                key="list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-3"
              >
                {filtered.map((item, index) => (
                  <DownloadCard key={item.id} item={item} index={index} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </PageTransition>
  );
}
