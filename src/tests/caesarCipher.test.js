import { caesar } from "../caesarCipher";

test("If the caesar fn shifts characters", () => {
    expect(caesar("abc", 2)).toBe("cde");
    expect(caesar("xyz", 3)).toBe("abc");
    expect(caesar("HeLLo!", 3)).toBe("KhOOr!");
});