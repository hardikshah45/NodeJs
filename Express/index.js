const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.end("Homepage");
});

app.get("/contact-us", (req, res) => {
  res.end("You can contact me at my email address");
});

app.get("/tweet", (req, res) => {
  res.end("Here are your tweets");
});

app.post("/tweet", (req, res) => {
  res.status(201).end("Tweet created successfuly");
});

app.listen(8000, () => console.log("Your server is running on PORT: 8000"));
