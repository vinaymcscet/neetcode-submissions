class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        // if(!Array.isArray(nums)) return []
        // let ans = [];
        // nums.sort((a, b) => a-b)
        // let seen = new Set();
        // for(let i=0;i<nums.length;i++) {
        //     for(let j=i+1;j<nums.length;j++) {
        //         for(let k=j+1;k<nums.length;k++) {
        //             let value = nums[i] + nums[j] + nums[k]
        //             if(value === 0) {
        //                 let key = `${nums[i]},${nums[j]},${nums[k]}`
        //                 if(!seen.has(key)) {
        //                     seen.add(key)
        //                     ans.push([nums[i], nums[j], nums[k]])
        //                 }
        //             }
        //         }
        //     }
        // }
        // return ans;

        let ans = [], target = 0; //key1 = -1, j = 3, k = 5
        nums.sort((a, b) => a-b)

        for(let i=0;i<nums.length;i++) {
            let key1 = nums[i];
            if(key1 > 0) break;
            if(i > 0 && nums[i] === nums[i-1]) continue;

            let left = i+1, right = nums.length-1;
            while(left < right) {
                if(key1 + nums[left] + nums[right] === target) {
                    ans.push([key1, nums[left], nums[right]])
                    left++
                    right--
                    while(left < right && nums[left] === nums[left-1]) left++
                    while(left < right && nums[right] === nums[right+1]) right--
                }
                else if(key1 + nums[left] + nums[right] < target) left++;
                else right--;
            }
        }
        return ans;
    }
}
