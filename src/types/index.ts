// ─── Product Types ─────────────────────────────────────────────────────────

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductManual {
  title: string;
  language: string;
  fileSize: string;
  url: string;
}

export interface ProductFirmware {
  version: string;
  releaseDate: string;
  fileSize: string;
  changelog: string;
  url: string;
}

export interface ProductWarranty {
  duration: string;
  coverage: string;
  exclusions: string[];
  conditions: string[];
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface Product {
  id: string;
  model: string;
  name: string;
  category: ProductCategory;
  brand: string;
  image: string;
  thumbnails?: string[];
  description: string;
  specifications: ProductSpec[];
  manuals: ProductManual[];
  firmware: ProductFirmware[];
  warranty: ProductWarranty;
  faqs: FAQ[];
  tags: string[];
  releaseYear: number;
}

export type ProductCategory =
  | 'TV'
  | 'Smartphone'
  | 'Tablet'
  | 'Laptop'
  | 'Refrigerator'
  | 'Washing Machine'
  | 'Air Conditioner'
  | 'Other';

// ─── Repair Types ────────────────────────────────────────────────────────────

export type RepairStatus =
  | 'received'
  | 'diagnosis'
  | 'in_progress'
  | 'ready'
  | 'delivered';

export interface RepairTimelineStep {
  status: RepairStatus;
  label: string;
  description: string;
  date: string | null;
  completed: boolean;
  active: boolean;
}

export interface RepairTracking {
  id: string;
  customerName: string;
  productModel: string;
  productCategory: ProductCategory;
  serialNumber: string;
  currentStatus: RepairStatus;
  estimatedDate: string;
  serviceCenter: string;
  technician?: string;
  timeline: RepairTimelineStep[];
  notes?: string;
}

export interface RepairRequestForm {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  wilayaCode: string;
  productModel: string;
  serialNumber: string;
  purchaseDate: string;
  problemDescription: string;
  problemCategory: string;
  serviceCenter?: string;
}

// ─── Service Center Types ─────────────────────────────────────────────────────

export interface ServiceCenter {
  id: string;
  name: string;
  wilayaCode: string;
  wilayaName: string;
  address: string;
  phone: string;
  email?: string;
  workingHours: string;
  workingDays: string;
  latitude: number;
  longitude: number;
  googleMapsUrl: string;
  services: string[];
  isAuthorized: boolean;
}

export interface Wilaya {
  code: string;
  name: string;
  nameAr: string;
  nameFr: string;
  region: string;
}

// ─── Download Types ───────────────────────────────────────────────────────────

export type DownloadCategory = 'manual' | 'firmware' | 'driver' | 'warranty' | 'certificate';

export interface Download {
  id: string;
  title: string;
  description: string;
  category: DownloadCategory;
  productModel: string;
  productName: string;
  language?: string;
  version?: string;
  fileSize: string;
  fileType: string;
  downloadUrl: string;
  releaseDate: string;
  downloadCount: number;
}

// ─── News Types ───────────────────────────────────────────────────────────────

export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  date: string;
  readTime: number;
}

// ─── i18n Types ───────────────────────────────────────────────────────────────

export type Language = 'en' | 'fr' | 'ar';

export interface Translations {
  // Navigation
  nav: {
    home: string;
    support: string;
    track: string;
    centers: string;
    downloads: string;
    contact: string;
  };
  // Topbar
  topbar: {
    callUs: string;
    hours: string;
    email: string;
  };
  // Common
  common: {
    search: string;
    searchPlaceholder: string;
    viewAll: string;
    download: string;
    learnMore: string;
    submit: string;
    cancel: string;
    back: string;
    next: string;
    loading: string;
    noResults: string;
    required: string;
    optional: string;
    close: string;
    call: string;
    directions: string;
  };
  // Home
  home: {
    heroTitle: string;
    heroSubtitle: string;
    heroSearchLabel: string;
    quickServicesTitle: string;
    newsTitle: string;
    warrantyTitle: string;
    callCentreTitle: string;
    callCentreSubtitle: string;
  };
  // Product Support
  support: {
    title: string;
    subtitle: string;
    tabs: {
      specs: string;
      manuals: string;
      firmware: string;
      faq: string;
      warranty: string;
    };
    requestRepair: string;
  };
  // Repair Request
  repair: {
    title: string;
    subtitle: string;
    steps: {
      contact: string;
      product: string;
      problem: string;
    };
    fields: {
      firstName: string;
      lastName: string;
      phone: string;
      email: string;
      wilaya: string;
      productModel: string;
      serialNumber: string;
      purchaseDate: string;
      problemDescription: string;
      problemCategory: string;
    };
    success: {
      title: string;
      subtitle: string;
      repairId: string;
    };
  };
  // Tracking
  tracking: {
    title: string;
    subtitle: string;
    enterRepairId: string;
    trackButton: string;
    notFound: string;
    statuses: {
      received: string;
      diagnosis: string;
      in_progress: string;
      ready: string;
      delivered: string;
    };
  };
  // Service Centers
  centers: {
    title: string;
    subtitle: string;
    searchWilaya: string;
    workingHours: string;
    address: string;
    call: string;
    directions: string;
    noResults: string;
  };
  // Downloads
  downloads: {
    title: string;
    subtitle: string;
    categories: {
      all: string;
      manual: string;
      firmware: string;
      driver: string;
      warranty: string;
    };
  };
  // Contact
  contact: {
    title: string;
    subtitle: string;
    callCentre: string;
    emailSupport: string;
    supportHours: string;
    address: string;
    sendMessage: string;
    fields: {
      name: string;
      email: string;
      subject: string;
      message: string;
    };
  };
}

// ─── App Context Types ─────────────────────────────────────────────────────────

export interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  isRTL: boolean;
}
