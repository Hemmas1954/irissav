import centersData from '../data/serviceCenters.json';
import type { ServiceCenter } from '../types';

const centers = centersData as ServiceCenter[];

// Future: GET /api/service-centers?wilaya=:code → Sage X3 / internal DB
export async function getServiceCenters(wilayaCode?: string): Promise<ServiceCenter[]> {
  await delay(200);
  if (!wilayaCode) return centers;
  return centers.filter((c) => c.wilayaCode === wilayaCode);
}

export async function searchServiceCenters(query: string): Promise<ServiceCenter[]> {
  await delay(200);
  if (!query.trim()) return centers;
  const q = query.toLowerCase().trim();
  return centers.filter(
    (c) =>
      c.wilayaName.toLowerCase().includes(q) ||
      c.name.toLowerCase().includes(q) ||
      c.address.toLowerCase().includes(q)
  );
}

export async function getServiceCenterById(id: string): Promise<ServiceCenter | null> {
  await delay(100);
  return centers.find((c) => c.id === id) ?? null;
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
