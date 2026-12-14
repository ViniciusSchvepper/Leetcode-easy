/*
Write an algorithm to determine if a number n is happy.

A happy number is a number defined by the following process:

Starting with any positive integer, replace the number by the
sum of the squares of its digits.
Repeat the process until the number equals 1 (where it will stay),
or it loops endlessly in a cycle which does not include 1.
Those numbers for which this process ends in 1 are happy.
Return true if n is a happy number, and false if not.
*/

/**
 * @param {number} n
 * @return {boolean}
 */
var isHappy = function(n) {
    const seen = new Set()

    const powerVal = (num) => {
        if (num === 1) return true

        if (seen.has(num)) return false

        seen.add(num)

        const arr = Array.from(String(num))
        let sum = 0

        for (const val of arr) {
            sum += Math.pow(val, 2)
        }

        return powerVal(sum)
    }

    return powerVal(n)
}

const n1 = 19
const n2 = 2
const n3 = 18

console.log(isHappy(n1))
console.log(isHappy(n2))
console.log(isHappy(n3))