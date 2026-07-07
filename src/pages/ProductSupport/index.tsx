import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Cpu,
  Tv,
  Smartphone,
  Tablet,
  Wind,
  WashingMachine,
  ChevronRight,
  Wrench,
  Download,
  Shield,
  HelpCircle,
  FileText,
  CheckCircle,
  X,
} from 'lucide-react';
import PageTransition from '../../components/ui/PageTransition';
import SectionHeader from '../../components/ui/SectionHeader';
import SearchBar from '../../components/ui/SearchBar';
import { searchProducts, getProductById } from '../../services/productService';
import type { Product, ProductCategory } from '../../types';
import { cn } from '../../lib/utils';

const categoryIcons: Record<ProductCategory, React.ComponentType<{ className?: string }>> = {
  TV: Tv,
  Smartphone: Smartphone,
  Tablet: Tablet,
  Laptop: Cpu,
  Refrigerator: Cpu,
  'Air Conditioner': Wind,
  'Washing Machine': WashingMachine,
  Other: Cpu,
};

function ProductDetail({ product, onBack }: { product: Product; onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<'specs' | 'manuals' | 'firmware' | 'faq' | 'warranty'>('specs');
  const navigate = useNavigate();
  const Icon = categoryIcons[product.category] || Cpu;

  const tabs = [
    { id: 'specs' as const, label: 'Spécifications', icon: Cpu },
    { id: 'manuals' as const, label: 'Manuels', icon: FileText },
    { id: 'firmware' as const, label: 'Firmware', icon: Download },
    { id: 'faq' as const, label: 'FAQ', icon: HelpCircle },
    { id: 'warranty' as const, label: 'Garantie', icon: Shield },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <button onClick={onBack} className="hover:text-iris-red-500 transition-colors">
          Support Produit
        </button>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900 font-medium">{product.model}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Product card */}
        <div className="lg:col-span-1">
          <div className="iris-card p-6 sticky top-24">
            <div className="aspect-square bg-gray-50 rounded-xl overflow-hidden mb-5">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-iris-red-50 text-iris-red-600 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1">
                <Icon className="w-3 h-3" />
                {product.category}
              </span>
            </div>
            <h1 className="font-bold text-lg text-gray-900 mb-1">{product.name}</h1>
            <p className="text-sm text-gray-500 font-mono mb-3">{product.model}</p>
            <p className="text-sm text-gray-600 leading-relaxed mb-5">{product.description}</p>
            <button
              onClick={() => navigate('/repair')}
              className="iris-btn-primary w-full flex items-center justify-center gap-2"
            >
              <Wrench className="w-4 h-4" />
              Demander une réparation
            </button>
          </div>
        </div>

        {/* Tabs content */}
        <div className="lg:col-span-2">
          <div className="flex gap-1 p-1 bg-gray-100 rounded-xl mb-6 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200 flex-1 justify-center',
                  activeTab === tab.id
                    ? 'bg-white text-iris-red-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                )}
              >
                <tab.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {/* SPECS */}
              {activeTab === 'specs' && (
                <div className="iris-card overflow-hidden">
                  <div className="divide-y divide-gray-100">
                    {product.specifications.map((spec, i) => (
                      <div key={i} className="flex py-3 px-5 hover:bg-gray-50 transition-colors">
                        <span className="w-1/2 text-sm text-gray-500 font-medium">{spec.label}</span>
                        <span className="w-1/2 text-sm text-gray-900">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* MANUALS */}
              {activeTab === 'manuals' && (
                <div className="space-y-3">
                  {product.manuals.length === 0 ? (
                    <p className="text-gray-400 text-center py-8">Aucun manuel disponible.</p>
                  ) : (
                    product.manuals.map((manual, i) => (
                      <div key={i} className="iris-card p-4 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                            <FileText className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 text-sm">{manual.title}</p>
                            <p className="text-xs text-gray-500">{manual.language} · PDF · {manual.fileSize}</p>
                          </div>
                        </div>
                        <a
                          href={manual.url}
                          className="iris-btn-primary text-sm py-2 px-4 flex items-center gap-1.5"
                          onClick={(e) => e.preventDefault()}
                        >
                          <Download className="w-3.5 h-3.5" />
                          Télécharger
                        </a>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* FIRMWARE */}
              {activeTab === 'firmware' && (
                <div className="space-y-3">
                  {product.firmware.length === 0 ? (
                    <p className="text-gray-400 text-center py-8">Aucune mise à jour firmware disponible.</p>
                  ) : (
                    product.firmware.map((fw, i) => (
                      <div key={i} className="iris-card p-5">
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-bold text-gray-900">{fw.version}</span>
                              {i === 0 && (
                                <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-0.5 rounded-full">
                                  Dernière version
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-gray-500">
                              {new Date(fw.releaseDate).toLocaleDateString('fr-DZ', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                              })} · ZIP · {fw.fileSize}
                            </p>
                          </div>
                          <a
                            href={fw.url}
                            className="iris-btn-primary text-sm py-2 px-4 flex items-center gap-1.5 shrink-0"
                            onClick={(e) => e.preventDefault()}
                          >
                            <Download className="w-3.5 h-3.5" />
                            Télécharger
                          </a>
                        </div>
                        <p className="text-sm text-gray-600 bg-gray-50 rounded-lg p-3">{fw.changelog}</p>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* FAQ */}
              {activeTab === 'faq' && (
                <div className="space-y-3">
                  {product.faqs.length === 0 ? (
                    <p className="text-gray-400 text-center py-8">Aucune FAQ disponible pour ce produit.</p>
                  ) : (
                    product.faqs.map((faq) => (
                      <details key={faq.id} className="iris-card group">
                        <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                          <span className="font-medium text-gray-900 text-sm pr-4">{faq.question}</span>
                          <ChevronRight className="w-4 h-4 text-gray-400 shrink-0 transition-transform duration-200 group-open:rotate-90" />
                        </summary>
                        <div className="px-5 pb-5">
                          <p className="text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                            {faq.answer}
                          </p>
                        </div>
                      </details>
                    ))
                  )}
                </div>
              )}

              {/* WARRANTY */}
              {activeTab === 'warranty' && (
                <div className="space-y-4">
                  <div className="iris-card p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-iris-red-50 rounded-2xl flex items-center justify-center">
                        <Shield className="w-6 h-6 text-iris-red-500" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">Durée de garantie</h3>
                        <p className="text-iris-red-500 font-semibold text-lg">{product.warranty.duration}</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 bg-gray-50 rounded-lg p-3 mb-4">{product.warranty.coverage}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold text-gray-700 text-sm mb-2 flex items-center gap-1">
                          <X className="w-4 h-4 text-red-400" />
                          Exclusions
                        </h4>
                        <ul className="space-y-1.5">
                          {product.warranty.exclusions.map((exc) => (
                            <li key={exc} className="flex items-start gap-2 text-xs text-gray-600">
                              <span className="w-1 h-1 bg-gray-400 rounded-full mt-1.5 shrink-0" />
                              {exc}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-700 text-sm mb-2 flex items-center gap-1">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          Conditions
                        </h4>
                        <ul className="space-y-1.5">
                          {product.warranty.conditions.map((cond) => (
                            <li key={cond} className="flex items-start gap-2 text-xs text-gray-600">
                              <span className="w-1 h-1 bg-gray-400 rounded-full mt-1.5 shrink-0" />
                              {cond}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProductSupport() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    const initialQuery = searchParams.get('q') || '';
    setQuery(initialQuery);
    if (initialQuery) {
      performSearch(initialQuery);
    }
  }, []);

  const performSearch = async (q: string) => {
    setLoading(true);
    setSelectedProduct(null);
    const found = await searchProducts(q);
    setResults(found);
    setLoading(false);
    if (found.length === 1) {
      setSelectedProduct(found[0]);
    }
  };

  const handleSearch = (q: string) => {
    setQuery(q);
    if (q.trim().length >= 2) {
      performSearch(q);
    } else if (!q.trim()) {
      setResults([]);
      setSelectedProduct(null);
    }
  };

  const handleSelectProduct = async (product: Product) => {
    const full = await getProductById(product.id);
    setSelectedProduct(full);
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-iris-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-100">
          <div className="page-container py-10">
            <SectionHeader
              title="Support Produit"
              subtitle="Recherchez votre produit IRIS pour accéder aux manuels, firmware, FAQ et plus."
              badge="Support"
              className="mb-6"
            />
            <SearchBar
              placeholder="Entrez un modèle (ex: 43G5210, IRIS A52)..."
              onSearch={handleSearch}
              size="md"
              initialValue={query}
              className="max-w-xl"
            />
          </div>
        </div>

        <div className="page-container py-10">
          <AnimatePresence mode="wait">
            {selectedProduct ? (
              <ProductDetail
                key="detail"
                product={selectedProduct}
                onBack={() => setSelectedProduct(null)}
              />
            ) : (
              <motion.div
                key="list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {loading && (
                  <div className="flex items-center justify-center py-16">
                    <div className="w-8 h-8 border-4 border-gray-200 border-t-iris-red-500 rounded-full animate-spin" />
                  </div>
                )}

                {!loading && query && results.length === 0 && (
                  <div className="text-center py-16">
                    <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 font-medium">Aucun produit trouvé pour "{query}"</p>
                    <p className="text-gray-400 text-sm mt-1">Vérifiez le modèle et réessayez.</p>
                  </div>
                )}

                {!loading && results.length > 0 && (
                  <div>
                    <p className="text-sm text-gray-500 mb-4">
                      {results.length} produit{results.length > 1 ? 's' : ''} trouvé{results.length > 1 ? 's' : ''}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                      {results.map((product, index) => {
                        const Icon = categoryIcons[product.category] || Cpu;
                        return (
                          <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.07 }}
                            onClick={() => handleSelectProduct(product)}
                            className="iris-card cursor-pointer overflow-hidden"
                          >
                            <div className="aspect-video bg-gray-50 overflow-hidden">
                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="p-4">
                              <span className="inline-flex items-center gap-1 bg-iris-red-50 text-iris-red-600 text-xs font-semibold px-2 py-0.5 rounded-full mb-2">
                                <Icon className="w-3 h-3" />
                                {product.category}
                              </span>
                              <h3 className="font-semibold text-gray-900 mb-0.5">{product.name}</h3>
                              <p className="text-xs text-gray-400 font-mono mb-3">{product.model}</p>
                              <button className="text-iris-red-500 text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">
                                Voir le support
                                <ChevronRight className="w-4 h-4" />
                              </button>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {!loading && !query && (
                  <div className="text-center py-16">
                    <div className="w-20 h-20 bg-iris-red-50 rounded-3xl flex items-center justify-center mx-auto mb-5">
                      <Search className="w-10 h-10 text-iris-red-300" />
                    </div>
                    <h3 className="font-semibold text-gray-700 mb-2">Recherchez votre produit</h3>
                    <p className="text-gray-400 text-sm max-w-sm mx-auto">
                      Entrez le modèle de votre produit pour accéder aux ressources de support.
                    </p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </PageTransition>
  );
}
