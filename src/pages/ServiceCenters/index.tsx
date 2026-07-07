import { useState, useEffect, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Phone, MapPin, Clock, ExternalLink, ChevronRight, CheckCircle } from 'lucide-react';
import PageTransition from '../../components/ui/PageTransition';
import SectionHeader from '../../components/ui/SectionHeader';
import { getServiceCenters, searchServiceCenters } from '../../services/serviceCenterService';
import type { ServiceCenter } from '../../types';
import { cn } from '../../lib/utils';

// Fix default leaflet icon
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const irisMarkerIcon = L.divIcon({
  html: `<div style="
    width: 32px; height: 32px;
    background: #E30613;
    border: 3px solid white;
    border-radius: 50% 50% 50% 0;
    transform: rotate(-45deg);
    box-shadow: 0 3px 10px rgba(0,0,0,0.25);
  "></div>`,
  className: '',
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -36],
});

function MapController({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, zoom, { duration: 1 });
  }, [center, zoom, map]);
  return null;
}

function ServiceCenterCard({
  center,
  isSelected,
  onClick,
}: {
  center: ServiceCenter;
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <motion.div
      layout
      onClick={onClick}
      className={cn(
        'p-4 rounded-xl border-2 cursor-pointer transition-all duration-200',
        isSelected
          ? 'border-iris-red-500 bg-iris-red-50'
          : 'border-transparent bg-white hover:border-gray-200 hover:shadow-card'
      )}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <h3 className="font-semibold text-sm text-gray-900 leading-tight">{center.name}</h3>
          <span className="text-xs text-gray-400">{center.wilayaName}</span>
        </div>
        {center.isAuthorized && (
          <span className="shrink-0 flex items-center gap-1 text-[10px] font-semibold text-green-700 bg-green-100 px-1.5 py-0.5 rounded-full">
            <CheckCircle className="w-2.5 h-2.5" />
            Agréé
          </span>
        )}
      </div>
      <p className="text-xs text-gray-500 flex items-start gap-1 mb-2">
        <MapPin className="w-3 h-3 shrink-0 mt-0.5 text-gray-400" />
        {center.address}
      </p>
      <div className="flex items-center gap-3">
        <a
          href={`tel:${center.phone}`}
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-1 text-xs font-medium text-iris-red-600 hover:text-iris-red-700"
        >
          <Phone className="w-3 h-3" />
          {center.phone}
        </a>
      </div>
    </motion.div>
  );
}

