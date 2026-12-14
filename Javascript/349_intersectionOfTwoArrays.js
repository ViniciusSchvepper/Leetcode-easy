/*
Given two integer arrays nums1 and nums2, return an array of their intersection.
Each element in the result must be unique and you may return the result in any order.
*/

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var intersection = function(nums1, nums2) {
    const filtered = nums1.filter((value) => nums2.includes(value))
    return [...new Set(filtered)]
}

const nums11 = [1, 2, 2, 1]
const nums21 = [2, 2]

const nums12 = [4, 9, 5]
const nums22 = [9, 4, 9, 8, 4]

console.log(intersection(nums11, nums21))
console.log(intersection(nums12, nums22))