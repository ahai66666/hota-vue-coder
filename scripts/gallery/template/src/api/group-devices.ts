import { sampleRecords } from "./preview.ts";

const upgradeStates = [
  { label: "升级成功", tone: "success" },
  { label: "升级中", tone: "info" },
  { label: "待升级", tone: "neutral" },
  { label: "升级失败", tone: "error" },
];

const activityDate = Date.UTC(2026, 11, 8);
const memberships: Record<string, readonly number[]> = {
  "static-0-0": [4, 10, 16, 22],
  "static-0-1": [1, 7, 13, 19, 25],
  "static-1-0": [5, 8, 14, 20, 26],
  "static-2-0": [6, 9, 15, 21],
};

export const groupDeviceRecords = sampleRecords.map(row => {
  const upgrade = upgradeStates[(row.id - 1) % upgradeStates.length];
  return {
    ...row,
    staticGroupId: Object.keys(memberships).find(id => memberships[id].includes(row.id)),
    address: "192.168.1." + (10 + row.id),
    upgradeTask: undefined as string | undefined,
    upgradeStatus: upgrade.label,
    upgradeTone: upgrade.tone,
    lastActiveAt: new Date(activityDate - ((row.id * 7) % 13) * 86400000).toISOString().slice(0, 10),
  };
});

export type GroupRule = "online-switches" | "pending-upgrade" | "recently-active";

export const groupRules = [
  { id: "online-switches", label: "在线交换机" },
  { id: "pending-upgrade", label: "待升级设备" },
  { id: "recently-active", label: "最近 7 天活跃" },
] as const;

type Group = { id: string; region: string; children?: unknown[]; rule?: GroupRule };

export function devicesInGroup(records: typeof groupDeviceRecords, group: Group) {
  return records.filter(row => {
    if (group.id.startsWith("static-")) {
      if (!row.staticGroupId) return !!group.children && row.location === group.region;
      return row.staticGroupId === group.id || (!!group.children && row.staticGroupId.startsWith(group.id + "-"));
    }
    if (row.location !== group.region) return false;
    if (group.children) return true;
    switch (group.rule) {
      case "online-switches": return row.name.startsWith("交换机") && row.status === "在线";
      case "pending-upgrade": return row.upgradeStatus === "待升级";
      case "recently-active": return activityDate - Date.parse(row.lastActiveAt) <= 6 * 86400000;
      default: return false;
    }
  }).map(row => ({ ...row, onlineStatus: row.status === "离线" ? "离线" : "在线" }));
}
