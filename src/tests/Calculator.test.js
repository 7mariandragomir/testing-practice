import { Calculator } from "../index.js";

test("That math functions inside obj work", () => {
    expect(Calculator.add(1,2)).toBe(3);
    expect(Calculator.multiply(2,2)).toBe(4);
    expect(Calculator.substract(5,2)).toBe(3);
    expect(Calculator.division(9, 3)).toBe(3);
});