const http = require("http");

const PORT = 3000;
const SERVER_ID = process.env.SERVER_ID || "server1";

const server = http.createServer((req, res) => {
  const response = {
    server: SERVER_ID,
    message: `Servidor: ${SERVER_ID}`,
    timestamp: new Date().toISOString(),
    url: req.url,
    method: req.method,
  };

  res.writeHead(200, { "Content-Type": "application/json" });
  setTimeout(() => {
    res.end(JSON.stringify(response, null, 2));
  }, 4000);
});

server.listen(PORT, () => {
  console.log(`${SERVER_ID} running on port ${PORT}`);
});
