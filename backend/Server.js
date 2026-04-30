const express = require("express");
const cors = require("cors");
const app = express();
const { connectDb } = require("./src/config/db");
const router = require("./src/routes/Routes");
require("dotenv").config();
connectDb();
// this is used to allow request from the frontend
app.use(cors({ origin: "http://localhost:5173" }));
console.log("frontend is sucesfully connectd------------------->");

// this is used fro other middleware
app.use(express.json());
// this is other routes
app.use("/api", router);
app.get("/", (req, res) => {
  res.send("Server is running properly");
});
const port = process.env.port;
app.listen(port, (err) => {
  if (err) throw err;
  console.log(`the server is running on the port ${port}------------> 4`);
});
