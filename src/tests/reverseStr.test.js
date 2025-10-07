import { reverseStr } from '../index.js';

test("Reverse a string", () => {
    expect(reverseStr("abc")).toBe("cba");
    expect(reverseStr("a bc")).toBe("cb a");
})

