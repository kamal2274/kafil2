// server.js
const http = require("http");

const PORT = 8000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end("<h1>Simple Web App running inside Docker — Hello ❤️</h1>");
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

