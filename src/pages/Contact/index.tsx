import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  HelpCircle,
  ArrowRight,
  ChevronRight,
  Loader2,
  CheckCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTransition from '../../components/ui/PageTransition';
import SectionHeader from '../../components/ui/SectionHeader';

// Inline SVG social icons
const FacebookIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);
const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
    <polygon fill="white" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
  </svg>
);

const contactCards = [
  {
    icon: Phone,
    title: 'Centre d\'appel',
    value: '+213 98 231 04 10',
    subtitle: 'Centre d\'appel IRIS',
    href: 'tel:+213982310410',
    color: 'bg-iris-red-50 text-iris-red-500',
  },
  {
    icon: Mail,
    title: 'E-mail Support',
    value: 'support@iris.dz',
    subtitle: 'Réponse sous 24 heures',
    href: 'mailto:support@iris.dz',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: Clock,
    title: 'Horaires',
    value: 'Dim – Jeu',
    subtitle: '08h00 – 17h00',
    href: null,
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: MapPin,
    title: 'Siège Social',
    value: 'Alger, Algérie',
    subtitle: 'Zone d\'activité principale',
    href: null,
    color: 'bg-green-50 text-green-600',
  },
];

const faqs = [
  {
    q: 'Comment créer une demande de réparation ?',
    href: '/repair',
  },
  {
    q: 'Où trouver le numéro de série de mon produit ?',
    href: '/support',
  },
  {
    q: 'Comment suivre ma réparation en cours ?',
    href: '/track',
  },
  {
    q: 'Quels sont les centres SAV disponibles dans ma wilaya ?',
    href: '/centers',
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitted(true);
    setSubmitting(false);
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-iris-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-100">
          <div className="page-container py-10">
            <SectionHeader
              title="Contactez-nous"
              subtitle="Notre équipe est là pour vous aider. Choisissez le canal qui vous convient le mieux."
              badge="Contact"
            />
          </div>
        </div>

        <div className="page-container py-10">
          {/* Contact cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {contactCards.map((card, index) => {
              const content = (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  className={`iris-card p-5 flex items-start gap-4 ${card.href ? 'cursor-pointer hover:-translate-y-1' : ''}`}
                >
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${card.color}`}>
                    <card.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium mb-0.5">{card.title}</p>
                    <p className="font-bold text-gray-900">{card.value}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{card.subtitle}</p>
                  </div>
                </motion.div>
              );

              return card.href ? (
                <a key={card.title} href={card.href}>
                  {content}
                </a>
              ) : (
                <div key={card.title}>{content}</div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-card p-6 sm:p-8">
                <h2 className="font-bold text-xl text-gray-900 mb-6">Envoyer un message</h2>

                {submitted ? (
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-10"
                  >
                    <div className="w-16 h-16 bg-green-100 rounded-3xl flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-green-500" />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">Message envoyé !</h3>
                    <p className="text-gray-500 text-sm">
                      Merci pour votre message. Notre équipe vous répondra dans les 24 heures.
                    </p>
                    <button
                      onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                      className="mt-6 text-iris-red-500 text-sm font-medium hover:underline"
                    >
                      Envoyer un autre message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="iris-label">Nom complet *</label>
                        <input
                          type="text"
                          required
                          className="iris-input"
                          placeholder="Ahmed Benali"
                          value={form.name}
                          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                        />
                      </div>
                      <div>
                        <label className="iris-label">Adresse e-mail *</label>
                        <input
                          type="email"
                          required
                          className="iris-input"
                          placeholder="ahmed@example.com"
                          value={form.email}
                          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="iris-label">Sujet *</label>
                      <input
                        type="text"
                        required
                        className="iris-input"
                        placeholder="ex: Problème avec mon téléviseur IRIS 43G5210"
                        value={form.subject}
                        onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className="iris-label">Message *</label>
                      <textarea
                        required
                        rows={5}
                        className="iris-input resize-none"
                        placeholder="Décrivez votre problème ou votre demande en détail..."
                        value={form.message}
                        onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="iris-btn-primary flex items-center gap-2"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Envoi en cours...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Envoyer le message
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Sidebar: Social + FAQ */}
            <div className="space-y-5">
              {/* Social media */}
              <div className="bg-white rounded-2xl shadow-card p-5">
                <h3 className="font-semibold text-gray-900 mb-4">Réseaux sociaux</h3>
                <div className="space-y-3">
                  {[
                    { Icon: FacebookIcon, name: 'Facebook', handle: '@IRIS.Algerie', color: 'text-blue-600', href: 'https://www.facebook.com/IRISAlgerie/?locale=ar_AR' },
                    { Icon: InstagramIcon, name: 'Instagram', handle: '@iris_algerie', color: 'text-pink-500', href: 'https://www.instagram.com/iris_algerie/?hl=ar' },
                    { Icon: YoutubeIcon, name: 'YouTube', handle: 'IRIS Algeria Groupe', color: 'text-red-600', href: 'https://www.youtube.com/@irisalgerieGroupe' },
                  ].map(({ Icon, name, handle, color, href }) => (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group"
                    >
                      <Icon className={`w-5 h-5 ${color}`} />
                      <div>
                        <p className="font-medium text-sm text-gray-900">{name}</p>
                        <p className="text-xs text-gray-400">{handle}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-gray-300 ml-auto group-hover:text-iris-red-400 transition-colors" />
                    </a>
                  ))}
                </div>
              </div>

              {/* FAQ shortcuts */}
              <div className="bg-white rounded-2xl shadow-card p-5">
                <div className="flex items-center gap-2 mb-4">
                  <HelpCircle className="w-5 h-5 text-iris-red-500" />
                  <h3 className="font-semibold text-gray-900">Questions fréquentes</h3>
                </div>
                <div className="space-y-2">
                  {faqs.map((faq) => (
                    <Link
                      key={faq.q}
                      to={faq.href}
                      className="flex items-center gap-2 text-sm text-gray-600 hover:text-iris-red-600 p-2 rounded-lg hover:bg-iris-red-50 transition-all group"
                    >
                      <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-iris-red-500 shrink-0" />
                      {faq.q}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
