import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Copy, ArrowRight, User, Package, AlertCircle, Loader2 } from 'lucide-react';
import PageTransition from '../../components/ui/PageTransition';
import SectionHeader from '../../components/ui/SectionHeader';
import { submitRepairRequest } from '../../services/repairService';
import type { RepairRequestForm } from '../../types';
import { cn } from '../../lib/utils';

const WILAYAS = [
  { code: '01', name: 'Adrar' }, { code: '02', name: 'Chlef' }, { code: '03', name: 'Laghouat' },
  { code: '04', name: 'Oum El Bouaghi' }, { code: '05', name: 'Batna' }, { code: '06', name: 'Béjaïa' },
  { code: '07', name: 'Biskra' }, { code: '08', name: 'Béchar' }, { code: '09', name: 'Blida' },
  { code: '10', name: 'Bouira' }, { code: '11', name: 'Tamanrasset' }, { code: '12', name: 'Tébessa' },
  { code: '13', name: 'Tlemcen' }, { code: '14', name: 'Tiaret' }, { code: '15', name: 'Tizi Ouzou' },
  { code: '16', name: 'Alger' }, { code: '17', name: 'Djelfa' }, { code: '18', name: 'Jijel' },
  { code: '19', name: 'Sétif' }, { code: '20', name: 'Saïda' }, { code: '21', name: 'Skikda' },
  { code: '22', name: 'Sidi Bel Abbès' }, { code: '23', name: 'Annaba' }, { code: '24', name: 'Guelma' },
  { code: '25', name: 'Constantine' }, { code: '26', name: 'Médéa' }, { code: '27', name: 'Mostaganem' },
  { code: '28', name: 'M\'Sila' }, { code: '29', name: 'Mascara' }, { code: '30', name: 'Ouargla' },
  { code: '31', name: 'Oran' }, { code: '32', name: 'El Bayadh' }, { code: '33', name: 'Illizi' },
  { code: '34', name: 'Bordj Bou Arréridj' }, { code: '35', name: 'Boumerdès' }, { code: '36', name: 'El Tarf' },
  { code: '37', name: 'Tindouf' }, { code: '38', name: 'Tissemsilt' }, { code: '39', name: 'El Oued' },
  { code: '40', name: 'Khenchela' }, { code: '41', name: 'Souk Ahras' }, { code: '42', name: 'Tipaza' },
  { code: '43', name: 'Mila' }, { code: '44', name: 'Aïn Defla' }, { code: '45', name: 'Naâma' },
  { code: '46', name: 'Aïn Témouchent' }, { code: '47', name: 'Ghardaïa' }, { code: '48', name: 'Relizane' },
  { code: '49', name: 'Timimoun' }, { code: '50', name: 'Bordj Badji Mokhtar' }, { code: '51', name: 'Ouled Djellal' },
  { code: '52', name: 'Béni Abbès' }, { code: '53', name: 'In Salah' }, { code: '54', name: 'In Guezzam' },
  { code: '55', name: 'Touggourt' }, { code: '56', name: 'Djanet' }, { code: '57', name: 'El M\'Ghair' },
  { code: '58', name: 'El Meniaa' },
];

const PROBLEM_CATEGORIES = [
  'Ne démarre pas / ne s\'allume pas',
  'Problème d\'écran / affichage',
  'Problème audio / son',
  'Problème de connectivité (Wi-Fi, Bluetooth)',
  'Surchauffe',
  'Dommage physique / casse',
  'Problème de firmware / logiciel',
  'Autre',
];

const steps = [
  { id: 1, label: 'Contact', icon: User },
  { id: 2, label: 'Produit', icon: Package },
  { id: 3, label: 'Problème', icon: AlertCircle },
];

const initialForm: RepairRequestForm = {
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  wilayaCode: '',
  productModel: '',
  serialNumber: '',
  purchaseDate: '',
  problemDescription: '',
  problemCategory: '',
};

