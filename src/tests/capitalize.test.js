import { capitalize } from "../index.js";

test('Checks if the first char is uppercase', () => {
    expect(capitalize("this is a test")).toBe("This is a test");
    expect(capitalize("this is just another test")).toBe("This is just another test");
    expect(capitalize("This is a catch!")).toBe("This is a catch!");
});