export default function ServiceCenters() {
  const [centers, setCenters] = useState<ServiceCenter[]>([]);
  const [filtered, setFiltered] = useState<ServiceCenter[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selected, setSelected] = useState<ServiceCenter | null>(null);
  const [mapCenter, setMapCenter] = useState<[number, number]>([28.0, 2.5]);
  const [mapZoom, setMapZoom] = useState(5);

  useEffect(() => {
    getServiceCenters().then((data) => {
      setCenters(data);
      setFiltered(data);
    });
  }, []);

  const handleSearch = useCallback(
    async (q: string) => {
      setSearchQuery(q);
      if (!q.trim()) {
        setFiltered(centers);
      } else {
        const results = await searchServiceCenters(q);
        setFiltered(results);
      }
    },
    [centers]
  );

  const handleSelect = (center: ServiceCenter) => {
    setSelected(center);
    setMapCenter([center.latitude, center.longitude]);
    setMapZoom(14);
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-iris-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-100">
          <div className="page-container py-10">
            <SectionHeader
              title="Centres SAV"
              subtitle="Trouvez le centre de service IRIS agréé le plus proche de chez vous."
              badge="Service Centers"
              className="mb-6"
            />
          </div>
        </div>

        <div className="page-container py-6">
          <div className="flex flex-col lg:flex-row gap-5" style={{ height: 'calc(100vh - 280px)', minHeight: '600px' }}>
            {/* Sidebar */}
            <div className="lg:w-80 xl:w-96 flex flex-col gap-3 overflow-hidden">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher par wilaya ou ville..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="iris-input pl-10 text-sm"
                />
              </div>

              <p className="text-xs text-gray-400 px-1">
                {filtered.length} centre{filtered.length !== 1 ? 's' : ''} trouvé{filtered.length !== 1 ? 's' : ''}
              </p>

              {/* List */}
              <div className="flex-1 overflow-y-auto space-y-2 pr-1">
                <AnimatePresence>
                  {filtered.length === 0 ? (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center text-gray-400 text-sm py-8"
                    >
                      Aucun centre trouvé.
                    </motion.p>
                  ) : (
                    filtered.map((center) => (
                      <ServiceCenterCard
                        key={center.id}
                        center={center}
                        isSelected={selected?.id === center.id}
                        onClick={() => handleSelect(center)}
                      />
                    ))
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Map + Detail Panel */}
            <div className="flex-1 flex flex-col gap-4 min-h-[400px]">
              <div className="flex-1 rounded-2xl overflow-hidden shadow-card border border-gray-100">
                <MapContainer
                  center={mapCenter}
                  zoom={mapZoom}
                  style={{ width: '100%', height: '100%' }}
                  zoomControl={true}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <MapController center={mapCenter} zoom={mapZoom} />
                  {filtered.map((center) => (
                    <Marker
                      key={center.id}
                      position={[center.latitude, center.longitude]}
                      icon={irisMarkerIcon}
                      eventHandlers={{ click: () => handleSelect(center) }}
                    >
                      <Popup>
                        <div className="min-w-[200px]">
                          <p className="font-bold text-gray-900 mb-1 text-sm">{center.name}</p>
                          <p className="text-xs text-gray-500 mb-2">{center.address}</p>
                          <div className="flex gap-2">
                            <a
                              href={`tel:${center.phone}`}
                              className="flex-1 text-center bg-iris-red-500 text-white text-xs py-1.5 rounded-lg font-medium hover:bg-iris-red-600"
                            >
                              Appeler
                            </a>
                            <a
                              href={center.googleMapsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1 text-center bg-gray-100 text-gray-700 text-xs py-1.5 rounded-lg font-medium hover:bg-gray-200"
                            >
                              Itinéraire
                            </a>
                          </div>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MapContainer>
              </div>

              {/* Selected center detail */}
              <AnimatePresence>
                {selected && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    className="bg-white rounded-2xl shadow-card border border-gray-100 p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-gray-900">{selected.name}</h3>
                          {selected.isAuthorized && (
                            <span className="flex items-center gap-1 text-[10px] font-semibold text-green-700 bg-green-100 px-2 py-0.5 rounded-full">
                              <CheckCircle className="w-2.5 h-2.5" />
                              Agréé IRIS
                            </span>
                          )}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm mt-3">
                          <div className="flex items-start gap-2">
                            <MapPin className="w-4 h-4 text-iris-red-400 mt-0.5 shrink-0" />
                            <span className="text-gray-600 text-xs">{selected.address}</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <Clock className="w-4 h-4 text-iris-red-400 mt-0.5 shrink-0" />
                            <div>
                              <p className="text-xs text-gray-600">{selected.workingHours}</p>
                              <p className="text-xs text-gray-400">{selected.workingDays}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <Phone className="w-4 h-4 text-iris-red-400 mt-0.5 shrink-0" />
                            <a
                              href={`tel:${selected.phone}`}
                              className="text-xs text-iris-red-600 hover:underline font-medium"
                            >
                              {selected.phone}
                            </a>
                          </div>
                        </div>
                        {selected.services.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {selected.services.map((s) => (
                              <span key={s} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                                {s}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-col gap-2 shrink-0">
                        <a
                          href={`tel:${selected.phone}`}
                          className="flex items-center gap-1.5 iris-btn-primary text-xs py-2 px-3"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          Appeler
                        </a>
                        <a
                          href={selected.googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 iris-btn-outline text-xs py-2 px-3"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Google Maps
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
