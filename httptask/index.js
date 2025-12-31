const http = require("node:http");
const fs = require("node:fs");

const server = http.createServer((req, res) => {
  const method = req.method;
  const path = req.url;

  const log = `\n[${Date.now()}]: ${method} ${path}`;
  fs.appendFileSync("log.txt", log, "utf-8");

  switch (method) {
    case "GET": {
      switch (path) {
        case "/":
          res.writeHead(200).end("Hello from the server");
          break;
        case "/contact-us":
          res
            .writeHead(200)
            .end("Sure. Email: hsshah45@gmail.com and Phone: 1234567890");
          break;
        case "/tweet":
          res.writeHead(200).end("tweet1\ntweet2");
          break;
        default:
          res.writeHead(404).end("Not Found");
      }
      break;
    }

    case "POST": {
      switch (path) {
        case "/tweet":
          res.writeHead(201).end("Your tweet was created");
          break;
        default:
          res.writeHead(404).end("Not Found");
      }
      break;
    }

    default:
      res.writeHead(405).end("Method Not Allowed");
  }
});

server.listen(8000, () => {
  console.log(`Server is running on PORT: 8000`);
});
