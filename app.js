const express = require("express");
const app = express();

const categoryRouter = require("./routes/categoryRoute");

app.use(categoryRouter);

module.exports = app;
