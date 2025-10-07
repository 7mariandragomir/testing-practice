const caseLower = "abcdefghijklmnopqrstuvwxyz".split("");
const caseUpper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
let alphabet;

function shiftBy(n, char) {

    char.toUpperCase() === char ? alphabet = caseUpper : alphabet = caseLower;

    let idx = alphabet.indexOf(char);
    let newIdx = idx + n; 

    if (idx === -1) return char; // returns non-leters w/o changes

    if (newIdx > 25) { // shifts back to `a` if needed
        newIdx = newIdx - 26;
    };

    return alphabet[newIdx];
};

export function caesar(string, n) {
    let arr = string.split("");
    let shifted = [];

    arr.forEach((item) => {
        shifted.push(shiftBy(n, item));
    });

    return shifted.join("");
};