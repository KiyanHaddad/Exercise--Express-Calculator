const { findMean, findMedian, findMode } = require("./helpers");

describe("findMean", () => {
  test("returns average", () => {
    expect(findMean([1, 3, 5, 7])).toBe(4);
  });
});

describe("findMedian", () => {
  test("odd count", () => {
    expect(findMedian([1, 3, 5])).toBe(3);
  });

  test("even count", () => {
    expect(findMedian([1, 2, 3, 4])).toBe(2.5);
  });
});

describe("findMode", () => {
  test("returns most frequent", () => {
    expect(findMode([1, 2, 2, 3])).toBe(2);
  });
});
