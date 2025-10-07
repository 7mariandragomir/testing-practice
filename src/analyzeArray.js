
import { Calculator } from "./index.js";

export function analyzeArr(arr) {

    return {
        average: Calculator.average(arr),
        min: Math.min(...arr),
        max: Math.max(...arr),
        length: arr.length
    }
};