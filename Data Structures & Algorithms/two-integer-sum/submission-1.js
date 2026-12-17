class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        // Brute Force

        // for(let i=0;i<nums.length;i++) {
        //     for(let j=i+1;j<nums.length;j++){
        //         if(nums[i] + nums[j] === target) return [i, j]
        //     }
        // }
        // return []

        let map = new Map();
        for(let i=0;i<nums.length;i++) {
            let complement = target - nums[i];
            if(map.has(complement)) {
                return [map.get(complement), i]
            } else {
                map.set(nums[i], i)
            }
        }
        return []
    }
}
