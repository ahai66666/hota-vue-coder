export const records = Array.from({length:26},(_,i) => ({
  id:i+1,
  name:(i%2 ? "交换机 " : "网关 ") + String(i+1).padStart(2,"0"),
  location:["台北机房","新竹机房","高雄机房"][i%3],
  status:["在线","维护中","离线"][i%3],
}));
