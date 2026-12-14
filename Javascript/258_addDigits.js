/*
Given an integer num, repeatedly add all its digits until
the result has only one digit, and return it.
*/

/**
 * @param {number} num
 * @return {number}
 */
var addDigits = function(num) {
    if (num <= 9) return num

    const arr = Array.from(String(num))

    let sum = 0
    for (const val of arr) {
        sum = sum + parseInt(val)
    }

    return addDigits(sum)
}

const num1 = 38 // 2
/*
The process is
38 --> 3 + 8 --> 11
11 --> 1 + 1 --> 2
Since 2 has only one digit, return it.
*/

const num2 = 0 // 0
const num3 = 9

console.log(addDigits(num1))
console.log(addDigits(num2))
console.log(addDigits(num3))