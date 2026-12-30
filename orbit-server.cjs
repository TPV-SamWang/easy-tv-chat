const http = require("http");
const fs   = require("fs");

const FILE = "D:\\Workspace\\orbit-tv.html";
const PORT = 3000;

console.log("啟動中...");
console.log("讀取：" + FILE);

http.createServer(function(req, res) {
  fs.readFile(FILE, function(err, data) {
    if (err) {
      console.error("錯誤：" + err.message);
      res.writeHead(404);
      res.end("Error: " + err.message);
      return;
    }
    console.log("送出 OK");
    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store, no-cache, must-revalidate",
      "Pragma": "no-cache"
    });
    res.end(data);
  });
}).listen(PORT, "127.0.0.1", function() {
  console.log("伺服器已啟動：http://localhost:" + PORT);
});
