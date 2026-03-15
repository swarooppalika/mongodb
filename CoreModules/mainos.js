const os = require("os");

console.log("===== OS BASIC INFO =====");
console.log("Platform:", os.platform());
console.log(os.hostname);
console.log("Type:", os.type());
console.log("Release:", os.release());
console.log("Architecture:", os.arch());
console.log("Version:", os.version());

console.log("\n===== CPU INFO =====");
console.log("CPU Cores:", os.cpus().length);
console.log("CPU Details:", os.cpus()[0]); // first core info

console.log("\n===== LOAD & UPTIME =====");
console.log("Load Average:", os.loadavg());
console.log("System Uptime (seconds):", os.uptime());

console.log("\n===== MEMORY INFO =====");
console.log("Total Memory:", os.totalmem());
console.log("Free Memory:", os.freemem());

console.log("\n===== USER INFO =====");
console.log("Home Directory:", os.homedir());
console.log("User Info:", os.userInfo());

console.log("\n===== NETWORK INFO =====");
console.log("Network Interfaces:", os.networkInterfaces());

console.log("\n===== OS CONSTANTS =====");
console.log("Signals:", os.constants.signals);
console.log("Errors:", os.constants.errno);

console.log("\n===== TEMP & EOL =====");
console.log("Temp Directory:", os.tmpdir());
console.log("End Of Line symbol:", JSON.stringify(os.EOL));

console.log("\n===== PROCESS PRIORITY =====");
console.log("Current Priority:", os.getPriority());
os.setPriority(os.getPriority()); // no change, just demo
console.log("Priority After Set:", os.getPriority());

console.log("\n===== PARALLELISM =====");
console.log("Available CPU Threads:", os.availableParallelism());

console.log("\n===== DONE =====");

// platform(), type(), release(), arch(), version()
// cpus(), loadavg(), uptime()
// totalmem(), freemem()
// homedir(), userInfo()
// networkInterfaces()
// constants
// EOL, tmpdir()
// getPriority(), setPriority()
// availableParallelism()
