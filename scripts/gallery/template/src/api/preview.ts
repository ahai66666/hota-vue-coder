import { cardDeviceFixtures } from "./mock/card-devices.ts";
import { records, overviewDevices } from "./mock/records.ts";
export const sampleRecords = records;
export const deviceStatusTabs = [
  { id: "all", label: "全部设备", records },
  ...[
    { id: "online", label: "在线设备", status: "在线" },
    { id: "maintenance", label: "维护中设备", status: "维护中" },
    { id: "offline", label: "离线设备", status: "离线" },
  ].map(({ id, label, status }) => ({
    id,
    label,
    records: records.filter(row => row.status === status),
  })),
];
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
