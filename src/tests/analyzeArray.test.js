import { analyzeArr } from "../analyzeArray";

const desiredObj = {
        average: 4,
        min: 1,
        max: 8,
        length: 6
    }

test("Tests if the returned obj is correct", () => {
    expect(analyzeArr([1,8,3,4,2,6])).toMatchObject(desiredObj);
})