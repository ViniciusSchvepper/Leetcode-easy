/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {
    const getAlphaNumeric = s.trim().replace(/[^a-z0-9]/gi, '').toLowerCase()
    const reversed = getAlphaNumeric.split("").reverse().join("")

    if (reversed === getAlphaNumeric) return true
    return false
};

const s1 = "A man, a plan, a canal: Panama";
const s2 = "race a car";
const s3 = " ";

console.log(isPalindrome(s1))
console.log(isPalindrome(s2))
console.log(isPalindrome(s3))