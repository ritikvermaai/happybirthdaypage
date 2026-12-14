const http = require("http");
const fs = require("fs");
const path = require("path");

const port = process.env.PORT || 3000;
const htmlPath = path.join(__dirname, "smoke.html");

const server = http.createServer((request, response) => {
  fs.readFile(htmlPath, (error, content) => {
    if (error) {
      response.writeHead(500, { "Content-Type": "text/plain" });
      response.end("Could not load index.html");
      return;
    }

    response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    response.end(content);
  });
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Server listening on port ${port}`);
});