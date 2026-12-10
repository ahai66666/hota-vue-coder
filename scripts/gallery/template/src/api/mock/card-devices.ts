const locations = ["台北机房", "新竹机房", "高雄机房"];
const statuses = ["在线", "维护中", "离线"];
const types = ["网关", "交换机", "传感器"];

export const cardDeviceFixtures = Array.from({ length: 30 }, (_, index) => {
  const id = index + 1;
  const serial = String(id).padStart(2, "0");
  const type = types[index % types.length];
  return {
    id, type, name: type + " " + serial, code: "DEV-" + serial,
    location: locations[Math.floor(index / 3) % locations.length],
    status: statuses[(index + Math.floor(index / 9)) % statuses.length],
    remark: "",
    group: "",
    address: "192.168.10." + (100 + id),
  };
});
