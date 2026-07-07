import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Headphones,
  Wrench,
  MapPin,
  Download,
  MessageCircle,
  Search,
  ArrowRight,
  Phone,
  Shield,
  Clock,
  Star,
  ChevronRight,
} from 'lucide-react';
import PageTransition from '../../components/ui/PageTransition';
import SectionHeader from '../../components/ui/SectionHeader';
import ServiceCard from '../../components/ui/ServiceCard';
import SearchBar from '../../components/ui/SearchBar';
import { useApp } from '../../context/AppContext';
import newsData from '../../data/news.json';

const services = (t: ReturnType<typeof useApp>['t']) => [
  {
    icon: Headphones,
    title: 'Support Produit',
    description: 'Manuels, firmware, FAQ et informations techniques pour tous vos produits IRIS.',
    to: '/support',
  },
  {
    icon: Wrench,
    title: 'Demande de Réparation',
    description: 'Créez une demande de réparation en ligne et suivez son avancement.',
    to: '/repair',
  },
  {
    icon: Search,
    title: 'Suivi de Réparation',
    description: 'Entrez votre numéro de dossier pour suivre l\'état de votre réparation.',
    to: '/track',
  },
  {
    icon: MapPin,
    title: 'Centres SAV',
    description: 'Trouvez le centre de service agréé le plus proche de chez vous sur la carte.',
    to: '/centers',
  },
  {
    icon: Download,
    title: 'Téléchargements',
    description: 'Accédez aux manuels, pilotes, firmwares et documents de garantie.',
    to: '/downloads',
  },
  {
    icon: MessageCircle,
    title: 'Contactez-nous',
    description: 'Notre équipe est disponible pour répondre à toutes vos questions.',
    to: '/contact',
  },
];

const stats = [
  { icon: Star, value: '98%', label: 'Satisfaction client' },
  { icon: Clock, value: '< 24h', label: 'Délai de réponse' },
  { icon: Shield, value: '10 ans', label: 'Expérience SAV' },
  { icon: MapPin, value: '58', label: 'Wilayas couvertes' },
];

export default function Home() {
  const { t } = useApp();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const serviceItems = services(t);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleSearchSubmit = () => {
    if (searchQuery.trim()) {
      navigate(`/support?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <PageTransition>
      {/* ── Hero Section ────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-iris-dark via-iris-navy to-[#0D1B2A] py-20 md:py-28">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        {/* Red accent blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-iris-red-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-iris-red-500/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/4" />

        <div className="page-container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 bg-iris-red-500/20 text-iris-red-300 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-iris-red-500/20">
                <span className="w-1.5 h-1.5 bg-iris-red-400 rounded-full animate-pulse" />
                Service Après-Vente IRIS
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 leading-tight">
                {t.home.heroTitle}
              </h1>
              <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                {t.home.heroSubtitle}
              </p>
            </motion.div>

            {/* Search bar */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="flex gap-3"
            >
              <SearchBar
                placeholder={t.home.heroSearchLabel}
                onSearch={handleSearch}
                size="lg"
                className="flex-1"
              />
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleSearchSubmit}
                className="iris-btn-primary whitespace-nowrap flex items-center gap-2 py-4 px-6 text-base"
              >
                <Search className="w-5 h-5" />
                <span className="hidden sm:inline">{t.common.search}</span>
              </motion.button>
            </motion.div>

            {/* Quick suggestions */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap items-center justify-center gap-2 mt-4"
            >
              <span className="text-gray-500 text-xs">Exemples :</span>
              {['43G5210', '55UHD4K', 'IRIS A52', 'AC12000'].map((model) => (
                <button
                  key={model}
                  onClick={() => navigate(`/support?q=${model}`)}
                  className="text-xs bg-white/10 text-gray-300 hover:bg-iris-red-500/20 hover:text-iris-red-300 px-3 py-1 rounded-full transition-all duration-200 border border-white/10"
                >
                  {model}
                </button>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ────────────────────────────────────────────────── */}
      <section className="bg-white border-b border-gray-100 py-8">
        <div className="page-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 + 0.3 }}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-iris-red-50 rounded-xl flex items-center justify-center shrink-0">
                  <stat.icon className="w-5 h-5 text-iris-red-500" />
                </div>
                <div>
                  <p className="font-black text-xl text-gray-900">{stat.value}</p>
                  <p className="text-xs text-gray-500">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Quick Services ───────────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-iris-gray-50">
        <div className="page-container">
          <SectionHeader
            title={t.home.quickServicesTitle}
            subtitle="Accédez rapidement à tous nos services après-vente"
            badge="Services"
            className="mb-10"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {serviceItems.map((service, index) => (
              <ServiceCard key={service.to} {...service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Latest News ──────────────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-white">
        <div className="page-container">
          <div className="flex items-end justify-between mb-10">
            <SectionHeader title={t.home.newsTitle} subtitle="Dernières actualités IRIS" badge="Actualités" />
            <button className="hidden sm:flex items-center gap-1 text-iris-red-500 hover:text-iris-red-600 text-sm font-medium transition-colors">
              {t.common.viewAll}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {newsData.map((news, index) => (
              <motion.article
                key={news.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="iris-card overflow-hidden group cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 bg-iris-red-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                    {news.category}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                    <span>
                      {new Date(news.date).toLocaleDateString('fr-DZ', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                    <span>·</span>
                    <span>{news.readTime} min</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2 leading-snug group-hover:text-iris-red-600 transition-colors">
                    {news.title}
                  </h3>
                  <p className="text-sm text-gray-500 line-clamp-2">{news.excerpt}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Warranty Banner ──────────────────────────────────────────── */}
      <section className="py-12 bg-gradient-to-r from-iris-red-500 to-iris-red-700">
        <div className="page-container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center shrink-0">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">{t.home.warrantyTitle}</h2>
                <p className="text-red-100 text-sm mt-0.5">
                  Enregistrez votre produit pour activer votre garantie et accéder aux services exclusifs.
                </p>
              </div>
            </div>
            <button className="bg-white text-iris-red-600 hover:bg-red-50 font-semibold px-6 py-3 rounded-xl transition-colors whitespace-nowrap flex items-center gap-2 shrink-0">
              Enregistrer maintenant
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ── Call Centre CTA ──────────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-iris-gray-50">
        <div className="page-container">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-16 h-16 bg-iris-red-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
              <Phone className="w-8 h-8 text-iris-red-500" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              {t.home.callCentreTitle}
            </h2>
            <p className="text-gray-500 mb-8 text-lg">{t.home.callCentreSubtitle}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="tel:+213982310410" className="iris-btn-primary flex items-center gap-2 text-lg px-8 py-4">
                <Phone className="w-5 h-5" />
                +213 98 231 04 10
              </a>
              <a
                href="mailto:support@iris.dz"
                className="iris-btn-outline flex items-center gap-2"
              >
                Envoyer un e-mail
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
