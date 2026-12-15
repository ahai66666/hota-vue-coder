import { reactive } from "vue";

export const tableActions = [
  { id: "details", label: "查看详情", icon: "file-text" },
  { id: "location", label: "查看区域", icon: "map-pin" },
  { id: "status", label: "查看状态", icon: "activity" },
  { id: "id", label: "查看编号", icon: "hash" },
];

export function useTableActionPreview() {
  const tableActionDialog = reactive({ open: false, title: "", message: "" });
  function showTableAction(row: { id: number; name: string; location: string; status: string }, action: string) {
    const messages: Record<string, string> = {
      details: `区域 ${row.location} · 状态 ${row.status}`,
      location: `区域 ${row.location}`,
      status: `状态 ${row.status}`,
      id: `编号 ${row.id}`,
    };
    const message = messages[action];
    if (!message) return;
    Object.assign(tableActionDialog, { open: true, title: row.name, message });
  }
  return { tableActionDialog, showTableAction };
}