export default function RepairRequest() {
  const [currentStep, setCurrentStep] = useState(1);
  const [form, setForm] = useState<RepairRequestForm>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [repairId, setRepairId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const update = (field: keyof RepairRequestForm, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const canProceedStep1 = form.firstName && form.lastName && form.phone && form.wilayaCode;
  const canProceedStep2 = form.productModel && form.serialNumber && form.purchaseDate;
  const canProceedStep3 = form.problemCategory && form.problemDescription.length >= 20;

  const handleNext = () => {
    if (currentStep < 3) setCurrentStep((s) => s + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep((s) => s - 1);
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    const id = await submitRepairRequest(form);
    setRepairId(id);
    setSubmitting(false);
  };

  const handleCopy = () => {
    if (repairId) {
      navigator.clipboard.writeText(repairId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Success screen
  if (repairId) {
    return (
      <PageTransition>
        <div className="min-h-screen bg-iris-gray-50 flex items-center justify-center py-20">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="bg-white rounded-3xl shadow-card p-8 max-w-md w-full mx-4 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="w-20 h-20 bg-green-100 rounded-3xl flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle className="w-10 h-10 text-green-500" />
            </motion.div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Demande créée avec succès !</h2>
            <p className="text-gray-500 mb-8">
              Votre demande a été enregistrée. Un technicien vous contactera sous 24 heures pour confirmer votre rendez-vous.
            </p>

            <div className="bg-iris-gray-50 rounded-2xl p-5 mb-6">
              <p className="text-xs text-gray-500 font-medium mb-2 uppercase tracking-wide">
                Votre numéro de dossier
              </p>
              <div className="flex items-center justify-center gap-3">
                <span className="text-2xl font-black text-iris-red-500 tracking-wide">{repairId}</span>
                <button
                  onClick={handleCopy}
                  className="p-2 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  {copied ? (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4 text-gray-500" />
                  )}
                </button>
              </div>
              <p className="text-xs text-gray-400 mt-2">Conservez ce numéro pour suivre votre réparation</p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={`/track?id=${repairId}`}
                className="iris-btn-primary flex items-center justify-center gap-2"
              >
                Suivre ma réparation
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                onClick={() => { setRepairId(null); setForm(initialForm); setCurrentStep(1); }}
                className="text-gray-500 hover:text-gray-700 text-sm transition-colors"
              >
                Créer une nouvelle demande
              </button>
            </div>
          </motion.div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-iris-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-100">
          <div className="page-container py-10">
            <SectionHeader
              title="Demande de Réparation"
              subtitle="Remplissez ce formulaire pour créer votre dossier de réparation en ligne."
              badge="SAV"
            />
          </div>
        </div>

        <div className="page-container py-10">
          <div className="max-w-2xl mx-auto">
            {/* Step indicator */}
            <div className="flex items-center mb-8">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div
                      className={cn(
                        'w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 font-semibold text-sm',
                        currentStep > step.id
                          ? 'bg-green-500 text-white'
                          : currentStep === step.id
                          ? 'bg-iris-red-500 text-white shadow-md'
                          : 'bg-gray-200 text-gray-400'
                      )}
                    >
                      {currentStep > step.id ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : (
                        <step.icon className="w-4 h-4" />
                      )}
                    </div>
                    <span className={cn(
                      'text-xs mt-1 font-medium',
                      currentStep === step.id ? 'text-iris-red-600' : 'text-gray-400'
                    )}>
                      {step.label}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={cn(
                        'flex-1 h-0.5 mx-2 mb-4 rounded-full transition-all duration-300',
                        currentStep > step.id ? 'bg-green-500' : 'bg-gray-200'
                      )}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Form */}
            <div className="bg-white rounded-2xl shadow-card p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {currentStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <h3 className="font-bold text-gray-900 text-lg mb-5">Informations de contact</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="iris-label">Prénom *</label>
                        <input
                          type="text"
                          className="iris-input"
                          placeholder="Ahmed"
                          value={form.firstName}
                          onChange={(e) => update('firstName', e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="iris-label">Nom *</label>
                        <input
                          type="text"
                          className="iris-input"
                          placeholder="Benali"
                          value={form.lastName}
                          onChange={(e) => update('lastName', e.target.value)}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="iris-label">Téléphone *</label>
                      <input
                        type="tel"
                        className="iris-input"
                        placeholder="+213 5XX XXX XXX"
                        value={form.phone}
                        onChange={(e) => update('phone', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="iris-label">E-mail <span className="text-gray-400 font-normal">(optionnel)</span></label>
                      <input
                        type="email"
                        className="iris-input"
                        placeholder="exemple@email.com"
                        value={form.email}
                        onChange={(e) => update('email', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="iris-label">Wilaya *</label>
                      <select
                        className="iris-input"
                        value={form.wilayaCode}
                        onChange={(e) => update('wilayaCode', e.target.value)}
                      >
                        <option value="">Sélectionnez votre wilaya...</option>
                        {WILAYAS.map((w) => (
                          <option key={w.code} value={w.code}>
                            {w.code} – {w.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </motion.div>
                )}

                {currentStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <h3 className="font-bold text-gray-900 text-lg mb-5">Informations produit</h3>
                    <div>
                      <label className="iris-label">Modèle du produit *</label>
                      <input
                        type="text"
                        className="iris-input"
                        placeholder="ex: 43G5210, IRIS A52..."
                        value={form.productModel}
                        onChange={(e) => update('productModel', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="iris-label">Numéro de série *</label>
                      <input
                        type="text"
                        className="iris-input"
                        placeholder="ex: IRIS43G2024XXXXXX"
                        value={form.serialNumber}
                        onChange={(e) => update('serialNumber', e.target.value)}
                      />
                      <p className="text-xs text-gray-400 mt-1">Situé sous l'appareil ou dans les paramètres.</p>
                    </div>
                    <div>
                      <label className="iris-label">Date d'achat *</label>
                      <input
                        type="date"
                        className="iris-input"
                        value={form.purchaseDate}
                        onChange={(e) => update('purchaseDate', e.target.value)}
                        max={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                  </motion.div>
                )}

                {currentStep === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <h3 className="font-bold text-gray-900 text-lg mb-5">Description du problème</h3>
                    <div>
                      <label className="iris-label">Type de problème *</label>
                      <select
                        className="iris-input"
                        value={form.problemCategory}
                        onChange={(e) => update('problemCategory', e.target.value)}
                      >
                        <option value="">Sélectionnez le type de problème...</option>
                        {PROBLEM_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="iris-label">Description détaillée *</label>
                      <textarea
                        className="iris-input min-h-[120px] resize-none"
                        placeholder="Décrivez le problème en détail : quand est-il apparu, dans quelles conditions, les messages d'erreur affichés..."
                        value={form.problemDescription}
                        onChange={(e) => update('problemDescription', e.target.value)}
                        rows={5}
                      />
                      <p className={cn(
                        'text-xs mt-1',
                        form.problemDescription.length < 20 ? 'text-gray-400' : 'text-green-600'
                      )}>
                        {form.problemDescription.length} / 20 caractères minimum
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation */}
              <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
                <button
                  onClick={handleBack}
                  disabled={currentStep === 1}
                  className={cn(
                    'px-5 py-2.5 rounded-xl font-medium text-sm transition-all',
                    currentStep === 1
                      ? 'text-gray-300 cursor-not-allowed'
                      : 'text-gray-600 hover:bg-gray-100'
                  )}
                >
                  Retour
                </button>

                {currentStep < 3 ? (
                  <button
                    onClick={handleNext}
                    disabled={
                      (currentStep === 1 && !canProceedStep1) ||
                      (currentStep === 2 && !canProceedStep2)
                    }
                    className={cn(
                      'iris-btn-primary flex items-center gap-2',
                      ((currentStep === 1 && !canProceedStep1) || (currentStep === 2 && !canProceedStep2)) &&
                        'opacity-50 cursor-not-allowed hover:bg-iris-red-500'
                    )}
                  >
                    Suivant
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    disabled={!canProceedStep3 || submitting}
                    className={cn(
                      'iris-btn-primary flex items-center gap-2',
                      (!canProceedStep3 || submitting) && 'opacity-50 cursor-not-allowed'
                    )}
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        Soumettre la demande
                        <CheckCircle className="w-4 h-4" />
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
