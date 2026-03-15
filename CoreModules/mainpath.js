const path = require("path");

console.log("===== PATH MODULE DEMO =====");

const filePath = "/users/swar/projects/node/demo/file.txt";

/* =========================
   BASIC PATH INFO
========================= */
console.log("File Path:", filePath);
console.log("Directory Name:", path.dirname(filePath));
console.log("Base Name:", path.basename(filePath));
console.log("Base Name (no ext):", path.basename(filePath, ".txt"));
console.log("Extension:", path.extname(filePath));

/* =========================
   PATH OBJECT
========================= */
console.log("\n===== PATH PARSE =====");
const parsed = path.parse(filePath);
console.log(parsed);

/*
{
  root: '/',
  dir: '/users/swar/projects/node/demo',
  base: 'file.txt',
  ext: '.txt',
  name: 'file'
}
*/

/* =========================
   BUILD PATH
========================= */
console.log("\n===== PATH JOIN & RESOLVE =====");
const joinedPath = path.join("users", "swar", "projects", "node", "demo");
console.log("Joined Path:", joinedPath);

const resolvedPath = path.resolve("demo", "file.txt");
console.log("Resolved Path:", resolvedPath);

/* =========================
   NORMALIZE
========================= */
console.log("\n===== NORMALIZE =====");
const messyPath = "users//swar///projects/./node/../demo";
console.log("Normalized Path:", path.normalize(messyPath));

/* =========================
   CHECK ABSOLUTE
========================= */
console.log("\n===== ABSOLUTE CHECK =====");
console.log("Is Absolute:", path.isAbsolute(filePath));
console.log("Is Absolute (relative):", path.isAbsolute("demo/file.txt"));

/* =========================
   FORMAT PATH OBJECT
========================= */
console.log("\n===== FORMAT =====");
const formattedPath = path.format({
  dir: "/users/swar/projects",
  base: "app.js",
});
console.log("Formatted Path:", formattedPath);

/* =========================
   PATH SEPARATOR
========================= */
console.log("\n===== SEPARATORS =====");
console.log("Path Separator:", path.sep);
console.log("Delimiter:", path.delimiter);

console.log("\n===== DONE =====");

// dirname();
// basename();
// extname();
// parse();
// format();
// join();
// resolve();
// normalize();
// isAbsolute();
// sep;
// delimiter;
