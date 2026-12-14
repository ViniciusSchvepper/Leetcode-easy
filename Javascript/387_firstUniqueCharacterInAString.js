/*
Given a string s, find the first non-repeating
character in it and return its index. If it does not exist, return -1.
*/

/**
 * @param {string} s
 * @return {number}
 */
var firstUniqChar = function(s) {
    const obj = {}

    for (const letter of s) {
        if (Object.hasOwn(obj, letter)) {
            obj[letter] += 1
        } else {
            obj[letter] = 1
        }
    }

    for (let i = 0; i < s.length; i++) {
        if (obj[s[i]] === 1) {
            return i
        }
    }

    return -1
}

const s1 = "leetcode"
const s2 = "loveleetcode"
const s3 = "aabb"

console.log(firstUniqChar(s1))
console.log(firstUniqChar(s2))
console.log(firstUniqChar(s3))