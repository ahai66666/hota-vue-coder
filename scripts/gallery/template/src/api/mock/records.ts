export const records = Array.from({length:26},(_,i) => ({
  id:i+1,
  name:(i%2 ? "交换机 " : "网关 ") + String(i+1).padStart(2,"0"),
  location:["台北机房","新竹机房","高雄机房"][i%3],
  status:["在线","维护中","离线"][i%3],
}));

export const overviewDevices = [
  { id: "core-01", name: "核心交换机 01", address: "192.168.1.10" },
  { id: "core-02", name: "核心交换机 02", address: "192.168.1.11" },
].map(device => ({
  ...device, location: "台北机房", owner: "网络运维组", version: "V2.1.0",
  status: "在线", description: "部署于台北机房，负责核心网络接入。",
}));
