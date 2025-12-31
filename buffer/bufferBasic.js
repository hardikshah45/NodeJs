const { Buffer } = require("buffer");

// const buf = Buffer.alloc(4);

// console.log(buf);

// const buf = Buffer.from("Hello Himani");
// console.log(buf);
// console.log(buf.toString());

// const buf = Buffer.alloc(10);
// buf.write("Hello");

// console.log(buf.toString("utf-8", 0, 3));

const buf1 = Buffer.from("Hello");

const buf2 = Buffer.from(" Himani");

const merged = Buffer.concat([buf1, buf2]);

console.log(merged.length);
