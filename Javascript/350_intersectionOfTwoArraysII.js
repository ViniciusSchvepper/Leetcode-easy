/*
Given two integer arrays nums1 and nums2, return an array of their intersection.
Each element in the result must appear as many times as it shows in both arrays
and you may return the result in any order.
*/

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var intersect = function(nums1, nums2) {
    const obj = {}
    
    for (const num2 of nums2) {
        if (Object.hasOwn(obj, num2)) {
            obj[num2] += 1
        } else {
            obj[num2] = 1
        }
    }

    const result = []
    
    for (const num1 of nums1) {
        if (Object.hasOwn(obj, num1)) {
            obj[num1] -= 1
            if (obj[num1] >= 0 )
            result.push(num1)
        }
    }

    return result

}


const nums11 = [1, 2, 2, 1]
const nums21 = [2, 2]

const nums12 = [4, 9, 5]
const nums22 = [9, 4, 9, 8, 4]

const nums13 = [1, 2, 2, 1]
const nums23 = [2]

const nums14 = [2, 2, 2, 3]
const nums24 = [2, 2, 3]

console.log(intersect(nums11, nums21))
console.log(intersect(nums12, nums22))
console.log(intersect(nums13, nums23))
console.log(intersect(nums14, nums24))