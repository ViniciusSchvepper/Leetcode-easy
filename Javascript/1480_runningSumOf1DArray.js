 /**
 * @param {number[]} nums
 * @return {number[]}
 */
var runningSum = function(nums) {
    const result = []
    let previousSum = 0

    for (const num of nums) {
        const sum = previousSum + num
        result.push(sum)
        previousSum = sum
    }

    return result
};

const nums1 = [1, 2, 3, 4];
const nums2 = [1, 1, 1, 1, 1];
const nums3 = [3, 1, 2, 10, 1];

console.log(runningSum(nums1))
console.log(runningSum(nums2))
console.log(runningSum(nums3))