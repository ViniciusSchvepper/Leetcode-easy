/*
An ugly number is a positive integer which does not have
a prime factor other than 2, 3, and 5.
Given an integer n, return true if n is an ugly number.
*/

/**
 * @param {number} n
 * @return {boolean}
 */
var isUgly = function(n) {
    if (n <= 0) return false

    const extractFactor = (num) => {
        if (num === 1) return true

        const factors = [2, 3, 5]

        for (const factor of factors) {
            const result = num / factor

            if (Number.isInteger(result)) {
                return extractFactor(result)
            }
        }

        return false
    }

    return extractFactor(n)
}

// Output: true
// Explanation: 6 = 2 × 3
const n1 = 6

// Output: true
// Explanation: 1 has no prime factors.
const n2 = 1

// Output: false
// Explanation: 14 is not ugly since it includes the prime factor 7.
const n3 = 14


const n4 = 8
// Output: True

console.log(isUgly(n1))
console.log(isUgly(n2))
console.log(isUgly(n3))
console.log(isUgly(n4))