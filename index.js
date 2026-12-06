require("dotenv").config();
const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.get("/twitter", (req, res) => {
  res.send("Twitter Page");
});

app.get("/login", (req, res) => {
  res.send("<h1>Login Page</h1>");
});

app.listen(process.env.PORT, (req, res) => {
    console.log(`Server is running on port`);
//   res.send(`Server is running on port ${port}`);
});
