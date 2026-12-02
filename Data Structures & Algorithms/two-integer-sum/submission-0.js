class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const seen = new Map()
        for (let i = 0; i <= nums.length - 1; i++){
           const complement = target - nums[i]
       if(seen.has(complement)){
        return [seen.get(complement), i]
       }    
       seen.set(nums[i], i)
        }
    }
}
