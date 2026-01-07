const ExpressError = require("./expressError");

function parseNums(nums) {
  if (!nums) {
    throw new ExpressError("nums are required", 400);
  }

  const values = nums.split(",").map(n => {
    const num = Number(n);
    if (Number.isNaN(num)) {
      throw new ExpressError(`${n} is not a number`, 400);
    }
    return num;
  });

  return values;
}

function findMean(nums) {
  return nums.reduce((acc, cur) => acc + cur, 0) / nums.length;
}

function findMedian(nums) {
  const sorted = [...nums].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);

  return sorted.length % 2 === 0
    ? (sorted[mid - 1] + sorted[mid]) / 2
    : sorted[mid];
}

function findMode(nums) {
  const counts = {};
  let max = 0;
  let result;

  for (let n of nums) {
    counts[n] = (counts[n] || 0) + 1;
    if (counts[n] > max) {
      max = counts[n];
      result = n;
    }
  }

  return result;
}

module.exports = {
  parseNums,
  findMean,
  findMedian,
  findMode,
};
