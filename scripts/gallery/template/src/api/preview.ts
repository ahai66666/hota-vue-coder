import { records } from "./mock/records.ts";
export const sampleRecords = records;
export function filterRecords(keyword: string) {
  const search = keyword.trim().toLowerCase();
  return records.filter(row => [row.name,row.location,row.status].some(value => value.toLowerCase().includes(search)));
}
