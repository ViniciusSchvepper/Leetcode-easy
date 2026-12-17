/*
Given two strings s and t, return true if t is an anagram of s, and false otherwise.
*/

/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isAnagram = function(s, t) {
    if (s.length !== t.length) return false

    const obj = {}

    for (const letter of s) {
        obj[letter] = (obj[letter] += 1) || 1
    }

    for (const letter of t) {
        if (!obj[letter]) return false

        obj[letter]--
    }

    return true
};

const s1 = 'anagram'
const t1 = 'nagaram'

const s2 = 'rat'
const t2 = 'car'

const s3 = "ab"
const t3 = 'a'

const s4 = "aacc"
const t4 = "ccac"

console.log(isAnagram(s1, t1))
console.log(isAnagram(s2, t2))
console.log(isAnagram(s3, t3))
console.log(isAnagram(s4, t4))