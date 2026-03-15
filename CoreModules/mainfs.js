// const http = require("http");
// const fs = require("fs");

// // 1️⃣ WRITE FILE (create or overwrite)
// fs.writeFile("contact.html", "<h1>Contact Page</h1>", (err) => {
//   if (err) {
//     console.log("Write error:", err);
//   } else {
//     console.log("File created");
//   }
// });

// // 2️⃣ APPEND FILE (add content)
// fs.appendFile("contact.html", "<p>Welcome to Node.js</p>", (err) => {
//   if (err) {
//     console.log("Append error:", err);
//   } else {
//     console.log("Content appended");
//   }
// });

// // 3️⃣ READ FILE
// fs.readFile("contact.html", "utf8", (err, data) => {
//   if (err) {
//     console.log("Read error:", err);
//   } else {
//     console.log("File content:\n", data);
//   }
// });

// 4️⃣ DELETE FILE (optional – comment if not needed)
// fs.unlink("contact.html", (err) => {
//   if (err) {
//     console.log("Delete error:", err);
//   } else {
//     console.log("File deleted");
//   }
// });

const fs = require("fs");

fs.writeFile("contact.html", "<h1>Contact Page</h1>", (err) => {
  if (err) return console.log(err);

  console.log("File created");

  fs.appendFile("contact.html", "<p>Welcome to Node.js</p>", (err) => {
    if (err) return console.log(err);

    console.log("Content appended");

    fs.readFile("contact.html", "utf8", (err, data) => {
      if (err) return console.log(err);

      console.log("File content:\n", data);
    });
  });
});

//New way

// const fs = require("fs").promises;

// async function fileOperations() {
//   try {

//     // 1️⃣ WRITE FILE
//     await fs.writeFile("contact.html", "<h1>Contact Page</h1>");
//     console.log("File created");

//     // 2️⃣ APPEND FILE
//     await fs.appendFile("contact.html", "<p>Welcome to Node.js</p>");
//     console.log("Content appended");

//     // 3️⃣ READ FILE
//     const data = await fs.readFile("contact.html", "utf8");
//     console.log("File content:\n", data);

//     // 4️⃣ DELETE FILE (optional)
//     // await fs.unlink("contact.html");
//     // console.log("File deleted");

//   } catch (err) {
//     console.log("Error:", err);
//   }
// }

// fileOperations();
