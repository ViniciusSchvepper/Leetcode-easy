/*
Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.
*/

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var containsDuplicate = function(nums) {
    return new Set(nums).size !== nums.length
}

const nums1 = [1, 2, 3, 1]
const nums2 = [1, 2, 3, 4]
const nums3 = [1, 1, 1, 3, 3, 4, 3, 2, 4, 2]

console.log(containsDuplicate(nums1))
console.log(containsDuplicate(nums2))
console.log(containsDuplicate(nums3))