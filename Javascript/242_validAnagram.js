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

    const transformArr = (val) => Array.from(val).sort()

    return transformArr(s).every((val, index) => val === transformArr(t)[index])
};

const s1 = 'anagram'
const t1 = 'nagaram'
const s2 = 'rat'
const t2 = 'car'

console.log(isAnagram(s1, t1))
console.log(isAnagram(s2, t2))