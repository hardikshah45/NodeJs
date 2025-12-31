const http = require("node:http");

const server = http.createServer((req, res) => {
  console.log(`Incoming request at [${Date.now()}]`);

  switch (req.url) {
    case "/":
      res.writeHead(200);
      return res.end("Homepage");
    case "/contact-us":
      res.writeHead(200);
      return res.end(`Contact me at hsshah45@gmail.com`);
    case "/about":
      res.writeHead(200);
      return res.end(`You want to know about me`);
    default:
      res.writeHead(404);
      res.end("You are lost");
  }
});

server.listen(8000, () => {
  console.log(`Http server is up and running on PORT: 8000`);
});
