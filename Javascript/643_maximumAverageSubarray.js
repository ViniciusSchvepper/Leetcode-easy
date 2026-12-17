/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var findMaxAverage = function(nums, k) {
    let maxSum = 0

    for (let i = 0; i < k; i++) {
        maxSum += nums[i]
    }

    let sum = maxSum
    for (let i = k; i < nums.length; i++) {
        
        sum += nums[i]
        sum -= nums[i - k]

        maxSum = Math.max(maxSum, sum)
    }

    return parseFloat(maxSum/k).toFixed(5)
};

const nums1 = [1, 12, -5, -6, 50, 3];
const k1 = 4;

const nums2 = [5];
const k2 = 1;

console.log(findMaxAverage(nums1, k1))
console.log(findMaxAverage(nums2, k2))