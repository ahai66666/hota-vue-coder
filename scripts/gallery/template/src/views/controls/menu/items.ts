export const items = [
      { id: "devices", label: "设备管理", icon: "server", children: [
        { id: "inventory", label: "设备资源", children: [
          { id: "设备列表", label: "设备列表" }, { id: "设备分组", label: "设备分组" },
        ] },
        { id: "设备告警", label: "设备告警" },
      ] },
      { id: "reports", label: "运维报表", icon: "file-chart-column", children: [{ id: "运行报告", label: "运行报告" }] },
      { id: "系统设置", label: "系统设置", icon: "settings" },
    ];
