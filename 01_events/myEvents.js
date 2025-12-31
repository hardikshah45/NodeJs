const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

eventEmitter.on("greet", (username) => {
  console.log(`Hello and welcome ${username} to events in node js`);
});

eventEmitter.once("pushNotify", () => {
  console.log("This event will run only once.");
});

//Emit the event
eventEmitter.emit("greet", "Hardik");
