/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var containsNearbyDuplicate = function(nums, k) {
    const map = new Map()

    for (let i = 0; i < nums.length; i++) {
        const num = nums[i]

        if (map.has(num) && i - map.get(num) <= k) {
            return true
        }

        map.set(num, i)
    }

    return false
};

const nums1 = [1, 2, 3, 1];
const k1 = 3;
const nums2 = [1, 0, 1, 1];
const k2 = 1;
const nums3 = [1, 2, 3, 1, 2, 3];
const k3 = 2;

console.log(containsNearbyDuplicate(nums1, k1))
console.log(containsNearbyDuplicate(nums2, k2))
console.log(containsNearbyDuplicate(nums3, k3))