/*
Given two strings ransomNote and magazine, return true if ransomNote
can be constructed by using the letters from magazine and false otherwise.
Each letter in magazine can only be used once in ransomNote
*/

/**
 * @param {string} ransomNote
 * @param {string} magazine
 * @return {boolean}
 */
var canConstruct = function(ransomNote, magazine) {
    const obj = {}

    for (const letter of magazine) {
        if (Object.hasOwn(obj, letter)) {
            obj[letter] += 1
        } else {
            obj[letter] = 1
        } 
    }

    for (const letter of ransomNote) {
        if (Object.hasOwn(obj, letter)) {
            if (obj[letter] > 0) {
                obj[letter] -= 1
            } else {
                return false
            }
        } else {
            return false
        }
    }

    return true
};

//False
const ransomNote1 = "a"
const magazine1 = "b"

//True
const ransomNote2 = "aa"
const magazine2 = "ab"

//False
const ransomNote3 = "aa"
const magazine3 = "aab"

console.log(canConstruct(ransomNote1, magazine1))
console.log(canConstruct(ransomNote2, magazine2))
console.log(canConstruct(ransomNote3, magazine3))