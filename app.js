const express = require("express");
const ExpressError = require("./expressError");
const {
  parseNums,
  findMean,
  findMedian,
  findMode,
} = require("./helpers");

const app = express();

app.get("/mean", (req, res, next) => {
  try {
    const nums = parseNums(req.query.nums);
    return res.json({ operation: "mean", value: findMean(nums) });
  } catch (err) {
    return next(err);
  }
});

app.get("/median", (req, res, next) => {
  try {
    const nums = parseNums(req.query.nums);
    return res.json({ operation: "median", value: findMedian(nums) });
  } catch (err) {
    return next(err);
  }
});

app.get("/mode", (req, res, next) => {
  try {
    const nums = parseNums(req.query.nums);
    return res.json({ operation: "mode", value: findMode(nums) });
  } catch (err) {
    return next(err);
  }
});

// 404 handler
app.use((req, res, next) => {
  return next(new ExpressError("Not Found", 404));
});

// error handler
app.use((err, req, res, next) => {
  return res.status(err.status || 500).json({
    error: {
      message: err.message,
      status: err.status || 500,
    },
  });
});

module.exports = app;
