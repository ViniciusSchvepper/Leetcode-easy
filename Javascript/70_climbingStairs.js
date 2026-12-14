/*
You are climbing a staircase. It takes n steps to reach the top.
Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?
*/

/**
 * @param {number} n
 * @return {number}
 */
var climbStairs = function(n) {
    if (n <= 2) return n

    let previous = 1
    let current = 2

    for (let i = 3; i <= n; i++) {
        const next = previous + current

        previous = current
        current = next
    }

    return current
}