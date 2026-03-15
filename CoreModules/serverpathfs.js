const path = require("path");
const fs = require("fs");
const http = require("http");

const filePath = path.join(__dirname, "contact.html");

/* =========================
         FILE STATS
      ========================= */
fs.stat(filePath, (err, stats) => {
  if (err) throw err;
  console.log("\nFile Stats:", stats);

  /* =========================
           RENAME FILE
        ========================= */
  const newPath = path.join(__dirname, "renamed.txt");
  fs.rename(filePath, newPath, (err) => {
    if (err) throw err;
    console.log("File renamed");

    /* =========================
             CHECK FILE EXISTS
          ========================= */
    console.log("File exists:", fs.existsSync(newPath));

    /* =========================
             READ DIRECTORY
          ========================= */
    fs.readdir(__dirname, (err, files) => {
      if (err) throw err;
      console.log("\nDirectory Files:", files);

      /* =========================
               DELETE FILE
            ========================= */
      // fs.unlink(newPath, (err) => {
      //   if (err) throw err;
      //   console.log("File deleted");
      //   console.log("\n===== DONE =====");
      // });
    });
  });
});

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end("<h2>Server is running</h2>");
});

const PORT = 5001;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
