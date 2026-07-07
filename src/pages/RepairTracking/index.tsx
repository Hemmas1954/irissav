import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Package, MapPin, User, Calendar, Wrench, Loader2, AlertCircle } from 'lucide-react';
import PageTransition from '../../components/ui/PageTransition';
import SectionHeader from '../../components/ui/SectionHeader';
import Timeline from '../../components/ui/Timeline';
import { trackRepair } from '../../services/repairService';
import type { RepairTracking } from '../../types';
import { cn } from '../../lib/utils';

const statusColors: Record<string, string> = {
  received: 'bg-blue-100 text-blue-700',
  diagnosis: 'bg-amber-100 text-amber-700',
  in_progress: 'bg-orange-100 text-orange-700',
  ready: 'bg-green-100 text-green-700',
  delivered: 'bg-gray-100 text-gray-600',
};

const statusLabels: Record<string, string> = {
  received: 'Réceptionné',
  diagnosis: 'Diagnostic',
  in_progress: 'Réparation en cours',
  ready: 'Prêt pour retrait',
  delivered: 'Livré',
};

export default function RepairTracking() {
  const [searchParams] = useSearchParams();
  const [repairId, setRepairId] = useState(searchParams.get('id') || '');
  const [inputId, setInputId] = useState(searchParams.get('id') || '');
  const [repair, setRepair] = useState<RepairTracking | null>(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const idFromParams = searchParams.get('id');
    if (idFromParams) {
      setInputId(idFromParams);
      handleTrack(idFromParams);
    }
  }, []);

  const handleTrack = async (id?: string) => {
    const searchId = id || inputId;
    if (!searchId.trim()) return;
    setLoading(true);
    setSearched(true);
    setRepair(null);
    setNotFound(false);
    const result = await trackRepair(searchId.trim());
    if (result) {
      setRepair(result);
    } else {
      setNotFound(true);
    }
    setRepairId(searchId);
    setLoading(false);
  };

  const exampleIds = ['REP-2024-001', 'REP-2024-002', 'REP-2024-003', 'REP-2024-004', 'REP-2024-005'];

  return (
    <PageTransition>
      <div className="min-h-screen bg-iris-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-100">
          <div className="page-container py-10">
            <SectionHeader
              title="Suivi de Réparation"
              subtitle="Entrez votre numéro de dossier pour consulter l'état de votre réparation en temps réel."
              badge="Tracking"
              className="mb-6"
            />

            {/* Search input */}
            <div className="flex gap-3 max-w-lg">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="ex: REP-2024-001"
                  value={inputId}
                  onChange={(e) => setInputId(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleTrack()}
                  className="iris-input pl-11 uppercase placeholder:normal-case"
                />
              </div>
              <button
                onClick={() => handleTrack()}
                disabled={loading || !inputId.trim()}
                className={cn(
                  'iris-btn-primary flex items-center gap-2 whitespace-nowrap',
                  (loading || !inputId.trim()) && 'opacity-60 cursor-not-allowed'
                )}
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                Suivre
              </button>
            </div>

            <p className="text-xs text-gray-400 mt-3">
              Exemples :{' '}
              {exampleIds.map((id, i) => (
                <span key={id}>
                  <button
                    onClick={() => { setInputId(id); handleTrack(id); }}
                    className="text-iris-red-500 hover:underline"
                  >
                    {id}
                  </button>
                  {i < exampleIds.length - 1 && ', '}
                </span>
              ))}
            </p>
          </div>
        </div>

        <div className="page-container py-10">
          <AnimatePresence mode="wait">
            {loading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-center py-20"
              >
                <div className="text-center">
                  <div className="w-12 h-12 border-4 border-gray-200 border-t-iris-red-500 rounded-full animate-spin mx-auto mb-4" />
                  <p className="text-gray-500">Recherche en cours...</p>
                </div>
              </motion.div>
            )}

            {notFound && !loading && (
              <motion.div
                key="notfound"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md mx-auto text-center py-16"
              >
                <div className="w-16 h-16 bg-red-50 rounded-3xl flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="w-8 h-8 text-iris-red-400" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Dossier introuvable</h3>
                <p className="text-gray-500 text-sm">
                  Aucune réparation trouvée pour <span className="font-mono font-bold">{repairId}</span>.
                  Vérifiez le numéro et réessayez.
                </p>
              </motion.div>
            )}

            {repair && !loading && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-3xl mx-auto"
              >
                {/* Summary card */}
                <div className="iris-card p-6 mb-6">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono font-bold text-lg text-gray-900">{repair.id}</span>
                        <span className={cn('text-xs font-semibold px-2.5 py-1 rounded-full', statusColors[repair.currentStatus])}>
                          {statusLabels[repair.currentStatus]}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500">Dossier de réparation</p>
                    </div>
                    {repair.estimatedDate && (
                      <div className="bg-iris-gray-50 rounded-xl px-4 py-3 text-right">
                        <p className="text-xs text-gray-400 mb-0.5">Date estimée</p>
                        <p className="font-semibold text-gray-900 text-sm">
                          {new Date(repair.estimatedDate).toLocaleDateString('fr-DZ', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center">
                        <User className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Client</p>
                        <p className="font-medium text-sm text-gray-900">{repair.customerName}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-purple-50 rounded-xl flex items-center justify-center">
                        <Package className="w-4 h-4 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Produit</p>
                        <p className="font-medium text-sm text-gray-900">{repair.productModel}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-green-50 rounded-xl flex items-center justify-center">
                        <MapPin className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Centre SAV</p>
                        <p className="font-medium text-sm text-gray-900">{repair.serviceCenter}</p>
                      </div>
                    </div>
                    {repair.technician && (
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-amber-50 rounded-xl flex items-center justify-center">
                          <Wrench className="w-4 h-4 text-amber-600" />
                        </div>
                        <div>
                          <p className="text-xs text-gray-400">Technicien</p>
                          <p className="font-medium text-sm text-gray-900">{repair.technician}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {repair.notes && (
                    <div className="mt-4 bg-amber-50 border border-amber-100 rounded-xl p-4">
                      <p className="text-xs font-semibold text-amber-700 mb-1">Note du technicien</p>
                      <p className="text-sm text-amber-800">{repair.notes}</p>
                    </div>
                  )}
                </div>

                {/* Timeline */}
                <div className="iris-card p-6">
                  <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-iris-red-500" />
                    Historique de réparation
                  </h3>
                  <Timeline steps={repair.timeline} />
                </div>
              </motion.div>
            )}

            {!searched && !loading && (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16"
              >
                <div className="w-20 h-20 bg-iris-red-50 rounded-3xl flex items-center justify-center mx-auto mb-5">
                  <Search className="w-10 h-10 text-iris-red-300" />
                </div>
                <h3 className="font-semibold text-gray-700 mb-2">Entrez votre numéro de dossier</h3>
                <p className="text-gray-400 text-sm max-w-sm mx-auto">
                  Vous trouverez votre numéro de dossier dans le SMS de confirmation reçu lors de la création de votre demande.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </PageTransition>
  );
}
