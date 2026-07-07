import trackingData from '../data/repairTracking.json';
import type { RepairTracking, RepairRequestForm } from '../types';

const repairRecords = trackingData as RepairTracking[];

// In-memory store for session-submitted repairs
const sessionRepairs: RepairTracking[] = [];

// Future: POST /api/repairs → Sage X3 Repair Order creation
export async function submitRepairRequest(data: RepairRequestForm): Promise<string> {
  await delay(800); // Simulate network call
  const id = generateRepairId();
  const newRepair: RepairTracking = {
    id,
    customerName: `${data.firstName} ${data.lastName}`,
    productModel: data.productModel,
    productCategory: 'TV',
    serialNumber: data.serialNumber,
    currentStatus: 'received',
    estimatedDate: getEstimatedDate(7),
    serviceCenter: 'Centre SAV IRIS – En attente d\'affectation',
    timeline: [
      {
        status: 'received',
        label: 'Réception',
        description: 'Demande reçue. Un technicien vous contactera sous 24h.',
        date: new Date().toISOString().split('T')[0],
        completed: false,
        active: true,
      },
      {
        status: 'diagnosis',
        label: 'Diagnostic',
        description: 'En attente.',
        date: null,
        completed: false,
        active: false,
      },
      {
        status: 'in_progress',
        label: 'Réparation en cours',
        description: 'En attente.',
        date: null,
        completed: false,
        active: false,
      },
      {
        status: 'ready',
        label: 'Prêt pour retrait',
        description: 'En attente.',
        date: null,
        completed: false,
        active: false,
      },
      {
        status: 'delivered',
        label: 'Livré',
        description: 'En attente.',
        date: null,
        completed: false,
        active: false,
      },
    ],
  };
  sessionRepairs.push(newRepair);
  return id;
}

// Future: GET /api/repairs/:id → Sage X3 Repair Order status
export async function trackRepair(id: string): Promise<RepairTracking | null> {
  await delay(400);
  const normalizedId = id.trim().toUpperCase();
  const found =
    repairRecords.find((r) => r.id.toUpperCase() === normalizedId) ||
    sessionRepairs.find((r) => r.id.toUpperCase() === normalizedId);
  return found ?? null;
}

function generateRepairId(): string {
  const year = new Date().getFullYear();
  const num = Math.floor(1000 + Math.random() * 9000);
  return `REP-${year}-${num}`;
}

function getEstimatedDate(daysFromNow: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  return d.toISOString().split('T')[0];
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
