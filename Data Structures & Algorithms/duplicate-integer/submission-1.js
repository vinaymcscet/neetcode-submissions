class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        // edge-case
        if(nums.length === 0) return false;
        // brute force
        let n = nums.length;
        for(let i=0;i<n; i++){
            for(let j=i+1;j<n;j++) {
                if(nums[i] === nums[j]) return true
            }
        }
        return false;
    }
}
