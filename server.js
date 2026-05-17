let http = require("http");
let dt = require("./myfirstmodule");

http
  .createServer(function (req, res) {
    res.writeHead(200, { "Content-Type": "text/html; charset=UTF-8" });
    res.write("<p>Time: " + dt.myDateTime() + "</p>");
    res.end("<h1>Hello Server!</h1>");
  })
  .listen(8080);
