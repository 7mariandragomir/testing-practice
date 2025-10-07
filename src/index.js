
export function capitalize(string) {
    let arr = string.split("");
    arr[0] = arr[0].toUpperCase();
    string = arr.join("");
    return string;
};

export function reverseStr(string) {
    let arr = string.split("");
    arr = arr.reverse();
    string = arr.join("");
    return string;
};

export const Calculator = {
    add: function(a,b) {
        return a + b;
    }, 

    substract: function (a,b) {
        return a - b;
    },

    multiply:  function(a, b) {
        return a * b;
    }, 

    division: function(a,b) {
        return a / b;
    },

    average: function(arr) {
        let sum = arr.reduce((prev, cur) => prev + cur, 0);
        return sum / arr.length;
    }
};