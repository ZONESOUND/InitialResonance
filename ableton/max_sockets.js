// max_sockets.js
const Max      = require("max-api");
const ioClient = require("socket.io-client");

// 換成你在 Zeabur 綁定的子網域
const SOCKET_URL = "https://initialresonance.zeabur.app";

Max.post(`Connecting to ${SOCKET_URL} …`);
const socket = ioClient(SOCKET_URL, {
  transports: ["websocket"],
  reconnectionAttempts: 5,
  reconnectionDelay: 2000
});

// 連線成功
socket.on("connect", () => {
  Max.post("✅ Connected to Zeabur Socket.io");
});

// 只取出第一個 args 裡的 value 並直接 outlet
socket.on("osc", (data) => {
  // 假設 data.args = [ { value: 5 }, ... ]
  const val = data.args?.[0]?.value;
  if (typeof val === "number") {
    Max.post(`osc value: ${val}`);  // Max Console 印出
    Max.outlet(val);                // outlet 直接送「5」
  } else {
    Max.post(`Unexpected OSC data: ${JSON.stringify(data)}`);
  }
});
