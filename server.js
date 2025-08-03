console.log("Web Serverni boshlash");

const express = require("express");
const http = require("http");

const app = express();

// Middleware
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// View engine
app.set("views", "views");
app.set("view engine", "ejs");

// Routing
app.get("/", function (req, res) {
  res.end(`<h1>HELLO WORLD by Jamshid</h1>`);
});

app.get("/hello", function (req, res) {
  res.end(`<h1>You are hero</h1>`);
});
// HTTP server yaratish
const server = http.createServer(app);
const PORT = 3001;

server.listen(PORT, function () {
  console.log(`The server is running successfully on port: ${PORT}`);
});
