/*
Write a function to find the longest common prefix string amongst an array of strings.
If there is no common prefix, return an empty string "".
*/

/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function(strs) {
    let response = ''

    for (let i = 0; i < strs[0].length; i++) {
        const char = strs[0][i]

        for (let j = 1; j < strs.length; j++) {
            if (strs[j][i] !== char) {
                return response
            }
        }

        response += char
    }

    return response
}

const strs1 = ["flower", "flow", "flight"] // -> fl
const strs2 = ["dog", "racecar", "car"] // -> ""

console.log(longestCommonPrefix(strs1))
console.log(longestCommonPrefix(strs2))