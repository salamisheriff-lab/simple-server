const express = require("express");

const app = express();
const PORT = 3000;

app.get("/home", (req, res) => {
  res.send("Welcome to the home page");
});

app.get("/contact-us", (req, res) => {
  res.send("Contact us");
});

app.get("/about", (req, res) => {
  res.send("about us");
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});