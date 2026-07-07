import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import TopBar from './components/layout/TopBar';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import ProductSupport from './pages/ProductSupport';
import Downloads from './pages/Downloads';
import RepairRequest from './pages/RepairRequest';
import RepairTracking from './pages/RepairTracking';
import ServiceCenters from './pages/ServiceCenters';
import Contact from './pages/Contact';

function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/support" element={<ProductSupport />} />
        <Route path="/repair" element={<RepairRequest />} />
        <Route path="/track" element={<RepairTracking />} />
        <Route path="/centers" element={<ServiceCenters />} />
        <Route path="/downloads" element={<Downloads />} />
        <Route path="/contact" element={<Contact />} />
        {/* Catch-all */}
        <Route path="*" element={<Home />} />
      </Routes>
    </AnimatePresence>
  );
}

function AppLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <TopBar />
      <Header />
      <main className="flex-1">
        <AppRoutes />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </AppProvider>
  );
}
