/*
You are given an integer array nums sorted in non-decreasing order. Let k be the number of distinct elements in nums.
Your task is to:
Modify nums in-place so that its first k elements contain each distinct value exactly once, in sorted order.
Return k.
Only the first k elements of nums are checked. The remaining elements can have any value, and you do not need to change the length of the array.

Custom Judge:
The judge will test your solution with the following code:
int[] nums = [...]; // Input array
int[] expectedNums = [...]; // The expected answer with correct length

int k = removeDuplicates(nums); // Calls your implementation

assert k == expectedNums.length;
for (int i = 0; i < k; i++) {
    assert nums[i] == expectedNums[i];
}
If all assertions pass, then your solution will be accepted.
*/

/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function(nums) {
    if (nums.length === 0) return 0

    let k = 1

    for (let i = 1; i < nums.length; i++) {
        if (nums[i] !== nums[k - 1]) {
            nums[k] = nums[i]
            k++
        }
    }

    return k
}

const nums1 = [1, 1, 2] // K = 2, [1, 2, _]
const nums2 = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4] // K = 5, [0, 1, 2, 3, 4, 5, _, _, _, _, _]

console.log(removeDuplicates(nums1))
console.log(removeDuplicates(nums2))