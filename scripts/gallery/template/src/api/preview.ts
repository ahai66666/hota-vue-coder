import { cardDeviceFixtures } from "./mock/card-devices.ts";
import { records, overviewDevices } from "./mock/records.ts";
export const sampleRecords = records;
export function filterRecords(keyword: string) {
  const search = keyword.trim().toLowerCase();
  return records.filter(row => [row.name,row.location,row.status].some(value => value.toLowerCase().includes(search)));
}

export function getCardDevices() {
  return cardDeviceFixtures.map(row => ({ ...row }));
}


export function getOverviewDevices() {
  return overviewDevices;
}
