/*
Given an integer array nums, move all 0's to the end of it while maintaining the relative order of the non-zero elements.
Note that you must do this in-place without making a copy of the array.
*/

/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var moveZeroes = function(nums) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] === 0) {
                nums[i] = nums[j]
                nums[j] = 0
            }
        }
    }
};

const nums1 = [0, 1, 0, 3, 12]
const nums2 = [0]

moveZeroes(nums1)
moveZeroes(nums2)