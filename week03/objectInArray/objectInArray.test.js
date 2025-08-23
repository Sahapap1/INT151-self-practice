const { products, findProductById, getTotalPrice } = require("./objectInArray")

describe("findProductById()", () => {
  test("should return product with id = 2", () => {
    expect(findProductById(2)).toEqual({ id: 2, name: "Mouse", price: 600 });
  });

  test("should return error message for invalid id (0)", () => {
    expect(findProductById(0)).toBe("Invalid parameter id must be positive integer");
  });

  test("should return undefined for non-existing id", () => {
    expect(findProductById(999)).toBeUndefined();
  });
});

describe("getTotalPrice()", () => {
  test("should return total price of all products", () => {
    expect(getTotalPrice(products)).toBe(9800); // 1200+600+4500+1500+2000
  });

  test("should return error message if array is empty", () => {
    expect(getTotalPrice([])).toBe("There is nothing in Array");
  });

 
});