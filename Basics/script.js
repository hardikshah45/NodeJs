const { error } = require("console");
const fs = require("fs");

console.log("Start of Script");

// [Sync] => Blocking Operations
// const content = fs.readFileSync("notes.txt", "utf-8");

// console.log(content);

// [Async] => Non Blocking
fs.readFile("notes.txt", "utf-8", function (error, data) {
  if (error) console.log(error);
  else console.log("Got Content", data);
});

console.log("End of Script");
