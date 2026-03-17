require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const coursesRouter = require("./router/courses.routes");
const usersRouter = require("./router/users.routes");
const cors = require("cors");
const Path = require("path");

const app = express();
mongoose.connect(process.env.Url).then(() => {
  console.log("connect");
});

app.use("/uploads", express.static(Path.join(__dirname, "uploads")));
app.use(cors());
app.use(express.json());
app.use("/api/courses", coursesRouter);
app.use("/api/users", usersRouter);

app.listen(process.env.Port, () => {
  console.log("listening on port 5000");
});
