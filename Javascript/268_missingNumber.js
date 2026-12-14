/*
Given an array nums containing n distinct numbers in the range [0, n],
return the only number in the range that is missing from the array.
*/

/**
 * @param {number[]} nums
 * @return {number}
 */
var missingNumber = function(nums) {

    for (let i = 0; i < nums.length + 1; i++){
        if (!nums.includes(i)) {
            return i
        }
    }

}

const nums1 = [3, 0, 1] // 2
const nums2 = [0, 1] // 2
const nums3 = [9, 6, 4, 2, 3, 5, 7, 0, 1] // 8

console.log(missingNumber(nums1))
console.log(missingNumber(nums2))
console.log(missingNumber(nums3))